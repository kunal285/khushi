'use client';

import { AlertTriangle, LoaderCircle } from 'lucide-react';

export default function DeleteConfirmModal({ target, busy, onCancel, onConfirm }) {
  if (!target) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-[#292827]/50 p-4 backdrop-blur-xs"
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="delete-confirm-title"
      onClick={busy ? undefined : onCancel}
    >
      <div
        className="card w-full max-w-md p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#fae8ea] text-[#a44a55]">
          <AlertTriangle size={22} />
        </div>
        <h3 id="delete-confirm-title" className="serif mt-5 text-2xl">
          Delete this response?
        </h3>
        <p className="mt-3 text-sm leading-6 text-muted">
          This will permanently remove the feedback submitted by{' '}
          <span className="font-semibold text-[#292827]">{target.fullName}</span>. This
          action cannot be undone.
        </p>

        <div className="mt-7 flex flex-wrap justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            disabled={busy}
            className="btn-outline !py-2.5 !text-sm"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={busy}
            className="inline-flex items-center gap-2 rounded-full bg-[#a94450] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#913742] disabled:opacity-60"
          >
            {busy ? (
              <>
                <LoaderCircle size={15} className="animate-spin" /> Deleting...
              </>
            ) : (
              'Yes, delete permanently'
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
