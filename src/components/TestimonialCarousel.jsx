import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

export function TestimonialCarousel({ testimonials }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = testimonials[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <div className="rounded-[24px] border border-[#DCE3ED] bg-white p-6 sm:p-10 soft-paper-shadow">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span
          className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold"
          style={{ backgroundColor: current.softBg, color: current.accent }}
        >
          <span>{current.category}</span>
          <span>•</span>
          <span>{current.badgeText}</span>
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous perspective"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#DCE3ED] text-[#14234A] hover:bg-[#E8F2FF] cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next perspective"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#DCE3ED] text-[#14234A] hover:bg-[#E8F2FF] cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div key={current.id} className="mt-6 animate-subtle-fade">
        <Quote
          className="h-10 w-10 text-[#FFC94A]"
          strokeWidth={1.75}
          aria-hidden="true"
        />
        <blockquote className="mt-4 font-heading text-xl sm:text-2xl lg:text-[1.75rem] font-bold leading-snug text-[#14234A]">
          “{current.quote}”
        </blockquote>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#DCE3ED] pt-5">
          <div>
            <p className="font-heading text-base font-extrabold text-[#14234A]">
              — {current.author}
            </p>
            <p className="text-sm font-medium text-[#596579]">{current.context}</p>
          </div>

          {/* Slide Indicators */}
          <div className="flex items-center gap-2" role="tablist" aria-label="Choose perspective">
            {testimonials.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`View perspective ${idx + 1}: ${item.author}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${
                    isSelected ? 'w-8 bg-[#2349A8]' : 'w-2.5 bg-[#DCE3ED] hover:bg-[#3565D9]/50'
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
