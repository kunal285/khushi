'use client';

import { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import toast from 'react-hot-toast';
import {
  Users,
  Sparkles,
  CalendarClock,
  Download,
  ArrowRight,
  LoaderCircle,
  MessageSquareHeart,
} from 'lucide-react';
import AdminSidebar from './AdminSidebar';
import { formatResponseDate } from './ResponseCard';

export default function AdminDashboardClient({ adminEmail }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/admin', { cache: 'no-store' });
      const body = await res.json();
      if (!res.ok) throw new Error(body.error || 'Failed to load dashboard.');
      setData(body);
    } catch (err) {
      setError(err.message);
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const total = data?.analytics?.totalSubmissions ?? 0;
  const last7Days = data?.analytics?.last7DaysCount ?? 0;
  const breakdown = data?.analytics?.relationshipBreakdown ?? [];
  const recent = data?.recentSubmissions ?? [];
  const maxRelCount = Math.max(1, ...breakdown.map((b) => b.count));

  return (
    <div className="min-h-screen bg-cream lg:flex">
      <AdminSidebar adminEmail={adminEmail} />

      <main className="flex-1 px-5 py-8 md:px-10 md:py-12">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Private Reflection Hub</p>
              <h1 className="serif mt-2 text-4xl md:text-5xl">Dashboard</h1>
              <p className="mt-2 text-sm text-muted">
                An overview of the honest perspectives shared for Khushi.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <a
                href="/api/admin/export?format=csv"
                className="btn-outline !py-2.5 !text-xs"
              >
                <Download size={14} /> Export CSV
              </a>
              <a
                href="/api/admin/export?format=excel"
                className="btn-outline !py-2.5 !text-xs"
              >
                <Download size={14} /> Export Excel
              </a>
              <Link href="/admin/responses" className="btn-primary !py-2.5 !text-xs">
                View All Responses <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          {loading ? (
            <div className="card mt-10 flex items-center justify-center gap-3 py-24 text-muted">
              <LoaderCircle size={20} className="animate-spin text-[#a46770]" />
              <span>Loading dashboard analytics...</span>
            </div>
          ) : error ? (
            <div className="card mt-10 p-8 text-center">
              <p className="text-sm text-[#a44a55]">{error}</p>
              <button type="button" onClick={loadDashboard} className="btn-outline mt-4 !text-xs">
                Retry
              </button>
            </div>
          ) : (
            <>
              {/* Summary Stat Cards */}
              <div className="mt-9 grid gap-5 sm:grid-cols-3">
                <div className="card p-6">
                  <div className="flex items-center justify-between">
                    <span className="eyebrow">Total Submissions</span>
                    <span className="grid h-10 w-10 place-items-center rounded-2xl bg-[#f4e7e3] text-[#a36d74]">
                      <Users size={18} />
                    </span>
                  </div>
                  <p className="serif mt-4 text-4xl">{total}</p>
                  <p className="mt-1 text-xs text-muted">
                    Perspectives saved privately
                  </p>
                </div>

                <div className="card p-6">
                  <div className="flex items-center justify-between">
                    <span className="eyebrow">Last 7 Days</span>
                    <span className="grid h-10 w-10 place-items-center rounded-2xl bg-[#f4e7e3] text-[#a36d74]">
                      <CalendarClock size={18} />
                    </span>
                  </div>
                  <p className="serif mt-4 text-4xl">{last7Days}</p>
                  <p className="mt-1 text-xs text-muted">Recent reflections received</p>
                </div>

                <div className="card p-6">
                  <div className="flex items-center justify-between">
                    <span className="eyebrow">Relationships</span>
                    <span className="grid h-10 w-10 place-items-center rounded-2xl bg-[#f4e7e3] text-[#a36d74]">
                      <Sparkles size={18} />
                    </span>
                  </div>
                  <p className="serif mt-4 text-4xl">{breakdown.length}</p>
                  <p className="mt-1 text-xs text-muted">
                    Distinct circles represented
                  </p>
                </div>
              </div>

              {/* Analytics & Recent Submissions */}
              <div className="mt-8 grid gap-6 lg:grid-cols-5">
                <section className="card p-6 sm:p-8 lg:col-span-2">
                  <p className="eyebrow">Response Analytics</p>
                  <h2 className="serif mt-2 text-2xl">By Relationship</h2>

                  {breakdown.length === 0 ? (
                    <p className="mt-6 text-sm text-muted">
                      No submissions yet. Share your link to start receiving perspectives.
                    </p>
                  ) : (
                    <div className="mt-6 space-y-4">
                      {breakdown.map((item) => (
                        <div key={item.relationship}>
                          <div className="flex justify-between text-xs font-medium">
                            <span>{item.relationship}</span>
                            <span className="text-muted">
                              {item.count} ({Math.round((item.count / Math.max(1, total)) * 100)}%)
                            </span>
                          </div>
                          <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-[#efe4df]">
                            <div
                              className="h-full rounded-full bg-[#af7c81]"
                              style={{ width: `${(item.count / maxRelCount) * 100}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </section>

                <section className="card p-6 sm:p-8 lg:col-span-3">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="eyebrow">Latest Words</p>
                      <h2 className="serif mt-2 text-2xl">Recent Submissions</h2>
                    </div>
                    <Link
                      href="/admin/responses"
                      className="text-xs font-semibold text-[#9d6c73] underline underline-offset-4"
                    >
                      Open all
                    </Link>
                  </div>

                  {recent.length === 0 ? (
                    <div className="mt-8 rounded-2xl border border-dashed border-soft p-8 text-center">
                      <MessageSquareHeart size={24} className="mx-auto text-[#bd8c91]" />
                      <p className="mt-3 text-sm font-medium">No feedback received yet</p>
                      <p className="mt-1 text-xs text-muted">
                        When someone completes the form, their response will appear here.
                      </p>
                    </div>
                  ) : (
                    <div className="mt-6 divide-y divide-[#efe7e1]">
                      {recent.map((item) => (
                        <div key={item._id} className="py-4 first:pt-0 last:pb-0">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                              <p className="font-semibold text-[#292827]">
                                {item.fullName}
                                <span className="ml-2 text-xs font-normal text-muted">
                                  · {item.profession}
                                </span>
                              </p>
                            </div>
                            <span className="rounded-full bg-[#f4e7e3] px-3 py-0.5 text-[11px] font-semibold text-[#8d575f]">
                              {item.relationship}
                            </span>
                          </div>
                          <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted">
                            {item.finalMessage}
                          </p>
                          <p className="mt-1.5 text-[11px] text-[#9b918d]">
                            {formatResponseDate(item.submittedAt)}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
