import React from 'react';
import { IconResolver } from './IconResolver';

export function SportsActivityTile({ sport, isSelected, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(sport.id)}
      aria-pressed={isSelected}
      className={`group flex flex-col justify-between rounded-2xl border p-4 text-left transition-all duration-200 cursor-pointer ${
        isSelected
          ? 'border-[#2349A8] bg-[#2349A8] text-white shadow-md'
          : 'border-[#DCE3ED] bg-white text-[#14234A] hover:border-[#2349A8]/50 hover:bg-[#E8F2FF]/60'
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <span
          className={`flex h-9 w-9 items-center justify-center rounded-xl ${
            isSelected
              ? 'bg-[#FFC94A] text-[#14234A]'
              : 'bg-[#EBF8F2] text-[#28775C]'
          }`}
        >
          <IconResolver name={sport.icon} className="h-4 w-4" />
        </span>
        <span
          className={`text-[11px] font-bold uppercase tracking-wider ${
            isSelected ? 'text-[#FFC94A]' : 'text-[#596579]'
          }`}
        >
          {sport.category}
        </span>
      </div>

      <div className="mt-3">
        <h3 className="font-heading text-base font-extrabold">{sport.name}</h3>
        <p
          className={`mt-1 text-xs leading-relaxed ${
            isSelected ? 'text-blue-100' : 'text-[#596579]'
          }`}
        >
          {sport.description}
        </p>
      </div>
    </button>
  );
}
