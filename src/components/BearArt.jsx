export function PeekingBearSvg({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 110 92"
      width="96"
      height="80"
      aria-hidden="true"
    >
      {/* Waving paw */}
      <g className="bear-wave-paw">
        <ellipse cx="90" cy="56" rx="11" ry="15" transform="rotate(24 90 56)" fill="#8A5A3B" stroke="#2C1E16" strokeWidth="2.4" />
        <circle cx="87" cy="48" r="2.6" fill="#E8C9A8" />
        <circle cx="93" cy="49" r="2.2" fill="#E8C9A8" />
        <ellipse cx="90" cy="56" rx="4.2" ry="3.5" fill="#E8C9A8" />
      </g>
      {/* Ears */}
      <circle cx="28" cy="28" r="14" fill="#8A5A3B" stroke="#2C1E16" strokeWidth="2.4" />
      <circle cx="28" cy="28" r="7.5" fill="#E8C9A8" />
      <circle cx="76" cy="28" r="14" fill="#8A5A3B" stroke="#2C1E16" strokeWidth="2.4" />
      <circle cx="76" cy="28" r="7.5" fill="#E8C9A8" />
      {/* Head */}
      <ellipse cx="52" cy="54" rx="34" ry="31" fill="#9A6642" stroke="#2C1E16" strokeWidth="2.4" />
      {/* Cheeks */}
      <circle cx="31" cy="58" r="5" fill="#D99B78" opacity="0.55" />
      <circle cx="73" cy="58" r="5" fill="#D99B78" opacity="0.55" />
      {/* Eyes */}
      <circle cx="40" cy="48" r="3.4" fill="#2C1E16" />
      <circle cx="64" cy="48" r="3.4" fill="#2C1E16" />
      <circle cx="41.2" cy="46.8" r="1.1" fill="#FAF6F0" />
      <circle cx="65.2" cy="46.8" r="1.1" fill="#FAF6F0" />
      {/* Snout */}
      <ellipse cx="52" cy="60" rx="13" ry="9.5" fill="#F3ECE1" />
      <ellipse cx="52" cy="56" rx="4.5" ry="3.2" fill="#2C1E16" />
      <path d="M47 62.5c2.2 2.4 7.8 2.4 10 0" fill="none" stroke="#2C1E16" strokeWidth="2" strokeLinecap="round" />
      {/* Mini coffee cup peeking */}
      <g transform="translate(8 64)">
        <rect x="0" y="0" width="22" height="22" rx="4" fill="#FAF6F0" stroke="#2C1E16" strokeWidth="2" />
        <rect x="0" y="6" width="22" height="8" fill="#B86B35" />
        <path d="M22 6c5 0 5 10 0 10" fill="none" stroke="#2C1E16" strokeWidth="2" />
        <path d="M7 -5c-1.5-2.5 1.5-4 0-6M13 -4c-1.5-2.5 1.5-4 0-6" fill="none" stroke="#B86B35" strokeWidth="1.6" strokeLinecap="round" opacity="0.8" />
      </g>
    </svg>
  );
}

export function SleepingBearSvg({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 140 96" width="128" height="88" aria-hidden="true">
      {/* Pillow */}
      <ellipse cx="70" cy="80" rx="58" ry="12" fill="#E6DDD2" />
      {/* Ears */}
      <circle cx="42" cy="34" r="12" fill="#8A5A3B" stroke="#2C1E16" strokeWidth="2.2" />
      <circle cx="42" cy="34" r="6" fill="#E8C9A8" />
      <circle cx="88" cy="34" r="12" fill="#8A5A3B" stroke="#2C1E16" strokeWidth="2.2" />
      <circle cx="88" cy="34" r="6" fill="#E8C9A8" />
      {/* Curled body/head */}
      <ellipse cx="66" cy="56" rx="34" ry="26" fill="#9A6642" stroke="#2C1E16" strokeWidth="2.2" />
      {/* Sleepy closed eyes */}
      <path d="M48 52c3 3 7 3 10 0" fill="none" stroke="#2C1E16" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M72 52c3 3 7 3 10 0" fill="none" stroke="#2C1E16" strokeWidth="2.2" strokeLinecap="round" />
      {/* Snout */}
      <ellipse cx="65" cy="64" rx="11" ry="8" fill="#F3ECE1" />
      <ellipse cx="65" cy="61" rx="3.8" ry="2.6" fill="#2C1E16" />
      {/* Paws tucked */}
      <ellipse cx="46" cy="76" rx="11" ry="7" fill="#8A5A3B" stroke="#2C1E16" strokeWidth="2" />
      <ellipse cx="86" cy="76" rx="11" ry="7" fill="#8A5A3B" stroke="#2C1E16" strokeWidth="2" />
      {/* Floating Zzz */}
      <g className="bear-zzz" fill="#B86B35" fontFamily="Playfair Display, Georgia, serif" fontWeight="700">
        <text x="102" y="34" fontSize="13">z</text>
        <text x="112" y="23" fontSize="17">Z</text>
        <text x="125" y="14" fontSize="11">z</text>
      </g>
    </svg>
  );
}

export function WinkingBearSvg({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 110 92" width="96" height="80" aria-hidden="true">
      <circle cx="30" cy="24" r="12" fill="#8A5A3B" stroke="#2C1E16" strokeWidth="2.2" />
      <circle cx="30" cy="24" r="6" fill="#E8C9A8" />
      <circle cx="80" cy="24" r="12" fill="#8A5A3B" stroke="#2C1E16" strokeWidth="2.2" />
      <circle cx="80" cy="24" r="6" fill="#E8C9A8" />
      <ellipse cx="55" cy="48" rx="32" ry="29" fill="#9A6642" stroke="#2C1E16" strokeWidth="2.2" />
      <circle cx="43" cy="43" r="3.2" fill="#2C1E16" />
      <path d="M62 43c2.5-3 6.5-3 9 0" fill="none" stroke="#2C1E16" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="35" cy="52" r="4.5" fill="#D99B78" opacity="0.55" />
      <circle cx="75" cy="52" r="4.5" fill="#D99B78" opacity="0.55" />
      <ellipse cx="55" cy="54" rx="12" ry="8.5" fill="#F3ECE1" />
      <ellipse cx="55" cy="51" rx="4" ry="2.8" fill="#2C1E16" />
      <path d="M50 57c2.4 2.2 7.6 2.2 10 0" fill="none" stroke="#2C1E16" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function HappyBearSvg({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 120 100" width="108" height="90" aria-hidden="true">
      {/* Ears */}
      <circle cx="32" cy="26" r="13" fill="#8A5A3B" stroke="#2C1E16" strokeWidth="2.4" />
      <circle cx="32" cy="26" r="6.8" fill="#E8C9A8" />
      <circle cx="88" cy="26" r="13" fill="#8A5A3B" stroke="#2C1E16" strokeWidth="2.4" />
      <circle cx="88" cy="26" r="6.8" fill="#E8C9A8" />
      {/* Party hat */}
      <polygon points="60,2 48,22 72,22" fill="#B86B35" stroke="#2C1E16" strokeWidth="2" />
      <circle cx="60" cy="3" r="3" fill="#FAF6F0" stroke="#2C1E16" strokeWidth="1.4" />
      {/* Head */}
      <ellipse cx="60" cy="52" rx="34" ry="30" fill="#9A6642" stroke="#2C1E16" strokeWidth="2.4" />
      {/* Happy arc eyes */}
      <path d="M43 47c2.5-4 6.5-4 9 0" fill="none" stroke="#2C1E16" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M68 47c2.5-4 6.5-4 9 0" fill="none" stroke="#2C1E16" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="38" cy="55" r="5" fill="#D99B78" opacity="0.6" />
      <circle cx="82" cy="55" r="5" fill="#D99B78" opacity="0.6" />
      {/* Snout */}
      <ellipse cx="60" cy="60" rx="13" ry="9" fill="#F3ECE1" />
      <ellipse cx="60" cy="56" rx="4.2" ry="3" fill="#2C1E16" />
      <path d="M53 62c3 4 11 4 14 0" fill="none" stroke="#2C1E16" strokeWidth="2.2" strokeLinecap="round" />
      {/* Mini cup held up */}
      <rect x="46" y="74" width="28" height="22" rx="5" fill="#FAF6F0" stroke="#2C1E16" strokeWidth="2" />
      <rect x="46" y="80" width="28" height="8" fill="#B86B35" />
    </svg>
  );
}

export function PawSvg({ className = '', size = 28 }) {
  return (
    <svg className={className} viewBox="0 0 36 36" width={size} height={size} aria-hidden="true">
      <circle cx="9.5" cy="14" r="3.4" fill="currentColor" />
      <circle cx="15" cy="8.5" r="3.4" fill="currentColor" />
      <circle cx="22" cy="8.5" r="3.4" fill="currentColor" />
      <circle cx="27" cy="14" r="3.4" fill="currentColor" />
      <path
        d="M11.5 23.5c0-4.2 3-7.5 6.8-7.5s6.8 3.3 6.8 7.5c0 3.2-2.6 4.5-6.8 3.5-4.2 1-6.8-.3-6.8-3.5z"
        fill="currentColor"
      />
    </svg>
  );
}

export function CoffeeBeanSvg({ className = '', size = 22 }) {
  return (
    <svg className={className} viewBox="0 0 28 28" width={size} height={size} aria-hidden="true">
      <ellipse cx="14" cy="14" rx="8.5" ry="11.5" transform="rotate(-28 14 14)" fill="currentColor" />
      <path
        d="M9 6.5c4.2 3.2 2.2 6.5 5 8.5s1.2 4.5 5 7"
        fill="none"
        stroke="#FAF6F0"
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}
