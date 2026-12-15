import React from 'react';
import { IconResolver } from './IconResolver';
import { ImageWithFallback } from './ImageWithFallback';

export function SchoolDayTimeline({ schedule }) {
  return (
    <div className="relative">
      {/* Desktop Zigzag / Alternating Timeline */}
      <div className="hidden lg:block relative">
        <div
          className="pointer-events-none absolute left-1/2 top-4 bottom-4 w-0.5 -translate-x-1/2 bg-[#DCE3ED]"
          aria-hidden="true"
        />

        <div className="space-y-6">
          {schedule.map((slot, index) => {
            const isLeft = index % 2 === 0;
            return (
              <div
                key={slot.id}
                data-aos="fade-up"
                data-aos-delay={(index % 3) * 70}
                className="relative grid grid-cols-12 items-center gap-6"
              >
                {/* Left Card or Spacer */}
                <div className={`col-span-5 ${isLeft ? '' : 'invisible pointer-events-none'}`}>
                  {isLeft && <TimelineCard slot={slot} />}
                </div>

                {/* Centre Time Marker */}
                <div className="col-span-2 flex flex-col items-center justify-center">
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full border-2 border-white px-3.5 py-1.5 font-heading text-xs font-extrabold text-white shadow-sm"
                    style={{ backgroundColor: slot.accent }}
                  >
                    {slot.time}
                  </span>
                  <span className="mt-1 text-[11px] font-bold uppercase tracking-wider text-[#596579]">
                    {slot.phase}
                  </span>
                </div>

                {/* Right Card or Spacer */}
                <div className={`col-span-5 ${!isLeft ? '' : 'invisible pointer-events-none'}`}>
                  {!isLeft && <TimelineCard slot={slot} />}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile & Tablet Vertical Timeline */}
      <div className="lg:hidden relative pl-6 space-y-4">
        <div
          className="pointer-events-none absolute left-2.5 top-2 bottom-2 w-0.5 bg-[#DCE3ED]"
          aria-hidden="true"
        />
        {schedule.map((slot) => (
          <div key={slot.id} className="relative">
            <span
              className="absolute -left-[22px] top-5 h-3.5 w-3.5 rounded-full border-2 border-white shadow-xs"
              style={{ backgroundColor: slot.accent }}
              aria-hidden="true"
            />
            <TimelineCard slot={slot} showTimeInCard />
          </div>
        ))}
      </div>
    </div>
  );
}

function TimelineCard({ slot, showTimeInCard = false }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-[#DCE3ED] bg-white p-4 soft-paper-shadow">
      <div className="h-20 w-24 shrink-0 overflow-hidden rounded-xl border border-[#DCE3ED]">
        <ImageWithFallback
          src={slot.image}
          alt={slot.alt}
          className="h-full w-full"
          fallbackTitle={slot.activity}
        />
      </div>
      <div className="min-w-0 flex-1">
        {showTimeInCard && (
          <div className="mb-1 flex items-center gap-2">
            <span
              className="rounded-full px-2.5 py-0.5 font-heading text-[11px] font-extrabold text-white"
              style={{ backgroundColor: slot.accent }}
            >
              {slot.time}
            </span>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#596579]">
              {slot.phase}
            </span>
          </div>
        )}
        <div className="flex items-center gap-2">
          <span
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg"
            style={{ backgroundColor: slot.bg, color: slot.accent }}
          >
            <IconResolver name={slot.icon} className="h-4 w-4" />
          </span>
          <h3 className="font-heading text-base font-extrabold text-[#14234A]">
            {slot.activity}
          </h3>
        </div>
        <p className="mt-1.5 text-sm leading-relaxed text-[#596579]">
          {slot.description}
        </p>
      </div>
    </div>
  );
}
