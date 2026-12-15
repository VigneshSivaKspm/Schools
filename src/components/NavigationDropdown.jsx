import React, { useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';

export function NavigationDropdown({
  item,
  isOpen,
  onToggle,
  onClose,
  onSelectLink,
  isActive,
}) {
  const containerRef = useRef(null);
  const menuId = `nav-dropdown-${item.id}`;

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        onClose();
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={menuId}
        data-active={isActive}
        className={`nav-link-underline inline-flex items-center gap-1 py-2 text-[14px] lg:text-[15px] font-semibold transition-colors cursor-pointer ${
          isActive || isOpen
            ? 'text-[#2349A8]'
            : 'text-[#202B40] hover:text-[#2349A8]'
        }`}
      >
        <span>{item.label}</span>
        <ChevronDown
          className={`h-4 w-4 transition-transform duration-200 ${
            isOpen ? 'rotate-180 text-[#2349A8]' : ''
          }`}
          strokeWidth={2}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <div
          id={menuId}
          role="menu"
          aria-label={`${item.label} submenu`}
          className="absolute left-0 top-full z-50 mt-2 w-72 rounded-2xl border border-[#DCE3ED] bg-white p-2 elevated-card-shadow animate-subtle-fade"
        >
          {item.dropdown.map((sub) => (
            <a
              key={sub.id}
              role="menuitem"
              href={sub.href}
              onClick={(e) => {
                onSelectLink(e, sub);
                onClose();
              }}
              className="flex flex-col rounded-xl px-3.5 py-2.5 transition-colors hover:bg-[#E8F2FF] focus-visible:bg-[#E8F2FF]"
            >
              <span className="font-heading text-sm font-bold text-[#14234A]">
                {sub.label}
              </span>
              {sub.subtitle && (
                <span className="text-xs font-medium text-[#596579]">
                  {sub.subtitle}
                </span>
              )}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
