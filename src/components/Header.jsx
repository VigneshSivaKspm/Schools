import React, { useEffect, useState } from 'react';
import { Menu } from 'lucide-react';
import { BRAND } from '../config/brand';
import { BrandLogo } from './BrandLogo';
import { NavigationDropdown } from './NavigationDropdown';
import { MobileMenu } from './MobileMenu';
import { PrimaryButton } from './PrimaryButton';

export function Header({ activeSection, onSelectDivision }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavigate = (event, item) => {
    if (item.divisionId && onSelectDivision) {
      onSelectDivision(item.divisionId);
    }
    if (item.href?.startsWith('#')) {
      event.preventDefault();
      const targetId = item.href.slice(1);
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 bg-white/95 backdrop-blur-md transition-shadow duration-200 ${
          isScrolled
            ? 'shadow-[0_6px_24px_-8px_rgba(20,35,74,0.14)] border-b border-[#DCE3ED]'
            : 'border-b border-[#DCE3ED]/70'
        }`}
        data-aos="fade-down"
        data-aos-duration="650"
      >
        <div className="leo-container">
          <div className="flex h-[72px] lg:h-[82px] items-center justify-between gap-4">
            {/* Left: Official Logo + LEO International School */}
            <a
              href="#hero"
              onClick={(e) => handleNavigate(e, { href: '#hero' })}
              aria-label={`${BRAND.schoolName} — Back to top`}
              className="rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <BrandLogo variant="header" showMotto />
            </a>

            {/* Centre: Desktop Navigation */}
            <nav
              aria-label="Primary school navigation"
              className="hidden lg:flex items-center gap-6 xl:gap-8"
            >
              {BRAND.navigation.map((item) => {
                if (item.dropdown) {
                  const isDropdownActive =
                    item.id === 'academics'
                      ? activeSection === 'academics'
                      : ['facilities', 'sports', 'wellbeing', 'events', 'gallery'].includes(
                          activeSection
                        );

                  return (
                    <NavigationDropdown
                      key={item.id}
                      item={item}
                      isOpen={openDropdown === item.id}
                      isActive={isDropdownActive}
                      onToggle={() =>
                        setOpenDropdown((prev) => (prev === item.id ? null : item.id))
                      }
                      onClose={() => setOpenDropdown(null)}
                      onSelectLink={handleNavigate}
                    />
                  );
                }

                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    data-active={isActive}
                    onClick={(e) => handleNavigate(e, item)}
                    className={`nav-link-underline py-2 text-[14px] lg:text-[15px] font-semibold transition-colors ${
                      isActive
                        ? 'text-[#2349A8]'
                        : 'text-[#202B40] hover:text-[#2349A8]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

            {/* Right: CTA & Mobile Toggle */}
            <div className="flex items-center gap-3">
              <div className="hidden lg:block">
                <PrimaryButton
                  href="#admissions"
                  onClick={(e) => handleNavigate(e, { href: '#admissions' })}
                  className="px-5 py-2.5 min-h-[46px] text-sm"
                >
                  Explore Admissions
                </PrimaryButton>
              </div>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={mobileMenuOpen}
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#DCE3ED] text-[#14234A] hover:bg-[#E8F2FF] lg:hidden cursor-pointer"
              >
                <Menu className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        onNavigate={handleNavigate}
      />
    </>
  );
}
