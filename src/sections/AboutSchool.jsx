import React from 'react';
import { Compass, Sparkles } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { NotebookDoodlePanel } from '../components/EducationalIllustration';

const CORE_VALUES = [
  { name: 'Curiosity', color: '#2349A8', bg: '#E8F2FF' },
  { name: 'Integrity', color: '#14234A', bg: '#EEF2FA' },
  { name: 'Respect', color: '#28775C', bg: '#EBF8F2' },
  { name: 'Creativity', color: '#AC493B', bg: '#FFF1EE' },
  { name: 'Responsibility', color: '#A86E08', bg: '#FFF9EC' },
  { name: 'Collaboration', color: '#3565D9', bg: '#E8F2FF' },
  { name: 'Compassion', color: '#28775C', bg: '#EBF8F2' },
  { name: 'Perseverance', color: '#AC493B', bg: '#EAE7FA' },
];

export function AboutSchool() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="leo-section bg-white"
    >
      <div className="leo-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Visual Composition */}
          <div
            className="lg:col-span-6 relative"
            data-aos="fade-right"
          >
            <div className="overflow-hidden rounded-[24px] border border-[#DCE3ED] aspect-[16/11] elevated-card-shadow">
              <ImageWithFallback
                src="/assets/images/campus/campus-exterior.jpg"
                alt="Illustrative welcoming campus environment at LEO International School"
                className="h-full w-full"
                fallbackTitle="LEO Campus Environment"
              />
            </div>

            <div className="mt-4 grid grid-cols-12 gap-4 items-center">
              <div className="col-span-7 overflow-hidden rounded-2xl border border-[#DCE3ED] aspect-[4/3] shadow-sm">
                <ImageWithFallback
                  src="/assets/images/academics/primary.jpg"
                  alt="Illustrative classroom activity showing engaged students"
                  className="h-full w-full"
                  fallbackTitle="Classroom Learning"
                />
              </div>
              <div className="col-span-5 flex flex-col items-center justify-center rounded-2xl border border-[#DCE3ED] bg-[#FFF9EC] p-4 text-center">
                <NotebookDoodlePanel className="w-28 h-auto" />
                <p className="mt-2 font-accent text-xl font-bold text-[#2349A8]">
                  “Every idea matters.”
                </p>
              </div>
            </div>
          </div>

          {/* Right Narrative, Mission, Vision & Core Values */}
          <div className="lg:col-span-6 space-y-6" data-aos="fade-left">
            <SectionHeading
              label="01 / OUR SCHOOL"
              title="Where Learning Meets Life."
              titleId="about-heading"
            />

            <div className="space-y-4 type-body text-[#596579]">
              <p>
                LEO International School represents an educational environment where academic
                learning is complemented by curiosity, creativity, confidence and meaningful
                everyday experiences.
              </p>
              <p>
                Our demonstration school philosophy recognises that every learner brings individual
                strengths, interests and opportunities for development.
              </p>
              <p>
                Through thoughtfully planned academic experiences, creative activities, sports,
                technology and supportive relationships, education can help students develop
                knowledge, responsibility and the confidence to explore their future.
              </p>
            </div>

            {/* Philosophy Quote */}
            <blockquote className="rounded-2xl border-l-4 border-[#FFC94A] bg-[#FFF9EC] px-5 py-4 font-heading text-base sm:text-lg font-bold text-[#14234A]">
              “Every child learns differently. Every learner deserves an opportunity to grow.”
            </blockquote>

            {/* Mission & Vision */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-[#DCE3ED] bg-[#E8F2FF]/65 p-5">
                <div className="flex items-center gap-2 text-[#2349A8] font-heading text-sm font-extrabold uppercase tracking-wider">
                  <Compass className="h-4 w-4" aria-hidden="true" />
                  <span>Mission</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#202B40]">
                  To inspire curiosity, encourage meaningful learning and support the academic,
                  personal and creative development of every learner.
                </p>
              </div>

              <div className="rounded-2xl border border-[#DCE3ED] bg-[#EBF8F2]/75 p-5">
                <div className="flex items-center gap-2 text-[#28775C] font-heading text-sm font-extrabold uppercase tracking-wider">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span>Vision</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#202B40]">
                  To represent an inclusive and progressive educational environment that prepares
                  students to approach the future with knowledge, confidence and responsibility.
                </p>
              </div>
            </div>

            {/* Core Values */}
            <div>
              <h3 className="font-heading text-sm font-extrabold uppercase tracking-wider text-[#596579]">
                Core Values
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {CORE_VALUES.map((val) => (
                  <span
                    key={val.name}
                    className="rounded-full border border-[#DCE3ED] px-3.5 py-1.5 text-xs sm:text-sm font-bold"
                    style={{ backgroundColor: val.bg, color: val.color }}
                  >
                    {val.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
