import React from 'react';
import { Sparkles, BookOpen, Compass } from 'lucide-react';
import { BRAND } from '../config/brand';
import { PrimaryButton } from '../components/PrimaryButton';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { PencilUnderline, SparkDoodle } from '../components/EducationalIllustration';

export function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-[#E8F2FF] pattern-notebook-lines pt-8 pb-12 lg:pt-12 lg:pb-16 lg:min-h-[760px] flex items-center"
    >
      {/* Subtle Yellow Accent Shape & Educational Doodles */}
      <div
        className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-[#FFC94A]/35 blur-2xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-6 bottom-8 hidden lg:block text-[#2349A8]/20"
        aria-hidden="true"
      >
        <SparkDoodle className="h-12 w-12" />
      </div>

      <div className="leo-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Content Column */}
          <div className="lg:col-span-6 space-y-6 animate-gentle-reveal">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#BDD4FA] bg-white/90 px-4 py-1.5 text-xs font-extrabold tracking-[0.14em] uppercase text-[#2349A8] shadow-xs">
              <span className="h-2 w-2 rounded-full bg-[#FFC94A]" aria-hidden="true" />
              <span>WELCOME TO LEO INTERNATIONAL SCHOOL</span>
            </div>

            <h1
              id="hero-heading"
              className="font-heading font-extrabold type-hero text-[#14234A]"
            >
              Big Dreams Begin
              <br />
              With{' '}
              <span className="relative inline-block text-[#2349A8]">
                Curious Minds.
                <PencilUnderline className="absolute -bottom-2 left-0 w-full h-3.5 text-[#FFC94A]" />
              </span>
            </h1>

            <p className="type-body max-w-xl text-[#202B40] font-medium">
              At LEO International School, learning is a journey of discovery. Explore an
              educational experience that brings together academic understanding, creativity,
              confidence, character and opportunities to grow.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <PrimaryButton href="#admissions" variant="primary">
                Explore Admissions
              </PrimaryButton>
              <PrimaryButton href="#facilities" variant="secondary">
                Discover Our Campus
              </PrimaryButton>
            </div>

            {/* Three Educational Labels */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <span className="inline-flex items-center gap-2 rounded-xl border border-[#DCE3ED] bg-white px-3.5 py-2 text-xs sm:text-sm font-bold text-[#14234A]">
                <BookOpen className="h-4 w-4 text-[#2349A8]" aria-hidden="true" />
                <span>Academic Learning</span>
              </span>
              <span className="inline-flex items-center gap-2 rounded-xl border border-[#DCE3ED] bg-white px-3.5 py-2 text-xs sm:text-sm font-bold text-[#14234A]">
                <Sparkles className="h-4 w-4 text-[#AC493B]" aria-hidden="true" />
                <span>Creative Exploration</span>
              </span>
              <span className="inline-flex items-center gap-2 rounded-xl border border-[#DCE3ED] bg-white px-3.5 py-2 text-xs sm:text-sm font-bold text-[#14234A]">
                <Compass className="h-4 w-4 text-[#28775C]" aria-hidden="true" />
                <span>Holistic Development</span>
              </span>
            </div>

            {/* Understated Visible Demonstration Notice */}
            <p className="inline-flex items-center gap-2 text-xs font-semibold text-[#596579]">
              <span
                className="h-2 w-2 rounded-full bg-[#28775C]"
                aria-hidden="true"
              />
              <span>{BRAND.demoNoticeShort}</span>
            </p>
          </div>

          {/* Right Editorial Photography Collage */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-xl lg:max-w-none">
              {/* Decorative Yellow Accent Backing */}
              <div
                className="pointer-events-none absolute -right-3 -top-3 hidden sm:block h-28 w-28 rounded-3xl bg-[#FFC94A]"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -left-3 bottom-10 hidden sm:block h-24 w-24 rounded-full bg-[#A9DFC8]"
                aria-hidden="true"
              />

              {/* Dominant Main Classroom Photograph with Organic Boundary */}
              <div className="relative z-10 overflow-hidden rounded-[28px] sm:rounded-tl-[120px] sm:rounded-br-[120px] sm:rounded-tr-[28px] sm:rounded-bl-[28px] border-4 border-white bg-white elevated-card-shadow aspect-[4/3] animate-gentle-reveal delay-100">
                <ImageWithFallback
                  src="/assets/images/hero/hero-main.jpg"
                  alt="Illustrative classroom scene with South Indian students and a teacher engaged in collaborative learning"
                  priority
                  width={1200}
                  height={900}
                  className="h-full w-full"
                  fallbackTitle="Classroom Learning"
                  fallbackCaption="Illustrative Hero Scene"
                />
              </div>

              {/* Controlled Supporting 3-Photo Strip (Non-overlapping on mobile, composed below/inset on desktop) */}
              <div className="relative z-20 mt-4 lg:-mt-10 lg:px-6 grid grid-cols-3 gap-3 sm:gap-4">
                <div className="overflow-hidden rounded-2xl border-2 border-white bg-white shadow-md aspect-square animate-gentle-reveal delay-200">
                  <ImageWithFallback
                    src="/assets/images/hero/hero-science.jpg"
                    alt="Illustrative photograph of students exploring a supervised science and robotics activity"
                    className="h-full w-full"
                    fallbackTitle="Science & Robotics"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl border-2 border-white bg-white shadow-md aspect-square animate-gentle-reveal delay-300">
                  <ImageWithFallback
                    src="/assets/images/hero/hero-art.jpg"
                    alt="Illustrative photograph of children participating in a creative painting activity"
                    className="h-full w-full"
                    fallbackTitle="Creative Arts"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl border-2 border-white bg-white shadow-md aspect-square animate-gentle-reveal delay-400">
                  <ImageWithFallback
                    src="/assets/images/hero/hero-sports.jpg"
                    alt="Illustrative photograph of students enjoying supervised outdoor school sports"
                    className="h-full w-full"
                    fallbackTitle="Outdoor Sports"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
