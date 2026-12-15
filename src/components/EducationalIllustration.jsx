import React from 'react';

export function SparkDoodle({ className = 'h-7 w-7 text-[#FFC94A]' }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M18 3L20.8 13.6L31 16.5L20.8 19.4L18 30L15.2 19.4L5 16.5L15.2 13.6L18 3Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
        fill="currentColor"
        fillOpacity="0.22"
      />
    </svg>
  );
}

export function PencilUnderline({ className = 'w-full h-4 text-[#FFC94A]' }) {
  return (
    <svg
      viewBox="0 0 260 18"
      fill="none"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M4 12.5C58 5.2 182 3.8 256 10.5"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M16 15.5C78 10.5 170 9.5 244 13.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.55"
      />
    </svg>
  );
}

export function NotebookDoodlePanel({ className = '' }) {
  return (
    <svg
      viewBox="0 0 180 120"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="16"
        y="12"
        width="148"
        height="96"
        rx="14"
        fill="#FFFFFF"
        stroke="#DCE3ED"
        strokeWidth="2"
      />
      <path d="M40 12V108" stroke="#E87967" strokeWidth="1.5" strokeDasharray="3 3" />
      <path d="M52 36H144" stroke="#2349A8" strokeWidth="2" strokeOpacity="0.25" strokeLinecap="round" />
      <path d="M52 54H132" stroke="#2349A8" strokeWidth="2" strokeOpacity="0.25" strokeLinecap="round" />
      <path d="M52 72H140" stroke="#2349A8" strokeWidth="2" strokeOpacity="0.25" strokeLinecap="round" />
      <path d="M52 90H116" stroke="#2349A8" strokeWidth="2" strokeOpacity="0.25" strokeLinecap="round" />
      <circle cx="136" cy="24" r="7" fill="#FFC94A" fillOpacity="0.8" />
    </svg>
  );
}

export function FooterBooksIllustration({ className = 'w-56 h-32' }) {
  return (
    <svg
      viewBox="0 0 240 120"
      fill="none"
      className={className}
      role="img"
      aria-label="Illustrative educational books, compass and spark symbols"
    >
      {/* Stack of books */}
      <rect x="28" y="76" width="112" height="20" rx="5" fill="#3565D9" />
      <rect x="34" y="81" width="98" height="10" rx="2" fill="#E8F2FF" fillOpacity="0.35" />
      <rect x="42" y="54" width="96" height="20" rx="5" fill="#FFC94A" />
      <rect x="50" y="59" width="76" height="10" rx="2" fill="#14234A" fillOpacity="0.2" />
      <rect x="36" y="34" width="84" height="18" rx="5" fill="#A9DFC8" />
      {/* Open book / spark */}
      <path
        d="M160 88V44C160 44 176 36 192 44V88C176 80 160 88 160 88Z"
        fill="#E87967"
      />
      <path
        d="M192 88V44C192 44 208 36 224 44V88C208 80 192 88 192 88Z"
        fill="#FFF9EC"
      />
      <path
        d="M192 12L194.5 21.5L204 24L194.5 26.5L192 36L189.5 26.5L180 24L189.5 21.5L192 12Z"
        fill="#FFC94A"
      />
      <circle cx="145" cy="28" r="4" fill="#A9DFC8" />
      <circle cx="222" cy="24" r="3" fill="#E87967" />
    </svg>
  );
}
