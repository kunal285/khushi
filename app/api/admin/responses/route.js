import { NextResponse } from 'next/server';
import { getAdmin } from '@/lib/auth';
import { connectDB } from '@/lib/mongodb';
import Feedback from '@/models/Feedback';
import { relationships } from '@/lib/questions';

export const runtime = 'nodejs';

const PAGE_SIZE = 12;

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export async function GET(request) {
  const session = await getAdmin().catch(() => null);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const relationship = searchParams.get('relationship')?.trim() || '';
  const search = searchParams.get('search')?.trim() || '';
  const sortParam = searchParams.get('sort') === 'oldest' ? 1 : -1;
  const page = Math.max(1, Number.parseInt(searchParams.get('page') || '1', 10) || 1);

  const filter = {};
  if (relationship) {
    filter.relationship = new RegExp(`^${escapeRegex(relationship.slice(0, 100))}$`, 'i');
  }
  if (search) {
    const regex = new RegExp(escapeRegex(search.slice(0, 80)), 'i');
    filter.$or = [
      { fullName: regex },
      { mobileNumber: regex },
      { email: regex },
      { profession: regex },
      { relationship: regex },
    ];
  }

  try {
    await connectDB();

    const total = await Feedback.countDocuments(filter);
    const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
    const currentPage = Math.min(page, pages);

    const rows = await Feedback.find(filter)
      .sort({ createdAt: sortParam })
      .skip((currentPage - 1) * PAGE_SIZE)
      .limit(PAGE_SIZE)
      .select('-__v')
      .lean();

    const items = rows.map((row) => ({
      ...row,
      _id: String(row._id),
      submittedAt: row.createdAt,
    }));

    return NextResponse.json(
      {
        items,
        responses: items,
        total,
        page: currentPage,
        pages,
      },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  } catch (error) {
    console.error('Admin fetch responses error:', error);
    return NextResponse.json({ error: 'Failed to fetch responses.' }, { status: 500 });
  }
}
