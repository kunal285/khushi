'use client';

import { useEffect, useState, useCallback } from 'react';
import toast from 'react-hot-toast';
import {
  Search,
  SlidersHorizontal,
  ArrowUpDown,
  Download,
  LoaderCircle,
  MessageSquareHeart,
} from 'lucide-react';
import AdminSidebar from './AdminSidebar';
import ResponseCard from './ResponseCard';
import ResponseDetailModal from './ResponseDetailModal';
import DeleteConfirmModal from './DeleteConfirmModal';
import { relationships } from '@/lib/questions';

export default function AdminResponsesClient({ adminEmail }) {
  const [responses, setResponses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [relationship, setRelationship] = useState('');
  const [sort, setSort] = useState('newest');
  const [selectedResponse, setSelectedResponse] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchResponses = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search.trim()) params.set('search', search.trim());
      if (relationship) params.set('relationship', relationship);
      params.set('sort', sort);

      const res = await fetch(`/api/admin/responses?${params.toString()}`, {
        cache: 'no-store',
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to load responses.');
      setResponses(data.responses || []);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  }, [search, relationship, sort]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchResponses();
    }, 180);
    return () => clearTimeout(timer);
  }, [fetchResponses]);

  async function confirmDelete() {
    if (!deleteTarget || deleting) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/admin/responses/${deleteTarget._id}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not delete response.');

      toast.success(`Removed response from ${deleteTarget.fullName}.`);
      setResponses((prev) => prev.filter((item) => item._id !== deleteTarget._id));
      if (selectedResponse?._id === deleteTarget._id) {
        setSelectedResponse(null);
      }
      setDeleteTarget(null);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setDeleting(false);
    }
  }

  const exportParams = new URLSearchParams();
  if (relationship) exportParams.set('relationship', relationship);
  exportParams.set('sort', sort);

  return (
    <div className="min-h-screen bg-cream lg:flex">
      <AdminSidebar adminEmail={adminEmail} />

      <main className="flex-1 px-5 py-8 md:px-10 md:py-12">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Private Archive</p>
              <h1 className="serif mt-2 text-4xl md:text-5xl">All Responses</h1>
              <p className="mt-2 text-sm text-muted">
                {loading
                  ? 'Loading perspectives...'
                  : `${responses.length} ${responses.length === 1 ? 'response' : 'responses'} shown`}
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <a
                href={`/api/admin/export?format=csv&${exportParams.toString()}`}
                className="btn-outline !py-2.5 !text-xs"
              >
                <Download size={14} /> Export CSV
              </a>
              <a
                href={`/api/admin/export?format=excel&${exportParams.toString()}`}
                className="btn-outline !py-2.5 !text-xs"
              >
                <Download size={14} /> Export Excel
              </a>
            </div>
          </div>

          {/* Search, Filter & Sort Bar */}
          <div className="card mt-8 grid gap-3 p-4 sm:grid-cols-3 sm:p-5">
            <div className="relative">
              <Search
                size={16}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#9b918d]"
              />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name or profession..."
                aria-label="Search by respondent name or profession"
                className="field !py-3 !pl-10 !text-sm"
              />
            </div>

            <div className="relative">
              <SlidersHorizontal
                size={15}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#9b918d]"
              />
              <select
                value={relationship}
                onChange={(e) => setRelationship(e.target.value)}
                aria-label="Filter by relationship"
                className="field !py-3 !pl-10 !text-sm"
              >
                <option value="">All relationships</option>
                {relationships.map((rel) => (
                  <option key={rel} value={rel}>
                    {rel}
                  </option>
                ))}
              </select>
            </div>

            <div className="relative">
              <ArrowUpDown
                size={15}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#9b918d]"
              />
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                aria-label="Sort responses"
                className="field !py-3 !pl-10 !text-sm"
              >
                <option value="newest">Newest first</option>
                <option value="oldest">Oldest first</option>
              </select>
            </div>
          </div>

          {/* Responses Grid */}
          {loading ? (
            <div className="card mt-8 flex items-center justify-center gap-3 py-24 text-muted">
              <LoaderCircle size={20} className="animate-spin text-[#a46770]" />
              <span>Fetching responses...</span>
            </div>
          ) : responses.length === 0 ? (
            <div className="card mt-8 p-12 text-center">
              <MessageSquareHeart size={28} className="mx-auto text-[#bd8c91]" />
              <h2 className="serif mt-4 text-2xl">No matching responses</h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-muted">
                {search || relationship
                  ? 'Try clearing your search or relationship filter to see all saved feedback.'
                  : 'Once someone submits their perspective, it will appear privately here.'}
              </p>
              {(search || relationship) && (
                <button
                  type="button"
                  onClick={() => {
                    setSearch('');
                    setRelationship('');
                  }}
                  className="btn-outline mt-5 !py-2 !text-xs"
                >
                  Clear filters
                </button>
              )}
            </div>
          ) : (
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {responses.map((item) => (
                <ResponseCard
                  key={item._id}
                  response={item}
                  onView={setSelectedResponse}
                  onDelete={setDeleteTarget}
                />
              ))}
            </div>
          )}
        </div>
      </main>

      <ResponseDetailModal
        response={selectedResponse}
        onClose={() => setSelectedResponse(null)}
        onRequestDelete={(target) => setDeleteTarget(target)}
      />

      <DeleteConfirmModal
        target={deleteTarget}
        busy={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
