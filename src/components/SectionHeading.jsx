import React from 'react';

export function SectionHeading({
  label,
  title,
  description,
  align = 'left',
  dark = false,
  annotation,
  labelColor,
  className = '',
  titleId,
}) {
  const isCenter = align === 'center';

  return (
    <div
      className={`${isCenter ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} ${className}`}
    >
      {label && (
        <div
          className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 type-section-label ${
            dark
              ? 'bg-white/10 text-[#FFC94A]'
              : 'bg-[#E8F2FF] text-[#2349A8]'
          }`}
          style={labelColor ? { color: labelColor } : undefined}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              dark ? 'bg-[#FFC94A]' : 'bg-[#2349A8]'
            }`}
            aria-hidden="true"
          />
          <span>{label}</span>
        </div>
      )}

      <h2
        id={titleId}
        className={`mt-4 font-heading font-extrabold type-section-title ${
          dark ? 'text-white' : 'text-[#14234A]'
        }`}
      >
        {title}
      </h2>

      {annotation && (
        <p
          aria-hidden="true"
          className={`mt-2 font-accent text-xl md:text-2xl ${
            dark ? 'text-[#FFC94A]' : 'text-[#28775C]'
          }`}
        >
          {annotation}
        </p>
      )}

      {description && (
        <p
          className={`mt-4 type-body ${
            dark ? 'text-slate-200' : 'text-[#596579]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
