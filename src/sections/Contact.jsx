import React from 'react';
import { MapPin, Phone, Mail, Clock, ArrowRight } from 'lucide-react';
import { BRAND } from '../config/brand';
import { SectionHeading } from '../components/SectionHeading';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { DemoNotice } from '../components/DemoNotice';

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="leo-section bg-[#FFF9EC]/65"
    >
      <div className="leo-container space-y-10">
        <SectionHeading
          label="21 / CONNECT WITH LEO"
          title="Let's Talk About Learning."
          description="All campus address notes, telephone numbers, email addresses and office hours below are illustrative placeholders for demonstration purposes."
          titleId="contact-heading"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Side: School Contact Placeholders & Hours */}
          <div className="lg:col-span-6 space-y-5" data-aos="fade-right">
            <div className="rounded-[24px] border border-[#DCE3ED] bg-white p-6 sm:p-7 soft-paper-shadow space-y-5">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#2349A8]">
                  Sample School Campus
                </p>
                <h3 className="mt-1 font-heading text-xl font-extrabold text-[#14234A]">
                  {BRAND.schoolName}
                </h3>
                <div className="mt-2 flex items-start gap-2.5 text-sm text-[#596579]">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#2349A8]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#14234A]">{BRAND.locationFull}</p>
                    <p className="text-xs text-[#596579]">{BRAND.addressNote}</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-[#DCE3ED] pt-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#596579]">
                    Telephone (Placeholder)
                  </p>
                  <p className="mt-1.5 flex items-center gap-2 text-sm font-bold text-[#14234A]">
                    <Phone className="h-4 w-4 text-[#2349A8]" aria-hidden="true" />
                    <span>{BRAND.phonePlaceholder}</span>
                  </p>
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#596579]">
                    General Enquiry Email (Placeholder)
                  </p>
                  <p className="mt-1.5 flex items-center gap-2 text-sm font-bold text-[#14234A] break-all">
                    <Mail className="h-4 w-4 shrink-0 text-[#2349A8]" aria-hidden="true" />
                    <span>{BRAND.generalEmail}</span>
                  </p>
                </div>

                <div className="sm:col-span-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#596579]">
                    Admission Enquiry Email (Placeholder)
                  </p>
                  <p className="mt-1.5 flex items-center gap-2 text-sm font-bold text-[#14234A]">
                    <Mail className="h-4 w-4 shrink-0 text-[#2349A8]" aria-hidden="true" />
                    <span>{BRAND.admissionsEmail}</span>
                  </p>
                </div>
              </div>

              {/* Sample Office Hours */}
              <div className="border-t border-[#DCE3ED] pt-5">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#2349A8]">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                  <span>Sample School Office Hours</span>
                </div>
                <dl className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {BRAND.officeHours.map((slot) => (
                    <div
                      key={slot.days}
                      className="rounded-xl border border-[#DCE3ED] bg-[#E8F2FF]/50 p-3"
                    >
                      <dt className="text-xs font-bold text-[#14234A]">{slot.days}</dt>
                      <dd className="mt-0.5 text-xs font-semibold text-[#596579]">
                        {slot.hours}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Admission Links & Social Placeholders */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#DCE3ED] pt-5">
                <a
                  href="#admissions"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#2349A8] hover:underline"
                >
                  <span>Review Admission Information</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <div className="flex flex-wrap gap-2">
                  {BRAND.socialPlaceholders.map((soc) => (
                    <span
                      key={soc.name}
                      className="rounded-lg border border-[#DCE3ED] bg-[#FFF9EC] px-2.5 py-1 text-xs font-semibold text-[#596579]"
                      title="Social media demonstration placeholder"
                    >
                      {soc.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <DemoNotice
              text="All contact details, email addresses, social media labels and operating hours are illustrative demonstration placeholders."
              variant="neutral"
              className="w-full"
            />
          </div>

          {/* Right Side: Campus Photo + Static Conceptual Location Illustration */}
          <div className="lg:col-span-6 space-y-4" data-aos="fade-left">
            <div className="overflow-hidden rounded-[24px] border-4 border-white bg-white elevated-card-shadow aspect-[14/10]">
              <ImageWithFallback
                src="/assets/images/campus/campus-exterior.jpg"
                alt="Illustrative photograph of the LEO International School sample campus environment"
                className="h-full w-full"
                fallbackTitle="LEO International School Sample Campus"
              />
            </div>

            <div className="rounded-2xl border border-[#DCE3ED] bg-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="font-heading text-sm font-extrabold text-[#14234A]">
                  Conceptual Campus Location Preview
                </p>
                <p className="mt-0.5 text-xs text-[#596579]">
                  Coimbatore, Tamil Nadu — static illustration (no live map or coordinates).
                </p>
              </div>

              <svg
                viewBox="0 0 180 64"
                fill="none"
                className="w-40 h-14 shrink-0"
                role="img"
                aria-label="Static conceptual campus pin illustration"
              >
                <rect width="180" height="64" rx="12" fill="#E8F2FF" />
                <path d="M16 48C48 24 88 44 164 20" stroke="#3565D9" strokeWidth="2.5" strokeDasharray="4 4" />
                <circle cx="96" cy="30" r="10" fill="#FFC94A" stroke="#14234A" strokeWidth="2" />
                <circle cx="96" cy="30" r="3.5" fill="#14234A" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
