import React from 'react';
import { ArrowRight } from 'lucide-react';
import { IconResolver } from './IconResolver';

export function EventCard({ event, isSelected, onSelect, index }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(event)}
      data-aos="fade-up"
      data-aos-delay={(index % 4) * 60}
      className={`group flex w-full items-center justify-between gap-4 rounded-2xl border p-4 text-left transition-all cursor-pointer ${
        isSelected
          ? 'border-[#2349A8] bg-[#E8F2FF]/80 shadow-xs'
          : 'border-[#DCE3ED] bg-white hover:border-[#3565D9]/50 hover:bg-[#FFF9EC]/60'
      }`}
    >
      <div className="flex items-center gap-3.5 min-w-0">
        <div className="flex h-12 w-16 shrink-0 flex-col items-center justify-center rounded-xl bg-[#FFC94A] text-[#14234A]">
          <span className="text-[10px] font-bold uppercase tracking-wider opacity-80">
            Sample
          </span>
          <span className="font-heading text-xs font-extrabold">{event.month}</span>
        </div>

        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <IconResolver name={event.icon} className="h-3.5 w-3.5 text-[#2349A8] shrink-0" />
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#2349A8]">
              {event.category}
            </span>
          </div>
          <h3 className="mt-0.5 font-heading text-base font-extrabold text-[#14234A] truncate">
            {event.name}
          </h3>
          <p className="text-xs sm:text-sm text-[#596579] line-clamp-1">
            {event.description}
          </p>
        </div>
      </div>

      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#DCE3ED] bg-white text-[#2349A8] transition-transform group-hover:translate-x-0.5">
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </span>
    </button>
  );
}
