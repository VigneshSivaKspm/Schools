import React from 'react';
import { ShieldCheck, HeartHandshake } from 'lucide-react';
import { WELLBEING_FOCUS_AREAS, WELLBEING_MANDATORY_NOTICE } from '../data/wellbeing';
import { SectionHeading } from '../components/SectionHeading';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { IconResolver } from '../components/IconResolver';
import { DemoNotice } from '../components/DemoNotice';

export function StudentWellbeing() {
  return (
    <section
      id="wellbeing"
      aria-labelledby="wellbeing-heading"
      className="leo-section bg-[#A9DFC8]/40"
    >
      <div className="leo-container space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Narrative + Photograph */}
          <div className="lg:col-span-5 space-y-6" data-aos="fade-up">
            <SectionHeading
              label="10 / CARE, COMFORT & RESPONSIBILITY"
              title="Learning Begins With Feeling Supported."
              description="Supportive learning environments recognise the importance of student wellbeing, appropriate supervision, respectful relationships and responsible school procedures."
              labelColor="#28775C"
              titleId="wellbeing-heading"
            />

            <div className="overflow-hidden rounded-[24px] border-4 border-white bg-white elevated-card-shadow aspect-[7/6]">
              <ImageWithFallback
                src="/assets/images/wellbeing/wellbeing-care.jpg"
                alt="Illustrative photograph of a supportive teacher conversing warmly with a student"
                className="h-full w-full"
                fallbackTitle="Care & Supportive Guidance"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm font-bold text-[#14234A]">
              <span className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 shadow-xs">
                <ShieldCheck className="h-4 w-4 text-[#28775C]" aria-hidden="true" />
                <span>Illustrative Safeguarding Principles</span>
              </span>
              <span className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 shadow-xs">
                <HeartHandshake className="h-4 w-4 text-[#2349A8]" aria-hidden="true" />
                <span>Respectful Relationships</span>
              </span>
            </div>
          </div>

          {/* Right: 8 Student Support Focus Areas */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5" data-aos="fade-up" data-aos-delay="100">
            {WELLBEING_FOCUS_AREAS.map((area) => (
              <div
                key={area.id}
                className="rounded-2xl border border-[#28775C]/20 bg-white p-5 soft-paper-shadow"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#EBF8F2] text-[#28775C]">
                    <IconResolver name={area.icon} className="h-4 w-4" />
                  </span>
                  <span className="font-heading text-xs font-extrabold text-[#28775C]">
                    {area.number}
                  </span>
                </div>
                <h3 className="mt-3 font-heading text-base font-extrabold text-[#14234A]">
                  {area.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#596579]">
                  {area.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <DemoNotice text={WELLBEING_MANDATORY_NOTICE} variant="mint" />
      </div>
    </section>
  );
}
