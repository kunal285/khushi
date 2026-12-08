import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Feedback from '@/models/Feedback';
import { feedbackSchema } from '@/lib/validation';
import { hash, ipKey, rateLimit, sameOrigin } from '@/lib/security';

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

  // Honeypot check (silent rejection for bots)
  if (typeof body?.website === 'string' && body.website.trim().length > 0) {
    return NextResponse.json({ error: 'Could not accept this response.' }, { status: 400 });
  }

  // Minimum human completion time check (3 seconds)
  if (typeof body?.startedAt === 'number' && Date.now() - body.startedAt < 3000) {
    return NextResponse.json(
      { error: 'Please take a moment to review your answers before submitting.' },
      { status: 400 }
    );
  }

  const parsed = feedbackSchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return NextResponse.json(
      {
        error: firstIssue?.message || 'Please check your answers and try again.',
        field: firstIssue?.path?.[0] || null,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const rawKey = request.headers.get('x-idempotency-key')?.trim() || `${Date.now()}-${Math.random()}`;
  const idempotencyKey = hash(rawKey);
  const fingerprint = hash(
    `${data.fullName.toLowerCase()}|${data.relationship}|${data.positiveQualities
      .slice(0, 120)
      .toLowerCase()}|${data.finalMessage.slice(0, 120).toLowerCase()}`
  );

  try {
    await connectDB();

    const allowed = await rateLimit(`feedback:${ipKey(request)}`, 5, 15 * 60 * 1000);
    if (!allowed) {
      return NextResponse.json(
        { error: 'Too many submissions. Please wait a few minutes before trying again.' },
        { status: 429 }
      );
    }

    const existingByKey = await Feedback.findOne({ idempotencyKey }).select('_id').lean();
    if (existingByKey) {
      return NextResponse.json({ ok: true, id: existingByKey._id, duplicate: true }, { status: 200 });
    }

    const existingFingerprint = await Feedback.findOne({ fingerprint }).select('_id').lean();
    if (existingFingerprint) {
      return NextResponse.json(
        { error: 'It looks like this feedback was already submitted.' },
        { status: 409 }
      );
    }

    const created = await Feedback.create({
      fullName: data.fullName,
      mobileNumber: data.mobileNumber,
      email: data.email,
      profession: data.profession,
      relationship: data.relationship,
      positiveQualities: data.positiveQualities,
      mostAdmiredQuality: data.mostAdmiredQuality,
      uniqueTraits: data.uniqueTraits,
      weaknesses: data.weaknesses,
      negativeBehaviours: data.negativeBehaviours,
      uncomfortableTruth: data.uncomfortableTruth,
      untappedPotential: data.untappedPotential,
      personalAdvice: data.personalAdvice,
      finalMessage: data.finalMessage,
      idempotencyKey,
      fingerprint,
    });

    return NextResponse.json({ ok: true, id: created._id }, { status: 201 });
  } catch (error) {
    if (error?.code === 11000) {
      return NextResponse.json(
        { error: 'It looks like this feedback was already submitted.' },
        { status: 409 }
      );
    }
    console.error('Feedback submission error:', error);
    return NextResponse.json(
      { error: 'Unable to save your feedback right now. Please try again shortly.' },
      { status: 500 }
    );
  }
}
