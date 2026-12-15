import React, { useEffect, useRef } from 'react';
import { X, CalendarDays } from 'lucide-react';
import { ImageWithFallback } from './ImageWithFallback';
import { DemoNotice } from './DemoNotice';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';

export function EventDialog({ event, onClose }) {
  const closeRef = useRef(null);
  const dialogRef = useRef(null);

  useBodyScrollLock(Boolean(event));

  useEffect(() => {
    if (!event) return undefined;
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
  }, [event, onClose]);

  if (!event) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="event-dialog-title"
    >
      <div
        className="fixed inset-0 bg-[#14234A]/65 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        ref={dialogRef}
        className="relative z-10 w-full max-w-xl overflow-hidden rounded-[24px] bg-white shadow-2xl animate-subtle-fade"
      >
        <div className="relative aspect-[16/9]">
          <ImageWithFallback
            src={event.image}
            alt={event.alt}
            className="h-full w-full"
            fallbackTitle={event.name}
          />
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close sample event preview"
            className="absolute right-3 top-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-[#14234A] shadow-md hover:bg-[#FFC94A] cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFC94A] px-3 py-1 text-xs font-bold text-[#14234A]">
              <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Sample Month: {event.month}</span>
            </span>
            <span className="rounded-full bg-[#E8F2FF] px-3 py-1 text-xs font-bold text-[#2349A8]">
              {event.category}
            </span>
          </div>

          <h3 id="event-dialog-title" className="font-heading text-2xl font-extrabold text-[#14234A]">
            {event.name}
          </h3>
          <p className="text-sm sm:text-base leading-relaxed text-[#202B40]">
            {event.description}
          </p>
          <p className="text-sm text-[#596579]">
            <strong className="text-[#14234A]">Illustrative Focus:</strong> {event.highlights}
          </p>

          <DemoNotice
            text="Illustrative annual school calendar entry — not a confirmed or bookable event."
            variant="neutral"
            className="w-full"
          />
        </div>
      </div>
    </div>
  );
}
