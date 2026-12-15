import React from 'react';
import { IconResolver } from './IconResolver';
import { ImageWithFallback } from './ImageWithFallback';

export function LearningMethodViewer({
  methods,
  selectedId,
  onSelect,
}) {
  const active = methods.find((m) => m.id === selectedId) || methods[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
      {/* Left/Top: Featured Learning Principle + Photograph */}
      <div className="lg:col-span-5 rounded-[24px] border border-[#DCE3ED] bg-white p-5 sm:p-6 soft-paper-shadow">
        <div
          key={active.id}
          className="animate-subtle-fade"
        >
          <div className="overflow-hidden rounded-2xl aspect-[4/3] border border-[#DCE3ED]">
            <ImageWithFallback
              src={active.image}
              alt={active.alt}
              className="h-full w-full"
              fallbackTitle={active.title}
              fallbackCaption={`Approach ${active.number}`}
            />
          </div>

          <div className="mt-5 flex items-center gap-3">
            <div
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
              style={{ backgroundColor: active.softBg, color: active.accent }}
            >
              <IconResolver name={active.icon} className="h-5 w-5" />
            </div>
            <div>
              <span
                className="text-xs font-extrabold uppercase tracking-wider"
                style={{ color: active.accent }}
              >
                Principle {active.number}
              </span>
              <h3 className="font-heading text-xl font-extrabold text-[#14234A]">
                {active.title}
              </h3>
            </div>
          </div>

          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#202B40]">
            {active.description}
          </p>
          <div
            className="mt-4 rounded-xl px-4 py-3 text-xs sm:text-sm font-semibold"
            style={{ backgroundColor: active.softBg, color: '#14234A' }}
          >
            {active.highlight}
          </div>
        </div>
      </div>

      {/* Right: All 8 Learning Principles (Always readable without clicking!) */}
      <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {methods.map((method, index) => {
          const isSelected = method.id === active.id;
          return (
            <button
              key={method.id}
              type="button"
              onClick={() => onSelect(method.id)}
              aria-pressed={isSelected}
              data-aos="fade-up"
              data-aos-delay={(index % 4) * 70}
              className={`group flex flex-col justify-between rounded-2xl border p-4 sm:p-5 text-left transition-all duration-200 cursor-pointer ${
                isSelected
                  ? 'border-[#2349A8] bg-[#E8F2FF]/70 shadow-sm'
                  : 'border-[#DCE3ED] bg-white hover:border-[#3565D9]/50 hover:bg-[#FFF9EC]/50'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="inline-flex h-9 w-9 items-center justify-center rounded-xl"
                    style={{
                      backgroundColor: method.softBg,
                      color: method.accent,
                    }}
                  >
                    <IconResolver name={method.icon} className="h-4 w-4" />
                  </span>
                  <span
                    className="font-heading text-xs font-extrabold"
                    style={{ color: method.accent }}
                  >
                    {method.number}
                  </span>
                </div>

                <h4 className="mt-3 font-heading text-base font-extrabold text-[#14234A]">
                  {method.title}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-[#596579]">
                  {method.description}
                </p>
              </div>

              <span
                className="mt-3 inline-flex items-center text-xs font-bold"
                style={{ color: isSelected ? '#2349A8' : method.accent }}
              >
                {isSelected ? 'Currently Highlighted' : 'Inspect Principle'}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
