import React from 'react';
import { Check, ArrowRight, Sparkles } from 'lucide-react';
import { THEME } from '../config/theme';
import { ImageWithFallback } from './ImageWithFallback';
import { AcademicStageCard } from './AcademicStageCard';

export function AcademicJourneyViewer({
  divisions,
  selectedId,
  onSelect,
  onExploreProgramme,
}) {
  const activeDivision =
    divisions.find((d) => d.id === selectedId) || divisions[0];
  const palette =
    THEME.divisionColors[activeDivision.colorToken] || THEME.divisionColors.primary;

  return (
    <div>
      {/* Mobile & Tablet: Vertical Pathway Accordions */}
      <div className="space-y-3 lg:hidden">
        {divisions.map((division) => (
          <AcademicStageCard
            key={division.id}
            division={division}
            isSelected={division.id === activeDivision.id}
            onSelect={onSelect}
            onExploreProgramme={onExploreProgramme}
          />
        ))}
      </div>

      {/* Desktop: Connected Pathway Selector + Featured Content Panel */}
      <div className="hidden lg:grid lg:grid-cols-12 lg:gap-8 lg:items-stretch">
        {/* Left: Connected 5-Stage Pathway */}
        <div className="lg:col-span-5 relative flex flex-col justify-between gap-3">
          {/* Vertical connecting track */}
          <div
            className="pointer-events-none absolute left-[35px] top-10 bottom-10 w-0.5 bg-[#DCE3ED]"
            aria-hidden="true"
          />

          {divisions.map((div) => {
            const divPalette =
              THEME.divisionColors[div.colorToken] || THEME.divisionColors.primary;
            const isActive = div.id === activeDivision.id;

            return (
              <button
                key={div.id}
                type="button"
                onClick={() => onSelect(div.id)}
                aria-pressed={isActive}
                className={`group relative z-10 flex items-center gap-4 rounded-2xl border p-4 text-left transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'border-[#2349A8] bg-white elevated-card-shadow translate-x-1'
                    : 'border-[#DCE3ED] bg-white/90 hover:border-[#3565D9]/50 hover:bg-white'
                }`}
              >
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl font-heading text-sm font-extrabold shadow-xs transition-transform group-hover:scale-105"
                  style={{
                    backgroundColor: divPalette.accent,
                    color: divPalette.textOnAccent,
                  }}
                >
                  {div.stageNumber}
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-heading text-lg font-extrabold text-[#14234A]">
                      {div.division}
                    </span>
                    <span
                      className="rounded-full px-2.5 py-0.5 text-xs font-bold"
                      style={{
                        backgroundColor: divPalette.softBg,
                        color: divPalette.accessibleText,
                      }}
                    >
                      {div.gradeRange}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs font-medium text-[#596579] line-clamp-1">
                    {div.title}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: Large Content Panel */}
        <div
          key={activeDivision.id}
          className="lg:col-span-7 flex flex-col justify-between rounded-[24px] border border-[#DCE3ED] bg-white p-7 xl:p-8 soft-paper-shadow animate-subtle-fade"
        >
          <div>
            <div className="grid grid-cols-12 gap-6 items-start">
              <div className="col-span-7">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold"
                    style={{
                      backgroundColor: palette.accent,
                      color: palette.textOnAccent,
                    }}
                  >
                    <span>Stage {activeDivision.stageNumber}</span>
                    <span>•</span>
                    <span>{activeDivision.gradeRange}</span>
                  </span>
                  <span
                    className="text-xs font-bold"
                    style={{ color: palette.accessibleText }}
                  >
                    {palette.badgeLabel}
                  </span>
                </div>

                <h3 className="mt-3 font-heading font-extrabold type-programme-title text-[#14234A]">
                  {activeDivision.division}
                </h3>
                <p className="mt-1 text-sm font-semibold text-[#3565D9]">
                  {activeDivision.title}
                </p>
                <p className="mt-3 type-body text-[#596579]">
                  {activeDivision.description}
                </p>
              </div>

              <div className="col-span-5">
                <div className="overflow-hidden rounded-2xl border border-[#DCE3ED] aspect-[4/3]">
                  <ImageWithFallback
                    src={activeDivision.image}
                    alt={activeDivision.alt}
                    className="h-full w-full"
                    fallbackTitle={activeDivision.division}
                    fallbackCaption={activeDivision.gradeRange}
                  />
                </div>
              </div>
            </div>

            {/* Age Group / Streams Info */}
            <div
              className="mt-5 rounded-xl border px-4 py-3 text-sm font-semibold flex flex-wrap items-center gap-2"
              style={{
                backgroundColor: palette.softBg,
                borderColor: palette.border,
                color: '#14234A',
              }}
            >
              <Sparkles
                className="h-4 w-4 shrink-0"
                style={{ color: palette.accessibleText }}
                aria-hidden="true"
              />
              <span>{activeDivision.ageGroup}</span>
              {activeDivision.streams && (
                <div className="flex flex-wrap gap-1.5 ml-auto">
                  {activeDivision.streams.map((stream) => (
                    <span
                      key={stream}
                      className="rounded-md bg-white px-2.5 py-0.5 text-xs font-bold text-[#14234A] border border-[#DCE3ED]"
                    >
                      {stream}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Selected Learning Focus Areas */}
            <div className="mt-6">
              <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-[#596579]">
                Key Illustrative Learning Focus
              </h4>
              <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2.5">
                {activeDivision.learningAreas.map((area) => (
                  <li
                    key={area}
                    className="flex items-start gap-2.5 text-sm font-medium text-[#202B40]"
                  >
                    <span
                      className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                      style={{
                        backgroundColor: palette.softBg,
                        color: palette.accessibleText,
                      }}
                    >
                      <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
                    </span>
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-7 pt-5 border-t border-[#DCE3ED] flex items-center justify-between gap-4">
            <span className="text-xs font-medium text-[#596579]">
              {activeDivision.demoNotice}
            </span>
            <button
              type="button"
              onClick={() => onExploreProgramme?.(activeDivision)}
              className="group inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#2349A8] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1b3a8a] cursor-pointer"
            >
              <span>Explore Programme</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
