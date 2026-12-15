import React from 'react';
import {
  BookOpen,
  Sparkles,
  Users,
  Laptop,
  Palette,
  HeartHandshake,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { ImageWithFallback } from '../components/ImageWithFallback';

const DIFFERENTIATORS = [
  {
    number: '01',
    title: 'Meaningful Academic Learning',
    description:
      'Encouraging subject understanding, curiosity and age-appropriate academic development.',
    Icon: BookOpen,
  },
  {
    number: '02',
    title: 'Holistic Education',
    description:
      'Recognising the importance of learning, creativity, movement, character and social experiences.',
    Icon: Sparkles,
  },
  {
    number: '03',
    title: 'Individual Learning Awareness',
    description:
      'Acknowledging that students may have different strengths, interests and learning requirements.',
    Icon: Users,
  },
  {
    number: '04',
    title: 'Future-Ready Thinking',
    description:
      'Exploring appropriate technology, problem-solving and responsible digital awareness.',
    Icon: Laptop,
  },
  {
    number: '05',
    title: 'Creative Opportunities',
    description:
      'Providing illustrative opportunities for artistic expression, communication and exploration.',
    Icon: Palette,
  },
  {
    number: '06',
    title: 'Supportive Relationships',
    description:
      'Recognising the importance of respectful interactions between students, educators and families.',
    Icon: HeartHandshake,
  },
  {
    number: '07',
    title: 'Parent Partnership',
    description:
      'Encouraging appropriate communication and collaboration between school and home.',
    Icon: Mail,
  },
  {
    number: '08',
    title: 'Character and Values',
    description:
      'Promoting respect, integrity, empathy, responsibility and perseverance.',
    Icon: ShieldCheck,
  },
];

export function WhyChooseLEO() {
  return (
    <section
      id="why-leo"
      aria-labelledby="why-leo-heading"
      className="leo-section bg-white"
    >
      <div className="leo-container space-y-10">
        <SectionHeading
          label="14 / THE LEO LEARNING APPROACH"
          title={
            <>
              More Than a School.
              <br />
              A Foundation for Life.
            </>
          }
          description="All principles below represent illustrative educational priorities designed to communicate a balanced, child-centred learning philosophy."
          titleId="why-leo-heading"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Left 4 Panels */}
          <div className="lg:col-span-4 space-y-4">
            {DIFFERENTIATORS.slice(0, 4).map((item, idx) => {
              const Icon = item.Icon;
              return (
                <div
                  key={item.number}
                  data-aos="fade-up"
                  data-aos-delay={idx * 70}
                  className="rounded-2xl border border-[#DCE3ED] bg-[#FFF9EC]/75 p-4 sm:p-5"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FFC94A] text-[#14234A]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <span className="text-[11px] font-extrabold text-[#2349A8]">
                        {item.number}
                      </span>
                      <h3 className="font-heading text-base font-extrabold text-[#14234A]">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#596579]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Centre Student Photograph */}
          <div className="lg:col-span-4" data-aos="fade-up">
            <div className="relative overflow-hidden rounded-[28px] border-4 border-[#E8F2FF] bg-[#E8F2FF] elevated-card-shadow aspect-[3/4]">
              <ImageWithFallback
                src="/assets/images/hero/final-cta-students.jpg"
                alt="Illustrative photograph of confident school students walking across a sunlit campus"
                className="h-full w-full"
                fallbackTitle="LEO Learning Community"
              />
              <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-[#14234A]/90 p-4 text-white backdrop-blur-xs">
                <p className="font-accent text-xl text-[#FFC94A]">
                  Learn. Explore. Become.
                </p>
                <p className="mt-0.5 text-xs text-slate-200">
                  Illustrative educational philosophy showcase
                </p>
              </div>
            </div>
          </div>

          {/* Right 4 Panels */}
          <div className="lg:col-span-4 space-y-4">
            {DIFFERENTIATORS.slice(4, 8).map((item, idx) => {
              const Icon = item.Icon;
              return (
                <div
                  key={item.number}
                  data-aos="fade-up"
                  data-aos-delay={idx * 70}
                  className="rounded-2xl border border-[#DCE3ED] bg-[#EBF8F2]/70 p-4 sm:p-5"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#2349A8] text-white">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <span className="text-[11px] font-extrabold text-[#28775C]">
                        {item.number}
                      </span>
                      <h3 className="font-heading text-base font-extrabold text-[#14234A]">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#596579]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
