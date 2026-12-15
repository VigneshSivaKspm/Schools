import React from 'react';
import {
  ACHIEVEMENTS,
  ACHIEVEMENTS_DISCLAIMER,
  SAMPLE_ACADEMIC_STATISTICS,
} from '../data/achievements';
import { SectionHeading } from '../components/SectionHeading';
import { IconResolver } from '../components/IconResolver';
import { DemoNotice } from '../components/DemoNotice';

export function Achievements() {
  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="leo-section bg-white"
    >
      <div className="leo-container space-y-12">
        <SectionHeading
          label="12 / CELEBRATING LEARNING"
          title="Every Achievement Starts With an Effort."
          description="Explore illustrative examples of student achievements representing different areas of learning, creativity and participation."
          titleId="achievements-heading"
        />

        {/* 4 Sample Academic Statistics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 rounded-[24px] border border-[#DCE3ED] bg-[#E8F2FF]/55 p-6 sm:p-8">
          {SAMPLE_ACADEMIC_STATISTICS.map((stat, idx) => (
            <div
              key={stat.label}
              data-aos="fade-up"
              data-aos-delay={idx * 70}
              className="space-y-1.5"
            >
              <p
                className="font-heading font-extrabold type-stat-number"
                style={{ color: stat.color }}
              >
                {stat.value}
              </p>
              <p className="text-xs sm:text-sm font-bold text-[#14234A]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* 6 Fictional Achievement Examples */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {ACHIEVEMENTS.map((item, idx) => (
            <article
              key={item.id}
              data-aos="fade-up"
              data-aos-delay={(idx % 3) * 75}
              className="flex flex-col justify-between rounded-2xl border border-[#DCE3ED] bg-white p-6 soft-paper-shadow"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl"
                    style={{ backgroundColor: item.softBg, color: item.accent }}
                  >
                    <IconResolver name={item.icon} className="h-5 w-5" />
                  </span>
                  <span
                    className="rounded-full px-3 py-1 text-[11px] font-bold"
                    style={{ backgroundColor: item.softBg, color: item.accent }}
                  >
                    {item.category}
                  </span>
                </div>

                <p className="mt-4 text-xs font-bold uppercase tracking-wider text-[#596579]">
                  Fictional Showcase {item.number}
                </p>
                <h3 className="mt-1 font-heading text-lg font-extrabold text-[#14234A]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#596579]">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <DemoNotice text={ACHIEVEMENTS_DISCLAIMER} variant="sky" />
      </div>
    </section>
  );
}
