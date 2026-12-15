import React, { useEffect, useRef, useState } from 'react';
import { X, ChevronDown, MapPin, Phone, Mail } from 'lucide-react';
import { BRAND } from '../config/brand';
import { BrandLogo } from './BrandLogo';
import { PrimaryButton } from './PrimaryButton';
import { ImageWithFallback } from './ImageWithFallback';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';

export function MobileMenu({ isOpen, onClose, onNavigate }) {
  const [academicsOpen, setAcademicsOpen] = useState(true);
  const [campusOpen, setCampusOpen] = useState(false);
  const closeButtonRef = useRef(null);
  const drawerRef = useRef(null);

  useBodyScrollLock(isOpen);

  useEffect(() => {
    if (!isOpen) return undefined;

    const previouslyFocused = document.activeElement;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }

      if (event.key === 'Tab' && drawerRef.current) {
        const focusable = drawerRef.current.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      if (previouslyFocused && typeof previouslyFocused.focus === 'function') {
        previouslyFocused.focus();
      }
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile school navigation"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#14234A]/50 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Slide-in Drawer */}
      <div
        ref={drawerRef}
        className="fixed inset-y-0 right-0 flex w-full max-w-sm flex-col bg-white shadow-2xl overflow-y-auto"
      >
        <div className="flex items-center justify-between border-b border-[#DCE3ED] px-5 py-4">
          <BrandLogo variant="mobile" />
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#DCE3ED] text-[#14234A] hover:bg-[#E8F2FF] cursor-pointer"
          >
            <X className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Mobile menu links" className="flex-1 px-5 py-5 space-y-2">
          {BRAND.navigation.map((item) => {
            if (!item.dropdown) {
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    onNavigate(e, item);
                    onClose();
                  }}
                  className="flex min-h-[44px] items-center rounded-xl px-3 py-2.5 font-heading text-base font-bold text-[#14234A] hover:bg-[#E8F2FF] hover:text-[#2349A8]"
                >
                  {item.label}
                </a>
              );
            }

            const isExpanded = item.id === 'academics' ? academicsOpen : campusOpen;
            const toggle = () => {
              if (item.id === 'academics') setAcademicsOpen((v) => !v);
              else setCampusOpen((v) => !v);
            };

            return (
              <div key={item.id} className="rounded-xl border border-[#DCE3ED] bg-[#FFF9EC]/50">
                <button
                  type="button"
                  onClick={toggle}
                  aria-expanded={isExpanded}
                  className="flex min-h-[44px] w-full items-center justify-between px-3.5 py-2.5 font-heading text-base font-bold text-[#14234A] cursor-pointer"
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      isExpanded ? 'rotate-180 text-[#2349A8]' : ''
                    }`}
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </button>
                {isExpanded && (
                  <div className="border-t border-[#DCE3ED] px-2 py-2 space-y-1">
                    {item.dropdown.map((sub) => (
                      <a
                        key={sub.id}
                        href={sub.href}
                        onClick={(e) => {
                          onNavigate(e, sub);
                          onClose();
                        }}
                        className="flex min-h-[44px] flex-col justify-center rounded-lg px-3 py-2 hover:bg-[#E8F2FF]"
                      >
                        <span className="text-sm font-bold text-[#14234A]">
                          {sub.label}
                        </span>
                        {sub.subtitle && (
                          <span className="text-xs text-[#596579]">{sub.subtitle}</span>
                        )}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          {/* Campus Photography Inset */}
          <div className="pt-3">
            <div className="overflow-hidden rounded-2xl border border-[#DCE3ED] bg-[#E8F2FF]">
              <ImageWithFallback
                src="/assets/images/campus/campus-exterior.jpg"
                alt="Illustrative campus view of LEO International School"
                className="h-32 w-full"
              />
              <div className="px-3.5 py-2.5">
                <p className="font-heading text-xs font-bold uppercase tracking-wider text-[#2349A8]">
                  {BRAND.mottoLabel}
                </p>
                <p className="mt-0.5 text-xs text-[#596579]">{BRAND.demoNoticeShort}</p>
              </div>
            </div>
          </div>

          {/* Admission CTA */}
          <div className="pt-3">
            <PrimaryButton
              href="#admissions"
              onClick={(e) => {
                onNavigate(e, { href: '#admissions' });
                onClose();
              }}
              className="w-full"
            >
              Explore Admissions
            </PrimaryButton>
          </div>
        </nav>

        {/* Contact Placeholders */}
        <div className="border-t border-[#DCE3ED] bg-[#FFF9EC] px-5 py-4 text-xs text-[#596579] space-y-2">
          <p className="font-bold text-[#14234A]">Sample Contact Placeholders</p>
          <p className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-[#2349A8]" strokeWidth={2} aria-hidden="true" />
            <span>{BRAND.locationFull}</span>
          </p>
          <p className="flex items-center gap-2">
            <Phone className="h-3.5 w-3.5 text-[#2349A8]" strokeWidth={2} aria-hidden="true" />
            <span>{BRAND.phonePlaceholder} (Placeholder)</span>
          </p>
          <p className="flex items-center gap-2">
            <Mail className="h-3.5 w-3.5 text-[#2349A8]" strokeWidth={2} aria-hidden="true" />
            <span>{BRAND.generalEmail} (Placeholder)</span>
          </p>
        </div>
      </div>
    </div>
  );
}
