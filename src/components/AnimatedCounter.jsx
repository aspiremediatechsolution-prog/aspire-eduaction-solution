import { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export function AnimatedCounter({ target, suffix = '', decimals = 0 }) {
  const reducedMotion = usePrefersReducedMotion();
  const [value, setValue] = useState(() => (reducedMotion ? target : 0));
  const ref = useRef(null);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (reducedMotion) {
      setValue(target);
      return undefined;
    }

    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setValue(target);
      return undefined;
    }

    let rafId;
    const startAnimation = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;
      const duration = 2200;
      let startTime = null;

      const step = (timestamp) => {
        if (startTime === null) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current =
          decimals > 0
            ? Number((eased * target).toFixed(decimals))
            : Math.floor(eased * target);
        setValue(current);
        if (progress < 1) {
          rafId = window.requestAnimationFrame(step);
        } else {
          setValue(target);
        }
      };

      rafId = window.requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          startAnimation();
          observer.unobserve(el);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [target, decimals, reducedMotion]);

  const formatted = decimals > 0 ? Number(value).toFixed(decimals) : value;

  return (
    <span ref={ref}>
      {formatted}
      {suffix}
    </span>
  );
}
