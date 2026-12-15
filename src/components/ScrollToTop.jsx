import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 680);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll back to top"
      className="fixed bottom-5 right-5 z-30 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#2349A8] text-white shadow-lg ring-2 ring-white/80 transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#1b3a8a] cursor-pointer"
    >
      <ArrowUp className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
    </button>
  );
}
