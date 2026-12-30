import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

/**
 * Global scroll-motion coordinator.
 * - Exposes smooth `--scroll-y`, `--scroll-progress`, and damped `--scroll-skew`
 *   CSS custom properties on `:root` for continuous scroll-linked choreography.
 * - Updates `--section-p` (0 → 1 viewport progress) on major sections only when
 *   CSS Scroll-Driven Animations are unsupported (progressive fallback).
 */
export function ScrollMotionEngine() {
  const { pathname } = useLocation();
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const root = document.documentElement;
    if (reducedMotion) {
      root.style.setProperty('--scroll-y', '0');
      root.style.setProperty('--scroll-progress', '0');
      root.style.setProperty('--scroll-skew', '0deg');
      root.classList.remove('is-scrolling', 'scroll-dir-down', 'scroll-dir-up');
      root.classList.add('reduced-motion');
      return undefined;
    }

    root.classList.remove('reduced-motion');

    const supportsViewTimeline =
      typeof CSS !== 'undefined' &&
      CSS.supports('(animation-timeline: view()) and (animation-range: entry)');

    let lastY = window.scrollY;
    let smoothedVel = 0;
    let rafId = 0;
    let settleTimer = 0;
    const activeSections = new Set();

    let observer = null;
    if (!supportsViewTimeline && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              activeSections.add(entry.target);
            } else {
              activeSections.delete(entry.target);
            }
          });
        },
        { rootMargin: '120px 0px 120px 0px', threshold: 0 }
      );
      document.querySelectorAll('main > section').forEach((sec) => observer.observe(sec));
    }

    const applyFrame = () => {
      rafId = 0;
      const y = window.scrollY;
      const vh = window.innerHeight || 1;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
      const progress = Math.min(1, Math.max(0, y / maxScroll));

      const delta = y - lastY;
      lastY = y;

      // Damped velocity for subtle ribbon / floating element drift
      smoothedVel = smoothedVel * 0.72 + Math.max(-40, Math.min(40, delta)) * 0.28;
      const skewDeg = Math.max(-3.2, Math.min(3.2, smoothedVel * -0.07));

      root.style.setProperty('--scroll-y', String(Math.round(y * 10) / 10));
      root.style.setProperty('--scroll-progress', progress.toFixed(4));
      root.style.setProperty('--scroll-skew', `${skewDeg.toFixed(2)}deg`);

      if (delta > 1.5) {
        root.classList.add('scroll-dir-down');
        root.classList.remove('scroll-dir-up');
      } else if (delta < -1.5) {
        root.classList.add('scroll-dir-up');
        root.classList.remove('scroll-dir-down');
      }

      // Fallback section progress for browsers without native animation-timeline: view()
      if (!supportsViewTimeline) {
        activeSections.forEach((sec) => {
          const rect = sec.getBoundingClientRect();
          const p = Math.min(1, Math.max(0, (vh - rect.top) / (vh + rect.height)));
          sec.style.setProperty('--section-p', p.toFixed(3));
        });
      }

      // Keep settling smoothly toward 0 skew when scrolling stops
      if (Math.abs(smoothedVel) > 0.25) {
        rafId = window.requestAnimationFrame(applyFrame);
      } else {
        smoothedVel = 0;
        root.style.setProperty('--scroll-skew', '0deg');
      }
    };

    const onScroll = () => {
      root.classList.add('is-scrolling');
      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(() => {
        root.classList.remove('is-scrolling');
      }, 180);

      if (!rafId) {
        rafId = window.requestAnimationFrame(applyFrame);
      }
    };

    applyFrame();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.clearTimeout(settleTimer);
      observer?.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [pathname, reducedMotion]);

  return null;
}
