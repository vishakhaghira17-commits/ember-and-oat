import { PeekingBearSvg } from './BearArt';

export default function CuteAnimalParade() {
  return (
    <div className="animal-parade-bar" aria-label="Cute cafe animals strolling by">
      <div className="animal-parade-track">
        {/* Strolling Baby Bear with coffee */}
        <div className="parade-walker walker-bear">
          <div className="walker-bob">
            <PeekingBearSvg />
          </div>
          <span className="walker-note">Fresh brew coming through!</span>
        </div>

        {/* Playful little hopping cat */}
        <div className="parade-walker walker-cat">
          <svg viewBox="0 0 68 58" width="54" height="46" aria-hidden="true">
            <path className="cat-tail" d="M12 40c-9-4-10-18-1-20" fill="none" stroke="#B86B35" strokeWidth="4.5" strokeLinecap="round" />
            <ellipse cx="32" cy="39" rx="18" ry="13" fill="#F3E5D0" stroke="#2C1E16" strokeWidth="2.2" />
            <circle cx="44" cy="24" r="13" fill="#F3E5D0" stroke="#2C1E16" strokeWidth="2.2" />
            <polygon points="34,15 36,4 44,12" fill="#B86B35" stroke="#2C1E16" strokeWidth="2" />
            <polygon points="48,12 54,4 56,16" fill="#B86B35" stroke="#2C1E16" strokeWidth="2" />
            <circle cx="40" cy="23" r="2.1" fill="#2C1E16" />
            <circle cx="49" cy="23" r="2.1" fill="#2C1E16" />
            <path d="M43 27c1 1.6 3 1.6 4 0" fill="none" stroke="#2C1E16" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="36" cy="27" r="2.6" fill="#D98A6C" opacity="0.55" />
            <circle cx="52" cy="27" r="2.6" fill="#D98A6C" opacity="0.55" />
          </svg>
          <span className="walker-note">Purr &amp; pour!</span>
        </div>

        {/* Happy little bunny carrying a tiny croissant */}
        <div className="parade-walker walker-bunny">
          <svg viewBox="0 0 64 62" width="48" height="46" aria-hidden="true">
            <ellipse cx="26" cy="14" rx="5.5" ry="12" transform="rotate(-10 26 14)" fill="#FAF6F0" stroke="#2C1E16" strokeWidth="2" />
            <ellipse cx="38" cy="13" rx="5.5" ry="12" transform="rotate(10 38 13)" fill="#FAF6F0" stroke="#2C1E16" strokeWidth="2" />
            <ellipse cx="26" cy="14" rx="2.5" ry="7" transform="rotate(-10 26 14)" fill="#EBC5B6" />
            <ellipse cx="38" cy="13" rx="2.5" ry="7" transform="rotate(10 38 13)" fill="#EBC5B6" />
            <ellipse cx="32" cy="44" rx="16" ry="13" fill="#FAF6F0" stroke="#2C1E16" strokeWidth="2.2" />
            <circle cx="32" cy="29" r="13" fill="#FAF6F0" stroke="#2C1E16" strokeWidth="2.2" />
            <circle cx="27" cy="28" r="2.1" fill="#2C1E16" />
            <circle cx="37" cy="28" r="2.1" fill="#2C1E16" />
            <circle cx="32" cy="31.5" r="2" fill="#D98A6C" />
            <path d="M41 44c2-5 9-7 12-1-1 5-6 7-11 4" fill="#D6A878" stroke="#2C1E16" strokeWidth="1.6" />
          </svg>
          <span className="walker-note">Warm croissant hop!</span>
        </div>
      </div>
    </div>
  );
}
