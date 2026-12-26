import { useEffect } from 'react';

export function useParallax(depsKey = '') {
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = null;

    const update = () => {
      rafId = null;
      const vh = window.innerHeight || 800;
      const scrollY = window.scrollY || 0;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
      const progress = Math.max(0, Math.min(1, scrollY / maxScroll));

      // Global scroll progress & pixel offset for parallax + side rails
      document.documentElement.style.setProperty('--scroll-y', `${scrollY.toFixed(1)}px`);

      // Smooth 4-zone static wallpaper color + matching pattern transition
      const zone =
        progress < 0.24 ? '0' : progress < 0.52 ? '1' : progress < 0.78 ? '2' : '3';
      document.documentElement.setAttribute('data-bg-zone', zone);

      if (prefersReduced) return;

      const nodes = document.querySelectorAll('[data-parallax]');
      nodes.forEach((el) => {
        const speed = parseFloat(el.getAttribute('data-parallax')) || 0;
        if (!speed) return;
        const rect = el.getBoundingClientRect();
        const delta = rect.top + rect.height / 2 - vh / 2;
        const shift = Math.max(-72, Math.min(72, -delta * speed));
        el.style.setProperty('--py', `${shift.toFixed(2)}px`);
      });
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [depsKey]);
}
