import React from 'react';
import { GraduationCap, Users, Palette, School } from 'lucide-react';
import { DemoNotice } from '../components/DemoNotice';

const HIGHLIGHTS = [
  {
    id: 'kg-xii',
    value: 'KG–XII',
    label: 'Illustrative Learning Journey',
    color: '#2349A8',
    bg: '#E8F2FF',
    Icon: GraduationCap,
  },
  {
    id: 'ratio',
    value: '20:1',
    label: 'Sample Student–Teacher Ratio',
    color: '#A86E08',
    bg: '#FFFFFF',
    Icon: Users,
  },
  {
    id: 'clubs',
    value: '25+',
    label: 'Illustrative Student Clubs & Activities',
    color: '#28775C',
    bg: '#EBF8F2',
    Icon: Palette,
  },
  {
    id: 'facilities',
    value: '10+',
    label: 'Sample Learning & Activity Facilities',
    color: '#AC493B',
    bg: '#FFF1EE',
    Icon: School,
  },
];

export function SchoolHighlights() {
  return (
    <section
      aria-label="Illustrative school highlights"
      className="bg-[#FFF9EC] pattern-warm-grid border-y border-[#FFE08A]/70 py-12 lg:py-16"
    >
      <div className="leo-container">
        {/* Four open information groups (not identical boxed cards) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {HIGHLIGHTS.map((item, idx) => {
            const Icon = item.Icon;
            return (
              <div
                key={item.id}
                data-aos="fade-up"
                data-aos-delay={idx * 75}
                className="flex flex-col items-start lg:border-r lg:last:border-r-0 border-[#DCE3ED] lg:pr-6"
              >
                <div
                  className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#DCE3ED]/80 shadow-xs"
                  style={{ backgroundColor: item.bg, color: item.color }}
                >
                  <Icon className="h-5 w-5" strokeWidth={1.85} aria-hidden="true" />
                </div>
                <p
                  className="font-heading font-extrabold type-stat-number"
                  style={{ color: item.color }}
                >
                  {item.value}
                </p>
                <p className="mt-2 text-sm sm:text-base font-bold text-[#14234A]">
                  {item.label}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex justify-start">
          <DemoNotice
            text="All numerical figures represent fictional school demonstration content and are not verified institutional statistics."
            variant="neutral"
          />
        </div>
      </div>
    </section>
  );
}
