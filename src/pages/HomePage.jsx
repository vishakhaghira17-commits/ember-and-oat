import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MENU, BESTSELLER_IDS } from '../data/menu';
import {
  AMENITIES,
  HERO_IMAGE,
  HERO_VIDEO,
  REVIEWS,
  SPECIALS,
} from '../data/site';
import { useStore } from '../context/StoreContext';
import Icon from '../components/Icon';
import MenuCard from '../components/MenuCard';
import MenuPlate from '../components/MenuPlate';
import CustomizeModal from '../components/CustomizeModal';
import GalleryMarquee from '../components/GalleryMarquee';
import SafeImage from '../components/SafeImage';
import AmbientAccents from '../components/AmbientAccents';
import BakersCorner from '../components/BakersCorner';
import RoastTicker from '../components/RoastTicker';
import CafeMap from '../components/CafeMap';
import { CoffeeBeanSvg } from '../components/BearArt';

const CRAFT_STATS = [
  { num: '48 hrs', label: 'Cold-fermented laminated dough' },
  { num: '18 hrs', label: 'Slow-steeped single-origin cold brew' },
  { num: '14+', label: 'Crafted drinks, bakes & plates' },
  { num: '4.9 ★', label: 'Rated by 1,200+ regulars' },
];

export default function HomePage() {
  const bestRailRef = useRef(null);
  const revsRailRef = useRef(null);
  const promoBtnRef = useRef(null);
  const heroVideoRef = useRef(null);
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [selectedDish, setSelectedDish] = useState(null);
  const { showToast, triggerBurst, motionEnabled, menuItems } = useStore();
  const sourceMenu = menuItems?.length ? menuItems : MENU;
  const bestSellers = sourceMenu.filter((m) => BESTSELLER_IDS.includes(m.id));

  const scrollRail = (ref, dir) => {
    ref.current?.scrollBy({ left: 322 * dir, behavior: 'smooth' });
  };

  // GPU-only cursor-following amber spotlight + gentle 3D magnetic tilt
  const handleFxMove = (e) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    const rx = ((y / r.height) - 0.5) * -9;
    const ry = ((x / r.width) - 0.5) * 9;
    el.style.setProperty('--mx', `${x.toFixed(1)}px`);
    el.style.setProperty('--my', `${y.toFixed(1)}px`);
    el.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
    el.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
  };

  const handleFxLeave = (e) => {
    const el = e.currentTarget;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  };

  const handleCopyPromo = async (code) => {
    const rect = promoBtnRef.current?.getBoundingClientRect();
    const origin = rect ? { x: rect.left + rect.width / 2, y: rect.top } : null;
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = code;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      textarea.remove();
    }
    setCopied(true);
    triggerBurst('hearts', origin);
    showToast(`Promo code ${code} copied — apply at checkout.`, 'heart');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      {/* 1. HERO */}
      <div className="hero">
        <AmbientAccents variant="hero" />
        <div className="wrap">
          <div className="hero-copy parallax-el" data-parallax="0.06">
            <div className="hero-status-pill auto-title-slide ats-1">
              <span className="status-dot" aria-hidden="true" />
              <span>Open today · Fresh croissants out of the oven</span>
            </div>
            <h1 className="auto-title-slide ats-2">Slow coffee, made properly.</h1>
            <p className="auto-title-slide ats-3">
              Single-origin beans roasted weekly, pastries baked before sunrise, and a corner
              table with your name on it.
            </p>
            <div className="row">
              <Link className="btn light" to="/menu">
                Explore menu
              </Link>
              <Link className="btn ghost" to="/reserve">
                Book a table
              </Link>
            </div>
            <div className="hero-meta">
              <div>
                <b>Roasted Mondays</b>
                Single-origin Indian &amp; Ethiopian lots
              </div>
              <div>
                <b>Baked 5:30 AM</b>
                Laminated butter croissants daily
              </div>
              <div>
                <b>Open Daily</b>
                From 7:30 AM on 12th Main
              </div>
            </div>
          </div>

          <div className="hero-media parallax-el" data-parallax="-0.08">
            <div className="hero-sticker parallax-el" data-parallax="0.14" title="Small-batch roasted fresh">
              <CoffeeBeanSvg size={28} />
            </div>
            <div className="hero-frame">
              {motionEnabled && !videoFailed ? (
                <video
                  ref={heroVideoRef}
                  autoPlay
                  muted
                  loop
                  playsInline
                  poster={HERO_IMAGE}
                  aria-label="Barista pouring steamed milk into espresso to create latte art"
                  onLoadedMetadata={(e) => {
                    e.currentTarget.playbackRate = 1.85;
                  }}
                  onCanPlay={(e) => {
                    e.currentTarget.playbackRate = 1.85;
                  }}
                  onError={() => setVideoFailed(true)}
                >
                  <source src={HERO_VIDEO} type="video/mp4" />
                </video>
              ) : (
                <SafeImage
                  src={HERO_IMAGE}
                  alt="Freshly poured specialty coffee cups on a warm wooden table at Ember & Oat"
                  eager
                />
              )}
            </div>
            <div className="hero-badge" aria-label="Rated 4.9 stars, freshly roasted">
              <span className="hero-badge-star">★ 4.9</span>
              <span className="hero-badge-dot" aria-hidden="true">
                ·
              </span>
              <span>Freshly roasted every Monday</span>
            </div>
          </div>
        </div>
      </div>

      {/* Full-bleed rich espresso ticker ribbon — immediately anchors the page edge-to-edge */}
      <RoastTicker />

      {/* 2. MENU — Larger Spinning Ceramic Plate + Corner Category Filter */}
      <section className="section-divider">
        <div className="wrap">
          <div className="head reveal">
            <div>
              <span className="eyebrow">Freshly Made</span>
              <h2>Menu</h2>
            </div>
            <Link className="btn sm ghost" to="/menu">
              View full menu →
            </Link>
          </div>
          <div className="parallax-el" data-parallax="0.04">
            <MenuPlate onCustomize={setSelectedDish} modalOpen={Boolean(selectedDish)} />
          </div>
        </div>
      </section>

      {/* 3. MOST ORDERED — Fast one-by-one swipe entrance on scroll */}
      <section className="alt">
        <div className="wrap">
          <div className="head reveal">
            <div>
              <span className="eyebrow">Barista Picks</span>
              <h2>Most ordered</h2>
            </div>
            <div className="arrows">
              <button
                className="ib"
                type="button"
                aria-label="Previous"
                onClick={() => scrollRail(bestRailRef, -1)}
              >
                <Icon name="l" />
              </button>
              <button
                className="ib"
                type="button"
                aria-label="Next"
                onClick={() => scrollRail(bestRailRef, 1)}
              >
                <Icon name="r" />
              </button>
            </div>
          </div>
          <div className="rail-wrap most-ordered-swipe reveal">
            <div className="rail" ref={bestRailRef}>
              {bestSellers.map((item, idx) => (
                <MenuCard
                  key={item.id}
                  item={item}
                  onCustomize={setSelectedDish}
                  className="swipe-card"
                  style={{ '--swipe-idx': idx }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. HORIZONTAL SPLIT BAND: Specials | Divider Line | Amenities */}
      <section className="unified-space-band">
        <div className="wrap">
          <div className="horizontal-split-band">
            {/* Left side: Specials */}
            <div className="split-col split-left reveal reveal-left parallax-el" data-parallax="0.04">
              <span className="eyebrow">Daily Offers</span>
              <h2 className="split-heading">Warm deals &amp; perks</h2>
              <div className="special-stack">
                {SPECIALS.map((s, idx) => (
                  <div
                    className="special-row-card fx-card reveal reveal-left"
                    key={s.title}
                    style={{ '--stagger': `${idx * 0.14}s` }}
                    onMouseMove={handleFxMove}
                    onMouseLeave={handleFxLeave}
                  >
                    <span className="fx-spotlight" aria-hidden="true" />
                    <span className="fx-shimmer" aria-hidden="true" />
                    <div className="special-top">
                      <span className="special-icon fx-icon">
                        <Icon name={s.icon} />
                      </span>
                      <span className="special-badge">{s.badge}</span>
                    </div>
                    <b>{s.title}</b>
                    <p>{s.text}</p>
                    {s.promoCode && (
                      <button
                        ref={promoBtnRef}
                        type="button"
                        className="promo-copy-btn fx-promo-pulse"
                        onClick={() => handleCopyPromo(s.promoCode)}
                      >
                        <span>Code: {s.promoCode}</span>
                        <Icon name={copied ? 'check' : 'copy'} />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Crisp vertical separating line that draws itself on scroll */}
            <div className="split-vertical-line reveal" aria-hidden="true" />

            {/* Right side: The Space Amenities */}
            <div className="split-col split-right reveal reveal-right parallax-el" data-parallax="-0.04">
              <span className="eyebrow">The Space</span>
              <h2 className="split-heading">Come for the coffee, stay for the room</h2>
              <div className="amen split-amen-grid">
                {AMENITIES.map((a, idx) => (
                  <div
                    key={a.label}
                    className="space-fx-card reveal reveal-right"
                    style={{ '--stagger': `${idx * 0.1}s` }}
                    onMouseMove={handleFxMove}
                    onMouseLeave={handleFxLeave}
                  >
                    <span className="fx-spotlight" aria-hidden="true" />
                    <span className="space-icon-ring">
                      <Icon name={a.icon} />
                    </span>
                    <strong className="space-card-label">{a.label}</strong>
                    <span className="space-arc-line" aria-hidden="true" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-bleed espresso craft numbers band — bold editorial anchor with zero empty voids */}
      <div className="craft-stats-band reveal reveal-up">
        <div className="wrap craft-stats-grid">
          {CRAFT_STATS.map((s) => (
            <div className="craft-stat" key={s.label}>
              <strong>{s.num}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 5. BAKER'S CORNER — Realistic 3D Pop-Up Heirloom Journal */}
      <section className="alt">
        <div className="wrap parallax-el" data-parallax="0.03">
          <BakersCorner />
        </div>
      </section>

      {/* 6. REVIEWS */}
      <section>
        <div className="wrap">
          <div className="head reveal">
            <div>
              <span className="eyebrow">Community</span>
              <h2>What regulars say</h2>
            </div>
            <div className="arrows rev-arrows-hide">
              <button
                className="ib"
                type="button"
                aria-label="Previous"
                onClick={() => scrollRail(revsRailRef, -1)}
              >
                <Icon name="l" />
              </button>
              <button
                className="ib"
                type="button"
                aria-label="Next"
                onClick={() => scrollRail(revsRailRef, 1)}
              >
                <Icon name="r" />
              </button>
            </div>
          </div>
          <div className="rail-wrap rev-rail-wrap reveal">
            <div className="rail" ref={revsRailRef}>
              {REVIEWS.map((r) => (
                <div className="rev" key={r.author}>
                  <div className="stars" aria-label={r.label}>
                    {r.stars}
                  </div>
                  <p>{r.text}</p>
                  <b>{r.author}</b>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. GALLERY — Elongated centered font + blunt 3D swipe coverflow */}
      <section className="home-gallery-band">
        <GalleryMarquee onOpenItem={() => navigate('/gallery')} />
      </section>

      {/* 8. FIND US & NAVIGATION */}
      <section className="section-divider">
        <div className="wrap">
          <div className="head reveal">
            <div>
              <span className="eyebrow">Navigation &amp; Directions</span>
              <h2>Visit Ember &amp; Oat</h2>
            </div>
            <Link className="btn sm ghost" to="/contact">
              Contact &amp; FAQ →
            </Link>
          </div>
          <div className="reveal reveal-up">
            <CafeMap />
          </div>
        </div>
      </section>

      <CustomizeModal
        item={selectedDish}
        onClose={() => setSelectedDish(null)}
        onSelectItem={setSelectedDish}
      />
    </>
  );
}
