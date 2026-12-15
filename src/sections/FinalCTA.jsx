import React from 'react';
import { PrimaryButton } from '../components/PrimaryButton';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { SparkDoodle } from '../components/EducationalIllustration';

export function FinalCTA() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="relative overflow-hidden bg-[#2349A8] py-16 lg:py-24 text-white pattern-dot-grid-light"
    >
      <div className="leo-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6" data-aos="fade-up">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-[#FFC94A]">
              <SparkDoodle className="h-4 w-4 text-[#FFC94A]" />
              <span>Inspiring Curiosity. Empowering Tomorrow.</span>
            </div>

            <h2
              id="final-cta-heading"
              className="font-heading font-extrabold type-section-title text-white"
            >
              Their Future Begins
              <br />
              With the <span className="text-[#FFC94A]">Joy of Learning.</span>
            </h2>

            <p className="type-body text-blue-100 max-w-xl">
              Discover the possibilities of meaningful education, creative exploration and a
              learning journey that encourages young minds to grow with confidence.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <PrimaryButton href="#admissions" variant="highlight">
                Explore the Admission Journey
              </PrimaryButton>
              <PrimaryButton href="#gallery" variant="secondaryLight">
                Discover Campus Life
              </PrimaryButton>
            </div>
          </div>

          <div className="lg:col-span-6" data-aos="fade-left">
            <div className="relative mx-auto max-w-xl">
              <div
                className="pointer-events-none absolute -right-4 -bottom-4 h-28 w-28 rounded-3xl bg-[#FFC94A]"
                aria-hidden="true"
              />
              <div className="relative z-10 overflow-hidden rounded-[28px] sm:rounded-tl-[110px] sm:rounded-br-[110px] border-4 border-white/90 shadow-2xl aspect-[3/2]">
                <ImageWithFallback
                  src="/assets/images/hero/final-cta-students.jpg"
                  alt="Illustrative photograph of joyful students walking along a sunlit green campus path"
                  className="h-full w-full"
                  fallbackTitle="Joyful School Community"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
