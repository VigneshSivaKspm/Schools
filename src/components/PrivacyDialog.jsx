import React, { useEffect, useRef } from 'react';
import { X, ShieldCheck } from 'lucide-react';
import { BRAND } from '../config/brand';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';

const DIALOG_CONTENT = {
  privacy: {
    title: 'Privacy Policy — Demo',
    paragraphs: [
      `${BRAND.schoolName} is a static frontend-only school demonstration website created solely for portfolio and presentation purposes.`,
      'This demonstration does not use visitor analytics trackers, advertising cookies, external form backends, or browser storage for personal data.',
      'All personal-identity inputs shown in the admission enquiry preview are intentionally disabled so no child, parent, or guardian information is collected or transmitted.',
    ],
  },
  terms: {
    title: 'Terms & Conditions — Demo',
    paragraphs: [
      `All academic programmes, divisions, daily schedules, facilities, events, faculty profiles, transportation coverage examples, and statistics on this website are fictional demonstration content.`,
      'No real educational institution, government recognition, curriculum board affiliation (CBSE, ICSE, State Board, IB, or Cambridge), or admission service is represented.',
      'Prospective families must confirm actual curriculum, fee structures, eligibility criteria, and campus services directly with a verified operating school.',
    ],
  },
  'child-privacy': {
    title: 'Child Privacy Information — Demo',
    paragraphs: [
      'This demonstration website is designed with strict child-privacy safeguards.',
      'It does not collect student names, dates of birth, residential addresses, identity numbers, academic records, medical information, or document uploads.',
      'All classroom and campus imagery is strictly illustrative demonstration photography and is never linked to real student names, identities, or academic records.',
    ],
  },
};

export function PrivacyDialog({ dialogType, onClose }) {
  const closeRef = useRef(null);
  const content = dialogType ? DIALOG_CONTENT[dialogType] : null;

  useBodyScrollLock(Boolean(content));

  useEffect(() => {
    if (!content) return undefined;
    const prevFocus = document.activeElement;
    closeRef.current?.focus();

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('keydown', handleKey);
      prevFocus?.focus?.();
    };
  }, [content, onClose]);

  if (!content) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-dialog-title"
    >
      <div
        className="fixed inset-0 bg-[#14234A]/65 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-lg rounded-[24px] bg-white p-6 sm:p-8 shadow-2xl animate-subtle-fade">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EBF8F2] text-[#28775C]">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#2349A8]">
                Demonstration Notice
              </p>
              <h3
                id="legal-dialog-title"
                className="font-heading text-xl font-extrabold text-[#14234A]"
              >
                {content.title}
              </h3>
            </div>
          </div>

          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close information dialog"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#DCE3ED] text-[#14234A] hover:bg-[#E8F2FF] cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 space-y-3 text-sm leading-relaxed text-[#596579]">
          {content.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] rounded-xl bg-[#2349A8] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#1b3a8a] cursor-pointer"
          >
            Close Notice
          </button>
        </div>
      </div>
    </div>
  );
}
