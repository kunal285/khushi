import mongoose from 'mongoose';
import { NextResponse } from 'next/server';
import { getAdmin } from '@/lib/auth';
import { sameOrigin } from '@/lib/security';
import { connectDB } from '@/lib/mongodb';
import Feedback from '@/models/Feedback';

export const runtime = 'nodejs';

export async function GET(_request, { params }) {
  const session = await getAdmin().catch(() => null);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return NextResponse.json({ error: 'Invalid response ID.' }, { status: 400 });
  }

  try {
    await connectDB();
    const doc = await Feedback.findById(id).select('-__v').lean();

    if (!doc) {
      return NextResponse.json({ error: 'Response not found.' }, { status: 404 });
    }

    const item = { ...doc, _id: String(doc._id), submittedAt: doc.createdAt };
    return NextResponse.json(
      { item, response: item },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  } catch (error) {
    console.error('Fetch single response error:', error);
    return NextResponse.json({ error: 'Failed to load response.' }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  if (!sameOrigin(request)) {
    return NextResponse.json({ error: 'Invalid request origin.' }, { status: 403 });
  }

  const session = await getAdmin().catch(() => null);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return NextResponse.json({ error: 'Invalid response ID.' }, { status: 400 });
  }

  try {
    await connectDB();
    const deleted = await Feedback.findByIdAndDelete(id).lean();
    if (!deleted) {
      return NextResponse.json({ error: 'Response not found.' }, { status: 404 });
    }

    return NextResponse.json({ ok: true, id });
  } catch (error) {
    console.error('Delete response error:', error);
    return NextResponse.json({ error: 'Failed to delete response.' }, { status: 500 });
  }
}
