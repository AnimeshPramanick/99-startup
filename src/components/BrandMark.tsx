import React from 'react';

interface BrandMarkProps {
  className?: string;
}

export const BrandMark: React.FC<BrandMarkProps> = ({ className = 'h-9 w-9' }) => (
  <span
    aria-hidden="true"
    className={`inline-flex shrink-0 items-center justify-center rounded-2xl bg-[#E2EBDD] font-display text-sm font-semibold tracking-tight text-[#30241E] ring-1 ring-[#65805B]/20 ${className}`}
  >
    99
  </span>
);

/** Small delicate four-point blossom dot for subtle warmth */
export const TinyBlossom: React.FC<{ className?: string }> = ({ className = 'h-3 w-3' }) => (
  <svg viewBox="0 0 16 16" fill="currentColor" className={className} aria-hidden="true">
    <path d="M8 0.5C8.55 4.8 11.2 7.45 15.5 8C11.2 8.55 8.55 11.2 8 15.5C7.45 11.2 4.8 8.55 0.5 8C4.8 7.45 7.45 4.8 8 0.5Z" />
  </svg>
);

export const InstagramIcon: React.FC<{ className?: string }> = ({ className = 'h-4 w-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);
