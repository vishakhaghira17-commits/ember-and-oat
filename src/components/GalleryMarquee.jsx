import { useEffect, useState } from 'react';
import { GALLERY_ITEMS } from '../data/site';
import SafeImage from './SafeImage';

function getWrappedOffset(index, activeIndex, total) {
  let diff = index - activeIndex;
  const half = total / 2;
  if (diff > half) diff -= total;
  if (diff < -half) diff += total;
  return diff;
}

export default function GalleryMarquee({ onOpenItem }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = GALLERY_ITEMS.length;

  useEffect(() => {
    // Slightly faster automatic blunt 3D swipe advance every 1.25 seconds
    const id = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 1250);
    return () => clearInterval(id);
  }, [total]);

  return (
    <div className="gallery-3d-marquee">
      {/* Elongated editorial GALLERY wordmark centered dead-middle */}
      <div className="gallery-elongated-overlay" aria-hidden="true">
        <h1>GALLERY</h1>
      </div>

      {/* Fully automatic 3D Perspective Coverflow Stage */}
      <div className="g3d-stage">
        {GALLERY_ITEMS.map((item, idx) => {
          const offset = getWrappedOffset(idx, activeIndex, total);
          const abs = Math.abs(offset);
          if (abs > 3) return null;

          const translateX = offset * 245;
          const translateZ = offset === 0 ? 115 : -abs * 68;
          const rotateY =
            offset === 0 ? 0 : offset < 0 ? Math.min(44, abs * 28) : -Math.min(44, abs * 28);
          const scale = offset === 0 ? 1.16 : Math.max(0.7, 1 - abs * 0.14);
          const opacity = offset === 0 ? 1 : Math.max(0.35, 1 - abs * 0.24);

          return (
            <button
              key={item.id}
              type="button"
              className={`g3d-card ${offset === 0 ? 'is-center' : ''}`}
              aria-label={`Open ${item.title}`}
              style={{
                transform: `translate(-50%, -50%) translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                opacity,
                zIndex: 20 - abs,
              }}
              onClick={() => onOpenItem(item.id)}
            >
              <SafeImage src={item.img} alt={item.title} eager={abs <= 2} />
            </button>
          );
        })}
      </div>
    </div>
  );
}
