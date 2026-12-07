import bcrypt from 'bcryptjs';
import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Admin from '@/models/Admin';
import { loginSchema } from '@/lib/validation';
import { createSession, sessionCookie } from '@/lib/auth';
import { ipKey, rateLimit, sameOrigin } from '@/lib/security';

export const runtime = 'nodejs';

export async function POST(request) {
  if (!sameOrigin(request)) {
    return NextResponse.json({ error: 'Invalid request origin.' }, { status: 403 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 });
  }

  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || 'Invalid credentials.' },
      { status: 400 }
    );
  }

  const { email, password } = parsed.data;

  try {
    await connectDB();

    const allowed = await rateLimit(`admin-login:${ipKey(request)}`, 8, 15 * 60 * 1000);
    if (!allowed) {
      return NextResponse.json(
        { error: 'Too many login attempts. Please try again later.' },
        { status: 429 }
      );
    }

    let admin = await Admin.findOne({ email }).select('+passwordHash');

    if (!admin) {
      const adminCount = await Admin.countDocuments();
      const envEmail = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
      const envPassword = process.env.ADMIN_PASSWORD || '';

      if (adminCount === 0 && envEmail && envPassword && email === envEmail && password === envPassword) {
        const passwordHash = await bcrypt.hash(password, 12);
        admin = await Admin.create({ email: envEmail, passwordHash, name: 'Khushi (Admin)' });
      }
    }

    if (!admin) {
      return NextResponse.json({ error: 'Invalid email or password.' }, { status: 401 });
    }

    const passwordValid = await bcrypt.compare(password, admin.passwordHash);
    if (!passwordValid) {
      return NextResponse.json({ error: 'Invalid email or password.' }, { status: 401 });
    }

    admin.lastLoginAt = new Date();
    await admin.save();

    const { token, expiresAt } = await createSession(admin._id);
    const response = NextResponse.json({
      ok: true,
      admin: { email: admin.email, name: admin.name },
    });
    response.cookies.set(sessionCookie(token, expiresAt));
    return response;
  } catch (error) {
    console.error('Admin login error:', error);
    return NextResponse.json(
      { error: 'Authentication service is unavailable. Check server configuration.' },
      { status: 500 }
    );
  }
}
