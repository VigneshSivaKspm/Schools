import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

export function PrimaryButton({
  children,
  href,
  onClick,
  variant = 'primary',
  type = 'button',
  className = '',
  ariaLabel,
}) {
  const baseStyles =
    'group inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-[12px] px-6 py-3 font-body text-[15px] font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 cursor-pointer';

  const variantStyles = {
    primary:
      'bg-[#2349A8] text-white hover:bg-[#1b3a8a] shadow-sm hover:shadow-md focus-visible:outline-[#3565D9]',
    secondary:
      'bg-white/95 text-[#2349A8] border-2 border-[#2349A8] hover:bg-[#E8F2FF] focus-visible:outline-[#2349A8]',
    secondaryLight:
      'bg-transparent text-white border-2 border-white/75 hover:bg-white/10 focus-visible:outline-[#FFC94A]',
    highlight:
      'bg-[#FFC94A] text-[#14234A] hover:bg-[#f5bc33] shadow-sm hover:shadow-md focus-visible:outline-[#14234A] font-bold',
  };

  const Icon =
    variant === 'secondary' || variant === 'secondaryLight' ? ArrowUpRight : ArrowRight;

  const iconClasses =
    variant === 'secondary' || variant === 'secondaryLight'
      ? 'h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
      : 'h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1';

  const combined = `${baseStyles} ${variantStyles[variant] || variantStyles.primary} ${className}`;

  if (href) {
    return (
      <a href={href} onClick={onClick} className={combined} aria-label={ariaLabel}>
        <span>{children}</span>
        <Icon className={iconClasses} strokeWidth={2} aria-hidden="true" />
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={combined} aria-label={ariaLabel}>
      <span>{children}</span>
      <Icon className={iconClasses} strokeWidth={2} aria-hidden="true" />
    </button>
  );
}
