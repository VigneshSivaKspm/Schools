import React from 'react';
import { Info } from 'lucide-react';

export function DemoNotice({
  text,
  variant = 'neutral',
  className = '',
}) {
  const styles = {
    neutral: 'bg-[#FFF9EC] border-[#FFE08A] text-[#14234A]',
    sky: 'bg-[#E8F2FF] border-[#BDD4FA] text-[#14234A]',
    mint: 'bg-[#EBF8F2] border-[#A9DFC8] text-[#14234A]',
    dark: 'bg-white/10 border-white/20 text-slate-100',
  };

  return (
    <div
      role="note"
      className={`inline-flex items-start gap-2.5 rounded-xl border px-4 py-2.5 text-xs sm:text-[13px] leading-relaxed font-medium ${
        styles[variant] || styles.neutral
      } ${className}`}
    >
      <Info
        className={`mt-0.5 h-4 w-4 shrink-0 ${
          variant === 'dark' ? 'text-[#FFC94A]' : 'text-[#2349A8]'
        }`}
        strokeWidth={2}
        aria-hidden="true"
      />
      <span>{text}</span>
    </div>
  );
}
