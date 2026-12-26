export default function CafeWallpaper() {
  return (
    <>
      {/* Fixed WhatsApp-style seamless cafe doodle wallpaper — stays completely static while content scrolls */}
      <div className="cafe-static-wallpaper" aria-hidden="true">
        <svg className="wallpaper-svg" width="100%" height="100%">
          <defs>
            <pattern
              id="eo-cafe-doodles"
              width="240"
              height="240"
              patternUnits="userSpaceOnUse"
            >
              <g
                className="wp-doodle-group"
                fill="none"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {/* 1. Warm espresso cup + saucer + steam */}
                <g transform="translate(20 22)">
                  <path d="M4 18h28v10a12 12 0 0 1-12 12h-4a12 12 0 0 1-12-12z" />
                  <path d="M32 22h4a5 5 0 0 1 0 10h-4" />
                  <line x1="0" y1="44" x2="36" y2="44" />
                  <path d="M12 12c-2-3 2-5 0-8M20 11c-2-3 2-5 0-8M26 12c-1-2 1-4 0-6" />
                </g>

                {/* 2. Coffee bean cluster */}
                <g transform="translate(104 20) rotate(-22)">
                  <ellipse cx="10" cy="12" rx="7" ry="10" />
                  <path d="M10 3c-2.5 5 2.5 11 0 18" />
                </g>
                <g transform="translate(128 34) rotate(28)">
                  <ellipse cx="8" cy="10" rx="5.5" ry="8" />
                  <path d="M8 2.5c-2 4 2 9 0 15" />
                </g>

                {/* 3. Flaky butter croissant */}
                <g transform="translate(174 26) rotate(12)">
                  <path d="M4 22c-1-9 9-18 22-18s23 9 22 18c-5 3-10 1-12-4-5 2.5-15 2.5-20 0-2 5-7 7-12 4z" />
                  <path d="M18 7c-2 6-1 11 1 13M34 7c2 6 1 11-1 13M26 4v15" />
                </g>

                {/* 4. Pour-over V60 dripper + carafe */}
                <g transform="translate(148 92) rotate(-8)">
                  <path d="M4 6h30L24 26H14z" />
                  <path d="M10 26h18v12a6 6 0 0 1-6 6h-6a6 6 0 0 1-6-6z" />
                  <path d="M30 10c4 0 4 9 0 9" />
                  <line x1="12" y1="14" x2="26" y2="14" />
                </g>

                {/* 5. Iced latte glass with straw */}
                <g transform="translate(24 106) rotate(-10)">
                  <path d="M6 10h20l-2 30H8z" />
                  <line x1="18" y1="2" x2="14" y2="34" />
                  <rect x="10" y="18" width="6" height="6" rx="1" />
                  <rect x="16" y="25" width="5" height="5" rx="1" />
                </g>

                {/* 6. Wheat sprig / coffee leaf */}
                <g transform="translate(88 98) rotate(18)">
                  <path d="M12 44V6" />
                  <ellipse cx="6" cy="14" rx="5" ry="2.6" transform="rotate(-30 6 14)" />
                  <ellipse cx="18" cy="14" rx="5" ry="2.6" transform="rotate(30 18 14)" />
                  <ellipse cx="6" cy="24" rx="5" ry="2.6" transform="rotate(-30 6 24)" />
                  <ellipse cx="18" cy="24" rx="5" ry="2.6" transform="rotate(30 18 24)" />
                  <ellipse cx="6" cy="34" rx="5" ry="2.6" transform="rotate(-30 6 34)" />
                  <ellipse cx="18" cy="34" rx="5" ry="2.6" transform="rotate(30 18 34)" />
                </g>

                {/* 7. Whisk doodle */}
                <g transform="translate(202 108) rotate(26)">
                  <rect x="7" y="26" width="6" height="18" rx="3" />
                  <ellipse cx="10" cy="14" rx="7" ry="12" />
                  <line x1="10" y1="2" x2="10" y2="26" />
                  <ellipse cx="10" cy="14" rx="3.2" ry="12" />
                </g>

                {/* 8. Chocolate chip cookie */}
                <g transform="translate(36 184)">
                  <circle cx="16" cy="16" r="14" />
                  <circle cx="11" cy="11" r="1.4" className="wp-dot" />
                  <circle cx="20" cy="13" r="1.5" className="wp-dot" />
                  <circle cx="14" cy="21" r="1.6" className="wp-dot" />
                  <circle cx="22" cy="22" r="1.2" className="wp-dot" />
                  <circle cx="9" cy="19" r="1.1" className="wp-dot" />
                </g>

                {/* 9. Tiny tea leaf pair */}
                <g transform="translate(106 182) rotate(-14)">
                  <path d="M16 32V12" />
                  <path d="M16 18C6 18 2 10 8 4c6 2 8 8 8 14z" />
                  <path d="M16 24c10 0 14-8 8-14-6 2-8 8-8 14z" />
                </g>

                {/* 10. Small takeaway cup */}
                <g transform="translate(178 178) rotate(12)">
                  <path d="M6 12h22l-3 28H9z" />
                  <path d="M4 12h26v-4H4z" />
                  <path d="M8 8l2-4h14l2 4" />
                  <line x1="7.5" y1="22" x2="26.5" y2="22" />
                  <line x1="8.3" y1="30" x2="25.7" y2="30" />
                </g>

                {/* 11. Subtle coffee bean & sparkles balancing empty spaces */}
                <g transform="translate(72 58) rotate(42)">
                  <ellipse cx="6" cy="8" rx="4.5" ry="6.5" />
                  <path d="M6 2c-1.5 3 1.5 7 0 12" />
                </g>
                <g transform="translate(184 82) rotate(-32)">
                  <ellipse cx="6" cy="8" rx="4.5" ry="6.5" />
                  <path d="M6 2c-1.5 3 1.5 7 0 12" />
                </g>
                <g transform="translate(74 156) rotate(-18)">
                  <ellipse cx="5.5" cy="7.5" rx="4" ry="6" />
                  <path d="M5.5 2c-1.4 2.8 1.4 6.5 0 11" />
                </g>

                {/* Tiny WhatsApp-style micro stars, rings & dots */}
                <path d="M156 16l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" />
                <path d="M18 82l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6z" />
                <path d="M148 166l1.8 4.4 4.4 1.8-4.4 1.8-1.8 4.4-1.8-4.4-4.4-1.8 4.4-1.8z" />
                <path d="M222 154l1.5 3.6 3.6 1.5-3.6 1.5-1.5 3.6-1.5-3.6-3.6-1.5 3.6-1.5z" />
                <circle cx="88" cy="20" r="2.2" />
                <circle cx="222" cy="64" r="2.4" />
                <circle cx="14" cy="158" r="2.2" />
                <circle cx="122" cy="148" r="2" />
                <circle cx="88" cy="222" r="2.2" />
                <circle cx="160" cy="226" r="1.8" />
                <circle cx="228" cy="222" r="2.4" />
                <circle cx="62" cy="128" r="1.6" className="wp-dot" />
                <circle cx="132" cy="76" r="1.6" className="wp-dot" />
                <circle cx="204" cy="164" r="1.5" className="wp-dot" />
                <circle cx="24" cy="224" r="1.6" className="wp-dot" />
              </g>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#eo-cafe-doodles)" />
        </svg>
      </div>

      {/* Tasteful architectural margin side rails on wide screens (eliminates empty side feel!) */}
      <aside className="site-side-rail rail-left" aria-hidden="true">
        <span className="rail-line" />
        <span className="rail-stamp">Ember &amp; Oat · Est. 2019</span>
        <span className="rail-line" />
      </aside>
      <aside className="site-side-rail rail-right" aria-hidden="true">
        <span className="rail-line" />
        <span className="rail-stamp">Small-Batch Roastery · Bengaluru</span>
        <span className="rail-line" />
      </aside>
    </>
  );
}
