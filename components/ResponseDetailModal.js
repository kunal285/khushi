'use client';

import { useEffect } from 'react';
import { X, Trash2, Calendar, Briefcase, HeartHandshake } from 'lucide-react';
import { formatResponseDate } from './ResponseCard';

export default function ResponseDetailModal({ response, onClose, onRequestDelete }) {
  useEffect(() => {
    if (!response) return undefined;
    function onKeyDown(e) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [response, onClose]);

  if (!response) return null;

  const sections = [
    {
      title: 'About the respondent',
      items: [
        ['Full Name', response.fullName],
        ['Mobile Number', response.mobileNumber || 'Not provided'],
        ['Email Address', response.email || 'Not provided'],
        ['Profession / Occupation', response.profession],
        ['Relationship with Khushi', response.relationship],
        ['Submitted On', formatResponseDate(response.submittedAt)],
      ],
      isMeta: true,
    },
    {
      title: 'Positive qualities',
      items: [
        [
          'Five strongest qualities & what makes them special',
          response.positiveQualities,
        ],
        [
          'What is admired most (real example or experience)',
          response.mostAdmiredQuality,
        ],
      ],
    },
    {
      title: 'Personality observations',
      items: [
        [
          'What makes Khushi unique from other people',
          response.uniqueTraits,
        ],
      ],
    },
    {
      title: 'Weaknesses and blind spots',
      items: [
        [
          'Three most important weaknesses, habits, or behavioural patterns',
          response.weaknesses,
        ],
      ],
    },
    {
      title: 'Emotional and behavioural feedback',
      items: [
        [
          'Unintentional behaviours that may hurt or disappoint others',
          response.negativeBehaviours || 'Not answered (optional)',
          !response.negativeBehaviours,
        ],
        [
          'One uncomfortable truth she needs to understand',
          response.uncomfortableTruth || 'Not answered (optional)',
          !response.uncomfortableTruth,
        ],
      ],
    },
    {
      title: 'Personal growth advice',
      items: [
        ['Biggest untapped potential', response.untappedPotential],
        ['Three pieces of advice for becoming a better person', response.personalAdvice],
      ],
    },
    {
      title: 'Final message',
      items: [
        [
          'The one thing she should genuinely understand about herself',
          response.finalMessage,
        ],
      ],
      highlight: true,
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#292827]/45 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="response-modal-title"
      onClick={onClose}
    >
      <div
        className="card relative max-h-[90vh] w-full max-w-3xl overflow-y-auto p-6 sm:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 -mx-6 -mt-6 mb-6 flex items-start justify-between gap-4 border-b border-soft bg-[#fffdfb]/95 px-6 py-5 backdrop-blur-xs sm:-mx-10 sm:-mt-10 sm:px-10">
          <div>
            <p className="eyebrow">Complete Perspective</p>
            <h2 id="response-modal-title" className="serif mt-1 text-3xl">
              {response.fullName}
            </h2>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
              <span className="flex items-center gap-1">
                <Briefcase size={13} /> {response.profession}
              </span>
              <span className="flex items-center gap-1">
                <HeartHandshake size={13} /> {response.relationship}
              </span>
              <span className="flex items-center gap-1">
                <Calendar size={13} /> {formatResponseDate(response.submittedAt)}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close response modal"
            className="rounded-full border border-soft p-2 text-muted transition hover:bg-[#f6efec] hover:text-[#292827]"
          >
            <X size={18} />
          </button>
        </div>

        <div className="space-y-6">
          {sections.map((section) => (
            <section
              key={section.title}
              className={`rounded-2xl border p-5 sm:p-6 ${
                section.highlight
                  ? 'border-[#dfc5c8] bg-[#fdf7f6]'
                  : 'border-soft bg-[#fffdfa]'
              }`}
            >
              <h3 className="serif text-xl text-[#292827]">{section.title}</h3>
              {section.isMeta ? (
                <dl className="mt-4 grid gap-4 sm:grid-cols-2">
                  {section.items.map(([label, val]) => (
                    <div key={label}>
                      <dt className="text-[11px] font-bold uppercase tracking-[.14em] text-[#9f7678]">
                        {label}
                      </dt>
                      <dd className="mt-1 text-sm font-medium text-[#292827]">{val}</dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <div className="mt-4 space-y-5">
                  {section.items.map(([label, val, muted]) => (
                    <div key={label}>
                      <p className="text-xs font-semibold uppercase tracking-[.12em] text-[#9b8581]">
                        {label}
                      </p>
                      <p
                        className={`mt-2 whitespace-pre-wrap text-[15px] leading-7 ${
                          muted ? 'italic text-[#9c928d]' : 'text-[#3c3836]'
                        }`}
                      >
                        {val}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </section>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-soft pt-6">
          <button
            type="button"
            onClick={() => onRequestDelete(response)}
            className="inline-flex items-center gap-2 rounded-full border border-[#edd5d8] bg-[#fdf5f6] px-5 py-2.5 text-sm font-semibold text-[#a44a55] transition hover:bg-[#fae6e9]"
          >
            <Trash2 size={15} /> Delete Response
          </button>
          <button type="button" onClick={onClose} className="btn-outline">
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
