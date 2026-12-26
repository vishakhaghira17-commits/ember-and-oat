import { useEffect } from 'react';

const DIRECTION_CLASSES = ['reveal-left', 'reveal-up', 'reveal-right', 'reveal-pop'];
const AUTO_SELECTORS = [
  'main section .head',
  'main section .card',
  'main .panel',
  'main .rev',
  'main .amen > div',
  'main .special-item',
  'main .special-row-card',
  'main .split-vertical-line',
  'main .strip-tile',
  'main .team-card',
  'main .timeline > div',
  'main details',
  'main .polaroid-card',
  'main .bakers-intro',
  'main .diary-tabletop-stage',
  'main .garden-strip',
  'main .reserve-scene-wrap',
].join(', ');

const FOCUS_SELECTORS = [
  '.fx-card',
  '.space-fx-card',
  '.reserve-stage-hover',
  '.reserve-fx-panel',
  '.cafe-map-frame',
  '.timeline > div',
  '.polaroid-card',
  '.card',
  '.rev',
  '.team-card',
].join(', ');

export function useScrollReveal(depsKey = '') {
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const autoTargets = Array.from(document.querySelectorAll(AUTO_SELECTORS));
    autoTargets.forEach((el, idx) => {
      if (!el.classList.contains('reveal')) {
        el.classList.add('reveal');
      }
      const hasDir = DIRECTION_CLASSES.some((c) => el.classList.contains(c));
      if (!hasDir && !el.classList.contains('split-vertical-line')) {
        el.classList.add(DIRECTION_CLASSES[idx % DIRECTION_CLASSES.length]);
      }
    });

    const els = Array.from(document.querySelectorAll('.reveal'));
    const focusEls = Array.from(document.querySelectorAll(FOCUS_SELECTORS));

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      els.forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }

    // Reset visibility on route change / fresh refresh so animations ALWAYS replay cleanly
    els.forEach((el) => el.classList.remove('is-visible'));
    focusEls.forEach((el) => el.classList.remove('in-focus'));

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          } else if (entry.boundingClientRect.top > window.innerHeight * 0.9) {
            entry.target.classList.remove('is-visible');
          }
        });
      },
      { threshold: 0.02, rootMargin: '0px 0px -10px 0px' }
    );

    // Second observer for touch/mobile scroll-activated hover effects:
    // lights up cards with spotlight, shimmer, icon pop, and lift as they pass through view!
    const focusObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-focus');
          } else {
            entry.target.classList.remove('in-focus');
          }
        });
      },
      { threshold: 0.18, rootMargin: '-14% 0px -14% 0px' }
    );

    const raf = requestAnimationFrame(() => {
      els.forEach((el) => revealObserver.observe(el));
      focusEls.forEach((el) => focusObserver.observe(el));
    });

    // Subtle scroll-driven spotlight sweep for cards in view on touch devices
    let sweepRaf = null;
    const isTouchLike =
      window.matchMedia &&
      (window.matchMedia('(hover: none)').matches || window.innerWidth <= 820);

    const updateMobileSpotlight = () => {
      sweepRaf = null;
      if (!isTouchLike) return;
      const vh = window.innerHeight || 720;
      focusEls.forEach((el) => {
        if (!el.classList.contains('in-focus')) return;
        const r = el.getBoundingClientRect();
        const prog = Math.max(0, Math.min(1, 1 - (r.top + r.height / 2) / vh));
        el.style.setProperty('--mx', `${(prog * 100).toFixed(1)}%`);
        el.style.setProperty('--my', `${(35 + Math.sin(prog * Math.PI) * 35).toFixed(1)}%`);
      });
    };

    const onScroll = () => {
      if (isTouchLike && sweepRaf === null) {
        sweepRaf = requestAnimationFrame(updateMobileSpotlight);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      if (sweepRaf !== null) cancelAnimationFrame(sweepRaf);
      window.removeEventListener('scroll', onScroll);
      revealObserver.disconnect();
      focusObserver.disconnect();
    };
  }, [depsKey]);
}
