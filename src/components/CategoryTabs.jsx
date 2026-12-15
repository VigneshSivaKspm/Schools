import React from 'react';

export function CategoryTabs({
  categories,
  activeCategory,
  onSelect,
  ariaLabel = 'Filter categories',
  variant = 'light',
}) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="flex flex-wrap items-center gap-2"
    >
      {categories.map((cat) => {
        const isSelected = activeCategory === cat;
        return (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={isSelected}
            onClick={() => onSelect(cat)}
            className={`min-h-[44px] rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 cursor-pointer ${
              isSelected
                ? variant === 'dark'
                  ? 'bg-[#FFC94A] text-[#14234A] shadow-sm'
                  : 'bg-[#2349A8] text-white shadow-sm'
                : variant === 'dark'
                ? 'bg-white/10 text-slate-200 hover:bg-white/20'
                : 'border border-[#DCE3ED] bg-white text-[#202B40] hover:border-[#2349A8] hover:text-[#2349A8]'
            }`}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
}
