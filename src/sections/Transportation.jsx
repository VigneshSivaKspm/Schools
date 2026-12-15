import React from 'react';
import { Bus, MapPin } from 'lucide-react';
import {
  TRANSPORTATION_COVERAGE,
  TRANSPORTATION_FEATURES,
  TRANSPORTATION_MANDATORY_NOTICE,
} from '../data/transportation';
import { SectionHeading } from '../components/SectionHeading';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { IconResolver } from '../components/IconResolver';
import { DemoNotice } from '../components/DemoNotice';

export function Transportation() {
  return (
    <section
      id="transportation"
      aria-labelledby="transportation-heading"
      className="leo-section bg-[#FFF9EC] border-y border-[#FFE08A]"
    >
      <div className="leo-container space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left: Transportation Info & Coverage Directory */}
          <div className="lg:col-span-6 space-y-6" data-aos="fade-right">
            <SectionHeading
              label="11 / THE JOURNEY TO SCHOOL"
              title="Connecting Home and Campus."
              description="Explore how school transportation information may be presented to help parents understand illustrative service coverage and travel arrangements."
              titleId="transportation-heading"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {TRANSPORTATION_FEATURES.map((feat) => (
                <div
                  key={feat.id}
                  className="rounded-2xl border border-[#FFE08A] bg-white p-4"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FFC94A]/30 text-[#A86E08]">
                      <IconResolver name={feat.icon} className="h-4 w-4" />
                    </span>
                    <h3 className="font-heading text-sm font-extrabold text-[#14234A]">
                      {feat.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#596579]">
                    {feat.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Sample Coverage Directory */}
            <div className="rounded-2xl border border-[#DCE3ED] bg-white p-5">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#2349A8]">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>Illustrative Neighbourhood Coverage Examples</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {TRANSPORTATION_COVERAGE.map((place) => (
                  <span
                    key={place}
                    className="rounded-full border border-[#DCE3ED] bg-[#FFF9EC] px-3 py-1 text-xs font-bold text-[#14234A]"
                  >
                    {place}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: School Bus Photo + Static Conceptual Route Illustration */}
          <div className="lg:col-span-6 space-y-4" data-aos="fade-left">
            <div className="overflow-hidden rounded-[24px] border-4 border-white bg-white elevated-card-shadow aspect-[4/3]">
              <ImageWithFallback
                src="/assets/images/transportation/school-bus.jpg"
                alt="Illustrative photograph of a yellow school bus parked inside a school campus"
                className="h-full w-full"
                fallbackTitle="School Transportation Concept"
              />
            </div>

            {/* Static Conceptual Route Diagram (Not GPS/Maps) */}
            <div className="rounded-2xl border border-[#FFE08A] bg-white p-5 soft-paper-shadow">
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <Bus className="h-4 w-4 text-[#A86E08]" aria-hidden="true" />
                  <span className="font-heading text-sm font-extrabold text-[#14234A]">
                    Conceptual Route Presentation
                  </span>
                </div>
                <span className="rounded-full bg-[#FFF9EC] px-2.5 py-0.5 text-[11px] font-bold text-[#A86E08]">
                  Static Graphic
                </span>
              </div>

              <svg
                viewBox="0 0 520 88"
                fill="none"
                className="w-full h-auto"
                role="img"
                aria-label="Conceptual route illustration from neighbourhood stops to LEO campus"
              >
                <path
                  d="M36 44C140 16 220 72 320 44C390 24 445 44 484 44"
                  stroke="#2349A8"
                  strokeWidth="3.5"
                  strokeDasharray="6 6"
                  strokeLinecap="round"
                />
                <circle cx="36" cy="44" r="10" fill="#FFC94A" stroke="#14234A" strokeWidth="2.5" />
                <circle cx="178" cy="40" r="8" fill="#A9DFC8" stroke="#14234A" strokeWidth="2" />
                <circle cx="320" cy="44" r="8" fill="#E87967" stroke="#14234A" strokeWidth="2" />
                <rect x="466" y="28" width="32" height="32" rx="8" fill="#2349A8" />
                <text x="16" y="76" fill="#596579" fontSize="11" fontWeight="700">
                  Sample Stop A
                </text>
                <text x="148" y="76" fill="#596579" fontSize="11" fontWeight="700">
                  Sample Stop B
                </text>
                <text x="292" y="76" fill="#596579" fontSize="11" fontWeight="700">
                  Sample Stop C
                </text>
                <text x="444" y="76" fill="#14234A" fontSize="11" fontWeight="800">
                  Campus Gate
                </text>
              </svg>
            </div>
          </div>
        </div>

        <DemoNotice text={TRANSPORTATION_MANDATORY_NOTICE} variant="neutral" />
      </div>
    </section>
  );
}
