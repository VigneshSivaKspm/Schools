import React, { useState } from 'react';
import { BookOpen } from 'lucide-react';

export function ImageWithFallback({
  src,
  alt,
  className = '',
  imgClassName = 'h-full w-full object-cover',
  priority = false,
  fallbackTitle = 'LEO International School',
  fallbackCaption = 'Illustrative Educational Preview',
  width,
  height,
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt || fallbackTitle}
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#E8F2FF] via-[#FFF9EC] to-[#EAE7FA] p-6 text-center ${className}`}
      >
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#2349A8]/10 text-[#2349A8]">
          <BookOpen className="h-6 w-6" strokeWidth={1.85} aria-hidden="true" />
        </div>
        <p className="font-heading text-sm font-bold text-[#14234A]">{fallbackTitle}</p>
        <p className="mt-1 text-xs font-medium text-[#596579]">{fallbackCaption}</p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding={priority ? 'sync' : 'async'}
        onError={() => setHasError(true)}
        className={imgClassName}
      />
    </div>
  );
}
