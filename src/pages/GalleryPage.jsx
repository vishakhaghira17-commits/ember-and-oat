import { useState, useEffect, useCallback, useMemo } from 'react';
import { GALLERY_ITEMS, GALLERY_TABS } from '../data/site';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SafeImage from '../components/SafeImage';
import GalleryMarquee from '../components/GalleryMarquee';

const POLAROID_TILTS = [-2.4, 1.8, -1.3, 2.2, -1.9, 1.4, -2.1, 1.9, -1.5, 2.0, -1.7, 1.5];

export default function GalleryPage() {
  const [filter, setFilter] = useState('All');
  const [currentIndex, setCurrentIndex] = useState(null);

  const visible = useMemo(
    () => GALLERY_ITEMS.filter((item) => filter === 'All' || item.category === filter),
    [filter]
  );

  useScrollReveal(filter);

  const step = useCallback(
    (delta) => {
      if (currentIndex === null || !visible.length) return;
      const pos = visible.findIndex((item) => item.id === currentIndex);
      const nextPos = (pos + delta + visible.length) % visible.length;
      setCurrentIndex(visible[nextPos].id);
    },
    [currentIndex, visible]
  );

  useEffect(() => {
    if (currentIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setCurrentIndex(null);
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [currentIndex, step]);

  const activeItem = currentIndex !== null ? GALLERY_ITEMS[currentIndex] : null;

  return (
    <>
      <GalleryMarquee onOpenItem={setCurrentIndex} />

      <section style={{ paddingTop: 52 }}>
        <div className="wrap">
          <div className="head reveal" style={{ marginBottom: 22 }}>
            <div>
              <span className="eyebrow">Polaroid Wall</span>
              <h2>Browse every moment</h2>
            </div>
            <p className="muted" style={{ fontSize: '0.92rem' }}>
              Hover a print to straighten it, or click to view full size.
            </p>
          </div>

          <div className="tabs">
            {GALLERY_TABS.map((tab) => (
              <button
                key={tab}
                className="tab"
                type="button"
                aria-selected={filter === tab}
                onClick={() => {
                  setFilter(tab);
                  setCurrentIndex(null);
                }}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="gal gal-polaroid">
            {visible.map((item) => (
              <button
                key={item.id}
                type="button"
                className="polaroid-card reveal"
                style={{ '--tilt': `${POLAROID_TILTS[item.id % POLAROID_TILTS.length]}deg` }}
                aria-label={`Open ${item.title}`}
                onClick={() => setCurrentIndex(item.id)}
              >
                <div className="polaroid-photo">
                  <SafeImage src={item.img} alt={item.title} />
                </div>
                <div className="polaroid-caption">
                  <strong>{item.title}</strong>
                  <small>{item.category}</small>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <div
        className={`lb ${activeItem ? 'on' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Photo viewer"
        onClick={(e) => {
          if (e.target === e.currentTarget) setCurrentIndex(null);
        }}
      >
        <button
          className="ib"
          type="button"
          aria-label="Close"
          style={{ top: 16, right: 16 }}
          onClick={() => setCurrentIndex(null)}
        >
          ✕
        </button>
        <button
          className="ib"
          type="button"
          aria-label="Previous photo"
          style={{ left: 16 }}
          onClick={() => step(-1)}
        >
          ‹
        </button>
        <div>
          <div className="lb-media">
            {activeItem && <SafeImage src={activeItem.img} alt={activeItem.title} eager />}
          </div>
          <p style={{ textAlign: 'center', marginTop: 14, fontSize: '0.95rem' }}>
            {activeItem ? `${activeItem.title} · ${activeItem.category}` : ''}
          </p>
        </div>
        <button
          className="ib"
          type="button"
          aria-label="Next photo"
          style={{ right: 16 }}
          onClick={() => step(1)}
        >
          ›
        </button>
      </div>
    </>
  );
}
