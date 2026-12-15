import React from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { THEME } from '../config/theme';
import { ImageWithFallback } from './ImageWithFallback';

export function AcademicStageCard({
  division,
  isSelected,
  onSelect,
  onExploreProgramme,
}) {
  const palette = THEME.divisionColors[division.colorToken] || THEME.divisionColors.primary;

  return (
    <div
      className={`rounded-2xl border transition-all duration-200 ${
        isSelected
          ? 'border-[#2349A8] bg-white shadow-md'
          : 'border-[#DCE3ED] bg-white hover:border-[#3565D9]/50'
      }`}
    >
      <button
        type="button"
        onClick={() => onSelect(division.id)}
        aria-expanded={isSelected}
        className="flex w-full items-center justify-between gap-4 p-4 sm:p-5 text-left cursor-pointer"
      >
        <div className="flex items-center gap-3.5 min-w-0">
          <span
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl font-heading text-sm font-extrabold"
            style={{
              backgroundColor: palette.accent,
              color: palette.textOnAccent,
            }}
          >
            {division.stageNumber}
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-heading text-base sm:text-lg font-extrabold text-[#14234A]">
                {division.division}
              </span>
              <span
                className="rounded-full px-2.5 py-0.5 text-xs font-bold"
                style={{
                  backgroundColor: palette.softBg,
                  color: palette.accessibleText,
                }}
              >
                {division.gradeRange}
              </span>
            </div>
            <p className="mt-0.5 text-xs font-medium text-[#596579] truncate">
              {division.title}
            </p>
          </div>
        </div>
        <span
          className="text-xs font-bold uppercase tracking-wider shrink-0"
          style={{ color: palette.accessibleText }}
        >
          {isSelected ? 'Open' : 'View'}
        </span>
      </button>

      {isSelected && (
        <div className="border-t border-[#DCE3ED] p-4 sm:p-5 space-y-4">
          <div className="overflow-hidden rounded-xl aspect-[4/3]">
            <ImageWithFallback
              src={division.image}
              alt={division.alt}
              className="h-full w-full"
              fallbackTitle={division.division}
              fallbackCaption={division.gradeRange}
            />
          </div>
          <p className="text-sm leading-relaxed text-[#596579]">{division.description}</p>
          <p className="text-xs font-semibold text-[#14234A]">{division.ageGroup}</p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {division.learningAreas.map((area) => (
              <li key={area} className="flex items-start gap-2 text-xs sm:text-sm text-[#202B40]">
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0"
                  style={{ color: palette.accessibleText }}
                  aria-hidden="true"
                />
                <span>{area}</span>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => onExploreProgramme?.(division)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold text-white transition-opacity hover:opacity-95 cursor-pointer"
            style={{ backgroundColor: '#2349A8' }}
          >
            <span>Explore Programme in Enquiry Preview</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
