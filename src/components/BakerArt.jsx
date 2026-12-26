export function AnimatedBakerSvg({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 220 190" width="210" height="182" aria-hidden="true">
      {/* Soft warm backdrop halo */}
      <circle cx="110" cy="96" r="78" fill="#F3ECE1" />
      <circle cx="110" cy="96" r="66" fill="#FAF6F0" stroke="#E6DDD2" strokeWidth="1.5" strokeDasharray="4 4" />

      {/* Steam rising from bowl */}
      <g className="baker-steam" stroke="#B86B35" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.6">
        <path d="M98 118c-3-7 3-11 0-18" />
        <path d="M112 114c-3-7 3-11 0-18" />
        <path d="M126 118c-3-7 3-11 0-18" />
      </g>

      {/* Chef Hat (Toque) */}
      <g className="baker-head">
        <path
          d="M78 58c-8-4-9-18 2-22 3-12 18-17 30-11 12-6 27-1 30 11 11 4 10 18 2 22z"
          fill="#FFFFFF"
          stroke="#2C1E16"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <rect x="82" y="54" width="56" height="12" rx="4" fill="#FAF6F0" stroke="#2C1E16" strokeWidth="2.2" />

        {/* Ears */}
        <circle cx="80" cy="84" r="6" fill="#E8C2A2" stroke="#2C1E16" strokeWidth="2" />
        <circle cx="140" cy="84" r="6" fill="#E8C2A2" stroke="#2C1E16" strokeWidth="2" />

        {/* Face */}
        <circle cx="110" cy="86" r="28" fill="#F0CCA8" stroke="#2C1E16" strokeWidth="2.4" />
        {/* Hair bangs */}
        <path d="M84 78c8-10 20-12 26-6 8-6 18-4 26 6-4-12-14-18-26-18s-22 6-26 18z" fill="#4A3126" />
        {/* Rosy cheeks */}
        <circle cx="94" cy="92" r="4.5" fill="#D98A6C" opacity="0.55" />
        <circle cx="126" cy="92" r="4.5" fill="#D98A6C" opacity="0.55" />
        {/* Happy eyes */}
        <path d="M97 84c2-3 5-3 7 0" fill="none" stroke="#2C1E16" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M116 84c2-3 5-3 7 0" fill="none" stroke="#2C1E16" strokeWidth="2.4" strokeLinecap="round" />
        {/* Smile */}
        <path d="M103 95c3 4 11 4 14 0" fill="none" stroke="#2C1E16" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* Apron & Torso */}
      <path d="M72 152c2-24 16-36 38-36s36 12 38 36z" fill="#B86B35" stroke="#2C1E16" strokeWidth="2.4" />
      <path d="M88 122h44v32H88z" fill="#FAF6F0" stroke="#2C1E16" strokeWidth="2.2" rx="4" />
      {/* Apron pocket */}
      <rect x="98" y="135" width="24" height="12" rx="3" fill="#F3ECE1" stroke="#2C1E16" strokeWidth="1.6" />

      {/* Left hand holding bowl */}
      <circle cx="76" cy="144" r="7.5" fill="#F0CCA8" stroke="#2C1E16" strokeWidth="2.2" />

      {/* Animated stirring arm + whisk */}
      <g className="baker-stir-arm">
        <path
          d="M140 124c12 4 14 14 4 20l-22-4"
          fill="#F0CCA8"
          stroke="#2C1E16"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Whisk handle */}
        <line x1="126" y1="124" x2="112" y2="148" stroke="#4A3126" strokeWidth="4" strokeLinecap="round" />
        <ellipse cx="109" cy="152" rx="6" ry="9" transform="rotate(28 109 152)" fill="none" stroke="#2C1E16" strokeWidth="1.8" />
      </g>

      {/* Mixing Bowl */}
      <path
        d="M68 140h84c-2 24-18 36-42 36s-40-12-42-36z"
        fill="#D6A878"
        stroke="#2C1E16"
        strokeWidth="2.4"
      />
      <ellipse cx="110" cy="140" rx="42" ry="9" fill="#FAF6F0" stroke="#2C1E16" strokeWidth="2.2" />
      <ellipse cx="110" cy="141" rx="34" ry="5.5" fill="#E8C9A8" />
      {/* Counter surface line */}
      <line x1="28" y1="178" x2="192" y2="178" stroke="#2C1E16" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function MiniBeeSvg({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 56 44" width="44" height="34" aria-hidden="true">
      {/* Fluttering wings */}
      <g className="bee-wings">
        <ellipse cx="24" cy="14" rx="9" ry="7" transform="rotate(-24 24 14)" fill="#FFFFFF" stroke="#2C1E16" strokeWidth="1.8" opacity="0.92" />
        <ellipse cx="34" cy="15" rx="8" ry="6" transform="rotate(22 34 15)" fill="#FFFFFF" stroke="#2C1E16" strokeWidth="1.8" opacity="0.92" />
      </g>
      {/* Body */}
      <ellipse cx="28" cy="26" rx="15" ry="11" fill="#E8B949" stroke="#2C1E16" strokeWidth="2" />
      {/* Stripes */}
      <path d="M22 16v20M30 16v20" stroke="#2C1E16" strokeWidth="3.2" strokeLinecap="round" />
      {/* Eye & smile */}
      <circle cx="38" cy="24" r="1.8" fill="#2C1E16" />
      <path d="M37 29c2 1.2 3.5.6 4.2-.8" fill="none" stroke="#2C1E16" strokeWidth="1.5" strokeLinecap="round" />
      {/* Tiny stinger */}
      <polygon points="13,26 7,24 13,28" fill="#2C1E16" />
    </svg>
  );
}

export function MiniBearTasterSvg({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 70 64" width="58" height="52" aria-hidden="true">
      <circle cx="20" cy="18" r="8" fill="#8A5A3B" stroke="#2C1E16" strokeWidth="2" />
      <circle cx="20" cy="18" r="4" fill="#E8C9A8" />
      <circle cx="50" cy="18" r="8" fill="#8A5A3B" stroke="#2C1E16" strokeWidth="2" />
      <circle cx="50" cy="18" r="4" fill="#E8C9A8" />
      <ellipse cx="35" cy="34" rx="22" ry="19" fill="#9A6642" stroke="#2C1E16" strokeWidth="2" />
      <path d="M24 31c2-2.5 5-2.5 7 0" fill="none" stroke="#2C1E16" strokeWidth="2" strokeLinecap="round" />
      <path d="M39 31c2-2.5 5-2.5 7 0" fill="none" stroke="#2C1E16" strokeWidth="2" strokeLinecap="round" />
      <circle cx="20" cy="37" r="3" fill="#D98A6C" opacity="0.6" />
      <circle cx="50" cy="37" r="3" fill="#D98A6C" opacity="0.6" />
      <ellipse cx="35" cy="39" rx="8.5" ry="6.2" fill="#F3ECE1" />
      <ellipse cx="35" cy="37" rx="3" ry="2.2" fill="#2C1E16" />
      <path d="M31 41.5c2 2.2 6 2.2 8 0" fill="none" stroke="#2C1E16" strokeWidth="1.8" strokeLinecap="round" />
      {/* Tiny chef fork / crumb */}
      <circle cx="56" cy="48" r="5" fill="#D6A878" stroke="#2C1E16" strokeWidth="1.6" />
    </svg>
  );
}

export function MiniCroissantDoodle() {
  return (
    <svg viewBox="0 0 64 44" width="48" height="33" aria-hidden="true">
      <path
        d="M8 30c-2-10 8-22 24-22s26 12 24 22c-6 4-12 2-14-4-6 3-14 3-20 0-2 6-8 8-14 4z"
        fill="#D6A878"
        stroke="#2C1E16"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d="M22 12c-2 8-1 14 1 16M42 12c2 8 1 14-1 16M32 8v19" fill="none" stroke="#8A5A3B" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function MiniRollingPinDoodle() {
  return (
    <svg viewBox="0 0 72 30" width="54" height="22" aria-hidden="true">
      <rect x="2" y="10" width="12" height="10" rx="4" fill="#8A5A3B" stroke="#2C1E16" strokeWidth="2" />
      <rect x="58" y="10" width="12" height="10" rx="4" fill="#8A5A3B" stroke="#2C1E16" strokeWidth="2" />
      <rect x="14" y="6" width="44" height="18" rx="4" fill="#E8C9A8" stroke="#2C1E16" strokeWidth="2" />
      <line x1="22" y1="11" x2="48" y2="11" stroke="#FAF6F0" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}

export function MiniWheatDoodle() {
  return (
    <svg viewBox="0 0 40 64" width="30" height="48" aria-hidden="true">
      <path d="M20 60V8" stroke="#8A5A3B" strokeWidth="2" strokeLinecap="round" />
      {[16, 26, 36, 46].map((y) => (
        <g key={y}>
          <ellipse cx="13" cy={y} rx="6" ry="3.2" transform={`rotate(-32 13 ${y})`} fill="#D6A878" stroke="#2C1E16" strokeWidth="1.4" />
          <ellipse cx="27" cy={y} rx="6" ry="3.2" transform={`rotate(32 27 ${y})`} fill="#D6A878" stroke="#2C1E16" strokeWidth="1.4" />
        </g>
      ))}
    </svg>
  );
}
