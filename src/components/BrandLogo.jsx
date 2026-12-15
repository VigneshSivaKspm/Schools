import React, { useState } from 'react';
import { BRAND } from '../config/brand';

export function BrandLogo({
  variant = 'header',
  showMotto = false,
  darkSurface = false,
  className = '',
}) {
  const [imgSrc, setImgSrc] = useState(BRAND.localLogoPath);

  const handleImgError = () => {
    if (imgSrc !== BRAND.officialLogoUrl) {
      setImgSrc(BRAND.officialLogoUrl);
    }
  };

  // Responsive height matching specification:
  // Desktop: 48-54px, Tablet: 40-46px, Mobile: 34-40px
  const sizeClasses =
    variant === 'mobile'
      ? 'h-9 w-auto' // 36px
      : variant === 'footer'
      ? 'h-12 w-auto md:h-[52px]'
      : 'h-9 sm:h-11 lg:h-[50px] w-auto';

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <div
        className={`inline-flex shrink-0 items-center justify-center rounded-xl transition-shadow ${
          darkSurface
            ? 'bg-white/95 px-2 py-1.5 shadow-sm'
            : 'bg-white px-1 py-0.5'
        }`}
      >
        <img
          src={imgSrc}
          alt={`${BRAND.schoolName} official logo`}
          onError={handleImgError}
          className={`${sizeClasses} object-contain select-none`}
          decoding="async"
        />
      </div>

      <div className="flex flex-col leading-tight">
        <span
          className={`font-heading font-extrabold tracking-tight ${
            variant === 'mobile'
              ? 'text-base'
              : variant === 'footer'
              ? 'text-xl md:text-2xl'
              : 'text-base sm:text-lg lg:text-[1.2rem]'
          } ${darkSurface ? 'text-white' : 'text-[#14234A]'}`}
        >
          {BRAND.schoolName}
        </span>
        {showMotto && (
          <span
            className={`mt-0.5 text-[10px] font-bold tracking-[0.18em] uppercase ${
              darkSurface ? 'text-[#FFC94A]' : 'text-[#2349A8]'
            }`}
          >
            {BRAND.mottoLabel}
          </span>
        )}
      </div>
    </div>
  );
}
