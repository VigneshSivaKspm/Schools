import React from 'react';
import { CheckCircle2, Sparkles } from 'lucide-react';
import { IconResolver } from './IconResolver';
import { ImageWithFallback } from './ImageWithFallback';

export function DiscoveryLabViewer({
  activities,
  selectedId,
  onSelect,
}) {
  const active = activities.find((a) => a.id === selectedId) || activities[0];

  return (
    <div className="rounded-[24px] border border-white/15 bg-[#14234A] p-4 sm:p-6 lg:p-8 text-white shadow-xl">
      {/* Top: 6 Activity Selectors */}
      <div
        role="tablist"
        aria-label="Discovery Lab learning areas"
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5"
      >
        {activities.map((item) => {
          const isSelected = item.id === active.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => onSelect(item.id)}
              className={`flex min-h-[54px] flex-col items-start justify-center rounded-xl border p-3 text-left transition-all duration-200 cursor-pointer ${
                isSelected
                  ? 'border-[#FFC94A] bg-[#FFC94A] text-[#14234A] shadow-md'
                  : 'border-white/15 bg-white/5 text-white hover:bg-white/12'
              }`}
            >
              <div className="flex w-full items-center justify-between gap-1">
                <IconResolver
                  name={item.icon}
                  className={`h-4 w-4 ${isSelected ? 'text-[#14234A]' : 'text-[#FFC94A]'}`}
                />
                <span
                  className={`font-heading text-[11px] font-extrabold ${
                    isSelected ? 'text-[#14234A]/80' : 'text-slate-300'
                  }`}
                >
                  {item.number}
                </span>
              </div>
              <span className="mt-1.5 font-heading text-xs sm:text-[13px] font-bold leading-snug">
                {item.shortLabel}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Discovery Board Content */}
      <div
        key={active.id}
        className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center rounded-2xl bg-white p-5 sm:p-7 text-[#202B40] animate-subtle-fade"
      >
        {/* Left: Large Activity Photograph */}
        <div className="lg:col-span-6">
          <div className="relative overflow-hidden rounded-2xl border border-[#DCE3ED] aspect-[4/3]">
            <ImageWithFallback
              src={active.image}
              alt={active.alt}
              className="h-full w-full"
              fallbackTitle={active.name}
              fallbackCaption="Illustrative Discovery Lab Activity"
            />
            <div className="absolute bottom-3 left-3 rounded-lg bg-[#14234A]/90 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-xs">
              {active.ageSuitability}
            </div>
          </div>
        </div>

        {/* Right: Activity Details & Objectives */}
        <div className="lg:col-span-6 space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold"
              style={{ backgroundColor: active.softColor, color: active.accent }}
            >
              <IconResolver name={active.icon} className="h-3.5 w-3.5" />
              <span>Discovery Module {active.number}</span>
            </span>
            <span className="text-xs font-semibold text-[#596579]">
              Illustrative Activity Concept
            </span>
          </div>

          <h3 className="font-heading font-extrabold type-programme-title text-[#14234A]">
            {active.name}
          </h3>

          <p className="type-body text-[#596579]">{active.description}</p>

          <div>
            <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-[#596579]">
              Illustrative Learning Objectives
            </h4>
            <ul className="mt-2.5 space-y-2">
              {active.objectives.map((obj) => (
                <li key={obj} className="flex items-start gap-2.5 text-sm font-medium text-[#202B40]">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0"
                    style={{ color: active.accent }}
                    aria-hidden="true"
                  />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="rounded-xl border border-[#DCE3ED] p-3.5 text-xs sm:text-sm font-semibold text-[#14234A] flex items-start gap-2.5"
            style={{ backgroundColor: active.softColor }}
          >
            <Sparkles
              className="mt-0.5 h-4 w-4 shrink-0"
              style={{ color: active.accent }}
              aria-hidden="true"
            />
            <span>{active.sampleActivity}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
