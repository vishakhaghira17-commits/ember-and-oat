import { useState, useEffect } from 'react';

const AMBIANCE = {
  Indoor: {
    label: 'Warm Pendant Glow',
    bgClass: 'amb-indoor',
    emoji: '🪔',
    frameLabel: 'Main Hall · Warm Pendants',
  },
  Window: {
    label: 'Sunlit Street View',
    bgClass: 'amb-window',
    emoji: '☀️',
    frameLabel: 'Window Nook · Morning Sun',
  },
  Outdoor: {
    label: 'Garden Courtyard',
    bgClass: 'amb-outdoor',
    emoji: '🌿',
    frameLabel: 'Patio · Garden Breeze',
  },
  'Bar counter': {
    label: 'Espresso Bar Front Row',
    bgClass: 'amb-bar',
    emoji: '☕',
    frameLabel: 'Roastery Bar · Brass Counter',
  },
};

function getSceneMeta(party) {
  if (party <= 1) {
    return {
      key: 'solo',
      src: '/reserve-solo.jpg',
      alt: 'One handsome man enjoying a warm latte alone by a sunlit cafe window',
      caption: 'A quiet table for one',
      showHearts: false,
    };
  }
  if (party === 2) {
    return {
      key: 'couple',
      src: '/reserve-couple.jpg',
      alt: 'Handsome man and stylish woman sitting close together clinking coffee cups with floating hearts',
      caption: 'Cozy table for two ♥',
      showHearts: true,
    };
  }
  if (party === 3) {
    return {
      key: 'baby',
      src: '/reserve-family-baby.jpg',
      alt: 'Man and woman at a cafe table joined by one happy baby in a high chair',
      caption: 'With a cozy high-chair for baby ♥',
      showHearts: true,
    };
  }
  if (party === 4) {
    return {
      key: 'kids',
      src: '/reserve-family-kids.jpg',
      alt: 'Man and woman at a cafe table joined by two smiling children enjoying cocoa and croissants',
      caption: 'Family table for four',
      showHearts: true,
    };
  }
  const extra = party - 5;
  return {
    key: 'group',
    src: '/reserve-group.jpg',
    alt: 'Man and woman joined by three friends toasting coffee cups around an extended cafe table',
    caption: extra > 0 ? `Group table (+${extra} extra seats)` : 'Table for five — cheers!',
    showHearts: true,
  };
}

export default function ReserveTableScene({ seating = 'Indoor', party = 2 }) {
  const [cheered, setCheered] = useState(false);
  const mood = AMBIANCE[seating] || AMBIANCE.Indoor;
  const scene = getSceneMeta(party);

  useEffect(() => {
    setCheered(false);
    const t = setTimeout(() => setCheered(true), 700);
    return () => clearTimeout(t);
  }, [scene.key, seating]);

  const handleStageMove = (e) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${(e.clientX - r.left).toFixed(1)}px`);
    el.style.setProperty('--my', `${(e.clientY - r.top).toFixed(1)}px`);
  };

  return (
    <div className={`reserve-env-frame ${mood.bgClass}`}>
      {/* Distinct environment backdrop layers that visibly transform when Seating changes */}
      <div className="env-bg-pattern" aria-hidden="true" />
      <div className="env-top-tag">
        <span>{mood.emoji}</span>
        <span>{mood.frameLabel}</span>
      </div>

      <div
        className={`reserve-cinema-stage reserve-stage-compact reserve-stage-hover ${mood.bgClass}`}
        key={`${scene.key}-${seating}`}
        onMouseMove={handleStageMove}
      >
        <span className="rc-hover-spotlight" aria-hidden="true" />

        <div className="rc-motion-frame">
          <img
            src={scene.src}
            alt={scene.alt}
            className="rc-couple-img"
          />
          <div className="rc-lighting-overlay" aria-hidden="true" />
          {/* Environmental props tailored to the selected seating option */}
          {seating === 'Indoor' && (
            <div className="env-pendants" aria-hidden="true">
              <span className="env-lamp l1" />
              <span className="env-lamp l2" />
            </div>
          )}
          {seating === 'Window' && <div className="env-window-rays" aria-hidden="true" />}
          {seating === 'Outdoor' && <div className="env-leaf-border" aria-hidden="true" />}
          {seating === 'Bar counter' && <div className="env-brass-rail" aria-hidden="true" />}

          <span className="rc-steam s1" aria-hidden="true" />
          <span className="rc-steam s2" aria-hidden="true" />

          {scene.showHearts && (
            <div className="rc-hearts" aria-hidden="true">
              <span className="rs-heart h1">♥</span>
              <span className="rs-heart h2">♥</span>
              <span className="rs-heart h3">✦</span>
            </div>
          )}
        </div>

        <div className="rc-bottom-caption">
          <div className="rs-caption rs-caption-sm">
            {cheered ? scene.caption : `Setting ${seating.toLowerCase()}…`}
          </div>
        </div>
      </div>
    </div>
  );
}
