import React, { useEffect, useRef } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { ImageWithFallback } from './ImageWithFallback';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';

export function GalleryLightbox({
  items,
  currentIndex,
  onClose,
  onPrev,
  onNext,
}) {
  const closeButtonRef = useRef(null);
  const isOpen = currentIndex !== null && currentIndex >= 0 && currentIndex < items.length;
  const activeItem = isOpen ? items[currentIndex] : null;

  useBodyScrollLock(isOpen);

  useEffect(() => {
    if (!isOpen) return undefined;
    const prevFocus = document.activeElement;
    closeButtonRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') onPrev();
      else if (e.key === 'ArrowRight') onNext();
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      prevFocus?.focus?.();
    };
  }, [isOpen, onClose, onPrev, onNext]);

  if (!isOpen || !activeItem) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-image-title"
    >
      <div
        className="fixed inset-0 bg-[#14234A]/85 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 flex w-full max-w-4xl flex-col overflow-hidden rounded-[24px] bg-white shadow-2xl">
        {/* Top Bar */}
        <div className="flex items-center justify-between border-b border-[#DCE3ED] px-4 py-3 sm:px-6">
          <div className="min-w-0 pr-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#2349A8]">
              {activeItem.category} • {activeItem.type}
            </p>
            <h3
              id="lightbox-image-title"
              className="font-heading text-base sm:text-lg font-extrabold text-[#14234A] truncate"
            >
              {activeItem.title}
            </h3>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="rounded-full bg-[#E8F2FF] px-3 py-1 text-xs font-bold text-[#14234A]">
              {currentIndex + 1} / {items.length}
            </span>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close gallery lightbox"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#DCE3ED] text-[#14234A] hover:bg-[#E8F2FF] cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Image Stage */}
        <div className="relative bg-[#14234A] aspect-[16/10] w-full">
          <ImageWithFallback
            src={activeItem.src}
            alt={activeItem.alt}
            className="h-full w-full"
            imgClassName="h-full w-full object-contain"
            fallbackTitle={activeItem.title}
          />

          <button
            type="button"
            onClick={onPrev}
            aria-label="Previous gallery image"
            className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-[#14234A] shadow-lg hover:bg-[#FFC94A] cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onNext}
            aria-label="Next gallery image"
            className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-[#14234A] shadow-lg hover:bg-[#FFC94A] cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Footer Caption */}
        <div className="flex flex-wrap items-center justify-between gap-2 bg-[#FFF9EC] px-4 py-3 sm:px-6 text-xs text-[#596579]">
          <span>{activeItem.alt}</span>
          <span className="font-semibold text-[#14234A]">
            Illustrative school-life photography
          </span>
        </div>
      </div>
    </div>
  );
}
