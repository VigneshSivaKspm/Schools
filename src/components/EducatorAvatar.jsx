import React from 'react';

const EDUCATOR_DESIGNS = {
  'principal-ananya-raman': {
    bgFrom: '#E8F2FF',
    bgTo: '#FFF9EC',
    skin: '#B87A56',
    hair: '#1F2433',
    outfit: '#2349A8',
    outfitAccent: '#FFC94A',
    glasses: true,
    isFemale: true,
    sareeDrape: true,
    badge: 'Leadership',
  },
  'meera-krishnan': {
    bgFrom: '#FFF1EE',
    bgTo: '#FFF9EC',
    skin: '#C48863',
    hair: '#22202B',
    outfit: '#E87967',
    outfitAccent: '#FFFFFF',
    glasses: false,
    isFemale: true,
    sareeDrape: false,
    badge: 'Early Years',
  },
  'karthik-narayanan': {
    bgFrom: '#FFF9EC',
    bgTo: '#E8F2FF',
    skin: '#AD6F4B',
    hair: '#1D2230',
    outfit: '#14234A',
    outfitAccent: '#FFC94A',
    glasses: true,
    isFemale: false,
    sareeDrape: false,
    badge: 'Primary',
  },
  'priya-selvam': {
    bgFrom: '#EBF8F2',
    bgTo: '#E8F2FF',
    skin: '#BD7E59',
    hair: '#1F2433',
    outfit: '#28775C',
    outfitAccent: '#A9DFC8',
    glasses: true,
    isFemale: true,
    sareeDrape: true,
    badge: 'Science',
  },
  'arjun-prakash': {
    bgFrom: '#E8F2FF',
    bgTo: '#EAE7FA',
    skin: '#B27450',
    hair: '#1A1F2B',
    outfit: '#2349A8',
    outfitAccent: '#FFFFFF',
    glasses: true,
    isFemale: false,
    sareeDrape: false,
    badge: 'Mathematics',
  },
  'nithya-rajan': {
    bgFrom: '#E8F2FF',
    bgTo: '#FFF1EE',
    skin: '#C68B66',
    hair: '#24202C',
    outfit: '#3565D9',
    outfitAccent: '#FFC94A',
    glasses: false,
    isFemale: true,
    sareeDrape: true,
    badge: 'Languages',
  },
  'santhosh-kumar': {
    bgFrom: '#EEF2FA',
    bgTo: '#E8F2FF',
    skin: '#AC6D4A',
    hair: '#1D2230',
    outfit: '#14234A',
    outfitAccent: '#22C8F4',
    glasses: false,
    isFemale: false,
    sareeDrape: false,
    badge: 'Technology',
  },
  'deepika-suresh': {
    bgFrom: '#EAE7FA',
    bgTo: '#FFF1EE',
    skin: '#BF815B',
    hair: '#1E1D28',
    outfit: '#AC493B',
    outfitAccent: '#FFC94A',
    glasses: false,
    isFemale: true,
    sareeDrape: false,
    badge: 'Creative Arts',
  },
  'vikram-anand': {
    bgFrom: '#EBF8F2',
    bgTo: '#FFF9EC',
    skin: '#A96B48',
    hair: '#1B202E',
    outfit: '#28775C',
    outfitAccent: '#FFC94A',
    glasses: false,
    isFemale: false,
    sareeDrape: false,
    badge: 'Physical Ed.',
  },
};

export function EducatorAvatar({ id, name, role, className = '' }) {
  const cfg = EDUCATOR_DESIGNS[id] || EDUCATOR_DESIGNS['principal-ananya-raman'];
  const gradId = `avatar-bg-${id}`;

  return (
    <svg
      viewBox="0 0 280 280"
      fill="none"
      className={className}
      role="img"
      aria-label={`Illustrative fictional educator portrait for ${name}, ${role}`}
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="280" y2="280" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={cfg.bgFrom} />
          <stop offset="100%" stopColor={cfg.bgTo} />
        </linearGradient>
      </defs>

      <rect width="280" height="280" fill={`url(#${gradId})`} />

      {/* Subtle geometric academic backdrop */}
      <circle cx="232" cy="48" r="36" fill={cfg.outfitAccent} fillOpacity="0.28" />
      <circle cx="48" cy="220" r="44" fill={cfg.outfit} fillOpacity="0.1" />

      {/* Hair back for female educators */}
      {cfg.isFemale && (
        <ellipse cx="140" cy="122" rx="54" ry="62" fill={cfg.hair} />
      )}

      {/* Shoulders & Academic Attire */}
      <path
        d="M52 280C56 218 92 192 140 192C188 192 224 218 228 280H52Z"
        fill={cfg.outfit}
      />
      {cfg.sareeDrape && (
        <path
          d="M84 280L178 198C194 203 207 214 215 228L128 280H84Z"
          fill={cfg.outfitAccent}
          fillOpacity="0.88"
        />
      )}
      {!cfg.isFemale && (
        <path
          d="M122 192L140 228L158 192"
          fill="#FFFFFF"
        />
      )}

      {/* Neck */}
      <rect x="123" y="160" width="34" height="38" rx="14" fill={cfg.skin} />

      {/* Ears */}
      <circle cx="94" cy="124" r="9" fill={cfg.skin} />
      <circle cx="186" cy="124" r="9" fill={cfg.skin} />

      {/* Face */}
      <rect x="96" y="76" width="88" height="98" rx="44" fill={cfg.skin} />

      {/* Hair Top */}
      {cfg.isFemale ? (
        <path
          d="M94 114C94 76 114 60 140 60C166 60 186 76 186 114C174 96 156 90 140 90C124 90 106 96 94 114Z"
          fill={cfg.hair}
        />
      ) : (
        <path
          d="M95 112C95 76 115 62 140 62C165 62 185 76 185 112C176 92 162 86 140 86C118 86 104 92 95 112Z"
          fill={cfg.hair}
        />
      )}

      {/* Eyes & Eyebrows */}
      <path d="M114 112C118 109 124 109 128 112" stroke="#1F2433" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M152 112C156 109 162 109 166 112" stroke="#1F2433" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="121" cy="122" r="3.6" fill="#1F2433" />
      <circle cx="159" cy="122" r="3.6" fill="#1F2433" />

      {/* Optional Spectacles */}
      {cfg.glasses && (
        <g stroke="#14234A" strokeWidth="2.5">
          <rect x="108" y="113" width="26" height="18" rx="6" fill="#FFFFFF" fillOpacity="0.16" />
          <rect x="146" y="113" width="26" height="18" rx="6" fill="#FFFFFF" fillOpacity="0.16" />
          <path d="M134 121H146" />
        </g>
      )}

      {/* Warm Smile */}
      <path
        d="M126 145C133 152 147 152 154 145"
        stroke="#7A3E2E"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
