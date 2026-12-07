import { NextResponse } from 'next/server';
import { getAdmin } from '@/lib/auth';
import { connectDB } from '@/lib/mongodb';
import Feedback from '@/models/Feedback';

export const runtime = 'nodejs';

export async function GET() {
  const session = await getAdmin().catch(() => null);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await connectDB();

    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);

    const [totalSubmissions, last7DaysCount, relationshipStats, recentSubmissions] =
      await Promise.all([
        Feedback.countDocuments(),
        Feedback.countDocuments({ createdAt: { $gte: sevenDaysAgo } }),
        Feedback.aggregate([
          { $group: { _id: '$relationship', count: { $sum: 1 } } },
          { $sort: { count: -1, _id: 1 } },
        ]),
        Feedback.find()
          .sort({ createdAt: -1 })
          .limit(5)
          .select('fullName profession relationship positiveQualities finalMessage createdAt')
          .lean(),
      ]);

    return NextResponse.json(
      {
        admin: {
          email: session.email,
          name: session.name,
        },
        analytics: {
          totalSubmissions,
          last7DaysCount,
          relationshipBreakdown: relationshipStats.map((item) => ({
            relationship: item._id,
            count: item.count,
          })),
        },
        recentSubmissions: recentSubmissions.map((item) => ({
          ...item,
          _id: String(item._id),
          submittedAt: item.createdAt,
        })),
      },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  } catch (error) {
    console.error('Admin dashboard stats error:', error);
    return NextResponse.json({ error: 'Failed to load dashboard analytics.' }, { status: 500 });
  }
}
