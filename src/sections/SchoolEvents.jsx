import React, { useState } from 'react';
import { CalendarDays } from 'lucide-react';
import { EVENTS_MANDATORY_NOTICE, SCHOOL_EVENTS } from '../data/events';
import { SectionHeading } from '../components/SectionHeading';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { EventCard } from '../components/EventCard';
import { EventDialog } from '../components/EventDialog';
import { DemoNotice } from '../components/DemoNotice';

export function SchoolEvents() {
  const [featuredEvent, setFeaturedEvent] = useState(SCHOOL_EVENTS[0]);
  const [dialogEvent, setDialogEvent] = useState(null);

  return (
    <section
      id="events"
      aria-labelledby="events-heading"
      className="leo-section bg-[#FFF9EC]/80"
    >
      <div className="leo-container space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <SectionHeading
            label="15 / LIFE AT LEO"
            title="Learning Is Worth Celebrating."
            description="Explore fictional examples of school events that bring learning, creativity, community and participation together."
            titleId="events-heading"
          />
          <DemoNotice text={EVENTS_MANDATORY_NOTICE} variant="neutral" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Featured Sample Event Preview */}
          <div
            className="lg:col-span-5 rounded-[24px] border border-[#DCE3ED] bg-white p-5 sm:p-6 soft-paper-shadow"
            data-aos="fade-up"
          >
            <div className="overflow-hidden rounded-2xl border border-[#DCE3ED] aspect-[4/3]">
              <ImageWithFallback
                src={featuredEvent.image}
                alt={featuredEvent.alt}
                className="h-full w-full"
                fallbackTitle={featuredEvent.name}
              />
            </div>

            <div className="mt-5 space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFC94A] px-3 py-1 text-xs font-bold text-[#14234A]">
                  <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Sample Month: {featuredEvent.month}</span>
                </span>
                <span className="rounded-full bg-[#E8F2FF] px-3 py-1 text-xs font-bold text-[#2349A8]">
                  {featuredEvent.category}
                </span>
              </div>

              <h3 className="font-heading text-2xl font-extrabold text-[#14234A]">
                {featuredEvent.name}
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-[#596579]">
                {featuredEvent.description}
              </p>
              <p className="text-xs sm:text-sm font-semibold text-[#202B40]">
                {featuredEvent.highlights}
              </p>

              <button
                type="button"
                onClick={() => setDialogEvent(featuredEvent)}
                className="mt-2 inline-flex min-h-[44px] items-center rounded-xl bg-[#2349A8] px-4 py-2 text-sm font-bold text-white hover:bg-[#1b3a8a] cursor-pointer"
              >
                Open Sample Event Details
              </button>
            </div>
          </div>

          {/* Right: 8 Sample Events List */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {SCHOOL_EVENTS.map((ev, idx) => (
              <EventCard
                key={ev.id}
                event={ev}
                index={idx}
                isSelected={ev.id === featuredEvent.id}
                onSelect={(selected) => {
                  setFeaturedEvent(selected);
                  setDialogEvent(selected);
                }}
              />
            ))}
          </div>
        </div>
      </div>

      <EventDialog event={dialogEvent} onClose={() => setDialogEvent(null)} />
    </section>
  );
}
