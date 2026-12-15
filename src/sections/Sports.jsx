import React, { useState } from 'react';
import { SPORTS_ACTIVITIES } from '../data/sports';
import { SectionHeading } from '../components/SectionHeading';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { SportsActivityTile } from '../components/SportsActivityTile';
import { DemoNotice } from '../components/DemoNotice';

export function Sports() {
  const [selectedId, setSelectedId] = useState(SPORTS_ACTIVITIES[0].id);
  const activeSport =
    SPORTS_ACTIVITIES.find((s) => s.id === selectedId) || SPORTS_ACTIVITIES[0];

  return (
    <section
      id="sports"
      aria-labelledby="sports-heading"
      className="leo-section bg-[#EBF8F2]/65"
    >
      <div className="leo-container space-y-10">
        <SectionHeading
          label="07 / PLAY. PARTICIPATE. PERSEVERE."
          title="Confidence Beyond the Classroom."
          description="Physical education and age-appropriate sports can provide opportunities for movement, teamwork, discipline and the development of healthy participation habits."
          titleId="sports-heading"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Dynamic Sports Photography Collage */}
          <div className="lg:col-span-5 space-y-4" data-aos="fade-right">
            <div className="relative overflow-hidden rounded-[24px] border-4 border-white bg-white elevated-card-shadow aspect-[16/11]">
              <ImageWithFallback
                src={activeSport.image}
                alt={activeSport.alt}
                className="h-full w-full"
                fallbackTitle={activeSport.name}
                fallbackCaption="Illustrative Sports Programme"
              />
              <div className="absolute bottom-3 left-3 right-3 rounded-xl bg-[#14234A]/90 px-4 py-3 text-white backdrop-blur-xs">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#FFC94A]">
                  {activeSport.category} • Illustrative Programme
                </p>
                <p className="font-heading text-lg font-extrabold">{activeSport.name}</p>
                <p className="text-xs text-slate-200">{activeSport.focus}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="overflow-hidden rounded-2xl border-2 border-white shadow-sm aspect-[4/3]">
                <ImageWithFallback
                  src="/assets/images/hero/hero-sports.jpg"
                  alt="Illustrative photograph of outdoor team sports"
                  className="h-full w-full"
                  fallbackTitle="Team Play"
                />
              </div>
              <div className="overflow-hidden rounded-2xl border-2 border-white shadow-sm aspect-[4/3]">
                <ImageWithFallback
                  src="/assets/images/sports/sports-yoga.jpg"
                  alt="Illustrative photograph of students practising mindful yoga"
                  className="h-full w-full"
                  fallbackTitle="Yoga & Balance"
                />
              </div>
            </div>
          </div>

          {/* Right: 8 Sports Activity Selectors */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5" data-aos="fade-left">
            {SPORTS_ACTIVITIES.map((sport) => (
              <SportsActivityTile
                key={sport.id}
                sport={sport}
                isSelected={sport.id === activeSport.id}
                onSelect={setSelectedId}
              />
            ))}
          </div>
        </div>

        <DemoNotice
          text="All sports activities and physical education programmes shown here are illustrative demonstration examples."
          variant="mint"
        />
      </div>
    </section>
  );
}
