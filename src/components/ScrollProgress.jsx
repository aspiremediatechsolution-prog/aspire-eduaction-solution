import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export function ScrollProgress() {
  const barRef = useRef(null);
  const dotRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return undefined;

    const supportsScrollTimeline =
      typeof CSS !== 'undefined' &&
      CSS.supports('(animation-timeline: scroll()) and (animation-range: 0% 100%)');

    // Always drive the glowing head dot & fallback scaleX via rAF on scroll
    let rafId = 0;
    const update = () => {
      rafId = 0;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;

      if (!supportsScrollTimeline || reducedMotion) {
        bar.style.transform = `scaleX(${ratio})`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${ratio * 100}vw, -50%, 0) translateX(-50%)`;
        dotRef.current.style.opacity = ratio > 0.008 && ratio < 0.998 ? '1' : '0';
      }
    };

    const schedule = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [reducedMotion]);

  return (
    <div className="scroll-progress-wrap" aria-hidden="true">
      <div ref={barRef} className="scroll-progress scroll-progress--gpu" />
      {!reducedMotion ? <div ref={dotRef} className="scroll-progress-head" /> : null}
    </div>
  );
}
