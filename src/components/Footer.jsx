import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { BRAND } from '../config/brand';
import { BrandLogo } from './BrandLogo';
import { FooterBooksIllustration } from './EducationalIllustration';
import { DeveloperCredit } from './DeveloperCredit';

export function Footer({ onOpenLegalDialog, onSelectDivision }) {
  const currentYear = new Date().getFullYear();

  const handleAnchor = (e, href, divisionId) => {
    if (divisionId && onSelectDivision) {
      onSelectDivision(divisionId);
    }
    if (href?.startsWith('#')) {
      e.preventDefault();
      document.getElementById(href.slice(1))?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer
      className="bg-[#14234A] text-white"
      data-aos="fade-in"
      data-aos-duration="700"
    >
      <div className="leo-container pt-16 pb-10">
        {/* Top Footer Educational Statement */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 border-b border-white/15 pb-12">
          <div>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Learn Today.
              <br />
              <span className="text-[#FFC94A]">Lead Tomorrow.</span>
            </h2>
            <p className="mt-3 text-base sm:text-lg font-semibold text-blue-100">
              {BRAND.tagline}
            </p>
          </div>

          <div className="shrink-0">
            <FooterBooksIllustration className="w-48 sm:w-56 h-auto" />
          </div>
        </div>

        {/* Main Footer Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 py-12 border-b border-white/15">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo variant="footer" darkSurface showMotto />
            <p className="text-sm leading-relaxed text-slate-300 max-w-sm">
              A progressive school website demonstration celebrating academic learning,
              creativity, confidence, character and meaningful educational experiences.
            </p>
            <div className="pt-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[#FFC94A]">
                Social Media (Demo Placeholders)
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {BRAND.socialPlaceholders.map((social) => (
                  <span
                    key={social.name}
                    title={`${social.name} — demonstration placeholder`}
                    className="inline-flex items-center rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-200"
                  >
                    {social.name}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-sm font-extrabold uppercase tracking-wider text-[#FFC94A]">
              Quick Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-200">
              <li>
                <a href="#hero" onClick={(e) => handleAnchor(e, '#hero')} className="hover:text-[#FFC94A]">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" onClick={(e) => handleAnchor(e, '#about')} className="hover:text-[#FFC94A]">
                  About Our School
                </a>
              </li>
              <li>
                <a href="#academics" onClick={(e) => handleAnchor(e, '#academics')} className="hover:text-[#FFC94A]">
                  Academic Programmes
                </a>
              </li>
              <li>
                <a href="#facilities" onClick={(e) => handleAnchor(e, '#facilities')} className="hover:text-[#FFC94A]">
                  Campus Facilities
                </a>
              </li>
              <li>
                <a href="#clubs" onClick={(e) => handleAnchor(e, '#clubs')} className="hover:text-[#FFC94A]">
                  Student Activities
                </a>
              </li>
              <li>
                <a href="#admissions" onClick={(e) => handleAnchor(e, '#admissions')} className="hover:text-[#FFC94A]">
                  Admissions
                </a>
              </li>
              <li>
                <a href="#contact" onClick={(e) => handleAnchor(e, '#contact')} className="hover:text-[#FFC94A]">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Academic Programmes */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-sm font-extrabold uppercase tracking-wider text-[#FFC94A]">
              Academic Programmes
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-200">
              {[
                { label: 'Kindergarten', id: 'kindergarten' },
                { label: 'Primary School', id: 'primary' },
                { label: 'Middle School', id: 'middle' },
                { label: 'Secondary School', id: 'secondary' },
                { label: 'Senior Secondary School', id: 'senior-secondary' },
              ].map((div) => (
                <li key={div.id}>
                  <a
                    href="#academics"
                    onClick={(e) => handleAnchor(e, '#academics', div.id)}
                    className="hover:text-[#FFC94A]"
                  >
                    {div.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Campus Life */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-sm font-extrabold uppercase tracking-wider text-[#FFC94A]">
              Campus Life
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-200">
              <li>
                <a href="#discovery-lab" onClick={(e) => handleAnchor(e, '#discovery-lab')} className="hover:text-[#FFC94A]">
                  Science &amp; Technology
                </a>
              </li>
              <li>
                <a href="#sports" onClick={(e) => handleAnchor(e, '#sports')} className="hover:text-[#FFC94A]">
                  Sports
                </a>
              </li>
              <li>
                <a href="#creative-arts" onClick={(e) => handleAnchor(e, '#creative-arts')} className="hover:text-[#FFC94A]">
                  Arts &amp; Music
                </a>
              </li>
              <li>
                <a href="#clubs" onClick={(e) => handleAnchor(e, '#clubs')} className="hover:text-[#FFC94A]">
                  Student Clubs
                </a>
              </li>
              <li>
                <a href="#wellbeing" onClick={(e) => handleAnchor(e, '#wellbeing')} className="hover:text-[#FFC94A]">
                  Student Wellbeing
                </a>
              </li>
              <li>
                <a href="#transportation" onClick={(e) => handleAnchor(e, '#transportation')} className="hover:text-[#FFC94A]">
                  School Transportation
                </a>
              </li>
              <li>
                <a href="#gallery" onClick={(e) => handleAnchor(e, '#gallery')} className="hover:text-[#FFC94A]">
                  Campus Gallery
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-sm font-extrabold uppercase tracking-wider text-[#FFC94A]">
              Contact (Placeholders)
            </h3>
            <ul className="mt-4 space-y-3 text-xs sm:text-sm text-slate-200">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FFC94A]" aria-hidden="true" />
                <span>{BRAND.locationFull}</span>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#FFC94A]" aria-hidden="true" />
                <span>{BRAND.phonePlaceholder}</span>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#FFC94A]" aria-hidden="true" />
                <span className="break-all">{BRAND.generalEmail}</span>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#FFC94A]" aria-hidden="true" />
                <span className="break-all">{BRAND.admissionsEmail}</span>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#FFC94A]" aria-hidden="true" />
                <span>Monday – Friday: 8:30 AM – 4:30 PM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Mandatory Demonstration Notice (Visible, Readable) */}
        <div className="mt-8 rounded-2xl border border-white/15 bg-white/5 p-4 sm:p-5 text-xs sm:text-sm leading-relaxed text-slate-200">
          <strong className="text-[#FFC94A]">Mandatory Demonstration Notice:</strong>{' '}
          {BRAND.mandatoryFooterNotice}
        </div>

        {/* Legal Row */}
        <div className="mt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-xs sm:text-sm text-slate-300">
          <p>
            © {currentYear} {BRAND.schoolName}. All Rights Reserved.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onOpenLegalDialog('privacy')}
              className="underline-offset-4 hover:text-[#FFC94A] hover:underline cursor-pointer"
            >
              Privacy Policy — Demo
            </button>
            <button
              type="button"
              onClick={() => onOpenLegalDialog('terms')}
              className="underline-offset-4 hover:text-[#FFC94A] hover:underline cursor-pointer"
            >
              Terms &amp; Conditions — Demo
            </button>
            <button
              type="button"
              onClick={() => onOpenLegalDialog('child-privacy')}
              className="underline-offset-4 hover:text-[#FFC94A] hover:underline cursor-pointer"
            >
              Child Privacy Information — Demo
            </button>
            <span className="rounded-full bg-white/10 px-3 py-1 font-semibold text-[#FFC94A]">
              Demonstration Website
            </span>
          </div>
        </div>
      </div>

      {/* Absolute Bottom: Mandatory Legendary One Developer Attribution */}
      <DeveloperCredit />
    </footer>
  );
}
