import { NextResponse } from 'next/server';
import { COOKIE_NAME, revokeSession } from '@/lib/auth';
import { sameOrigin } from '@/lib/security';

export const runtime = 'nodejs';

export async function POST(request) {
  if (!sameOrigin(request)) {
    return NextResponse.json({ error: 'Invalid request origin.' }, { status: 403 });
  }

  try {
    await revokeSession();
  } catch (error) {
    console.error('Logout error:', error);
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set({
    name: COOKIE_NAME,
    value: '',
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/',
    maxAge: 0,
  });
  return response;
}
