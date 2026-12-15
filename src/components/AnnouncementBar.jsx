import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';
import { BRAND } from '../config/brand';

export function AnnouncementBar() {
  return (
    <div
      className="bg-[#2349A8] text-white border-b border-white/15"
      data-aos="fade-in"
      data-aos-duration="650"
    >
      <div className="leo-container py-2">
        {/* Mobile Only */}
        <div className="flex items-center justify-center gap-2 text-xs font-semibold tracking-wide sm:hidden">
          <span
            className="h-2 w-2 shrink-0 rounded-full bg-[#FFC94A]"
            aria-hidden="true"
          />
          <span>{BRAND.demoMobileBannerText}</span>
        </div>

        {/* Tablet & Desktop */}
        <div className="hidden sm:flex items-center justify-between gap-4 text-xs lg:text-[13px]">
          <div className="flex items-center gap-1.5 text-blue-100">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#FFC94A]" strokeWidth={2} aria-hidden="true" />
            <span>{BRAND.locationShort}</span>
          </div>

          <div className="hidden md:flex items-center gap-2 font-semibold text-white">
            <span
              className="h-2 w-2 rounded-full bg-[#FFC94A]"
              aria-hidden="true"
            />
            <span>{BRAND.demoBannerText}</span>
          </div>

          <div
            className="flex items-center gap-4 text-blue-100"
            aria-label="Demonstration contact placeholders"
          >
            <span className="inline-flex items-center gap-1.5" title="Placeholder telephone number">
              <Phone className="h-3.5 w-3.5 text-[#FFC94A]" strokeWidth={2} aria-hidden="true" />
              <span>{BRAND.phonePlaceholder}</span>
              <span className="sr-only">(Placeholder)</span>
            </span>
            <span className="inline-flex items-center gap-1.5" title="Placeholder general enquiry email">
              <Mail className="h-3.5 w-3.5 text-[#FFC94A]" strokeWidth={2} aria-hidden="true" />
              <span>{BRAND.generalEmail}</span>
              <span className="sr-only">(Placeholder)</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
