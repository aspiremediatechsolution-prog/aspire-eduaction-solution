import { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const INTERACTIVE_SELECTOR = [
  'a',
  'button',
  '[role="button"]',
  'summary',
  'label[for]',
  'select',
  'input[type="submit"]',
  'input[type="button"]',
  'input[type="checkbox"]',
  'input[type="radio"]',
  '.btn',
  '.faq-question',
  '.service-card',
  '.program-card',
  '.deemed-card',
  '.college-card',
].join(', ');

const TEXT_INPUT_SELECTOR =
  'input:not([type="button"]):not([type="submit"]):not([type="checkbox"]):not([type="radio"]), textarea, [contenteditable="true"]';

export function CursorGlow() {
  const reducedMotion = usePrefersReducedMotion();
  const glowRef = useRef(null);
  const ringRef = useRef(null);
  const [pulses, setPulses] = useState([]);

  useEffect(() => {
    if (reducedMotion) {
      return undefined;
    }

    const isCoarseDefault = Boolean(
      window.matchMedia?.('(pointer: coarse)').matches ||
        window.matchMedia?.('(hover: none)').matches
    );

    const target = { x: -500, y: -500 };
    const current = { x: -500, y: -500 };
    let glowVisible = false;
    let ringVisible = false;
    let frameId = 0;
    let touchHideTimer = 0;

    const applyTransforms = () => {
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${current.x}px, ${current.y}px, 0) translate(-50%, -50%)`;
        glowRef.current.style.opacity = glowVisible ? '1' : '0';
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${current.x}px, ${current.y}px, 0) translate(-50%, -50%)`;
        ringRef.current.style.opacity = ringVisible ? '1' : '0';
      }
    };

    const tick = () => {
      current.x += (target.x - current.x) * 0.24;
      current.y += (target.y - current.y) * 0.24;
      applyTransforms();

      if (
        Math.abs(target.x - current.x) > 0.2 ||
        Math.abs(target.y - current.y) > 0.2
      ) {
        frameId = window.requestAnimationFrame(tick);
      } else {
        current.x = target.x;
        current.y = target.y;
        applyTransforms();
        frameId = 0;
      }
    };

    const scheduleTick = () => {
      if (!frameId) {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    const spawnPulse = (x, y, { isTouch = false, isInteractive = false } = {}) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setPulses((prev) => [
        ...prev.slice(-4),
        { id, x, y, isTouch, isInteractive },
      ]);
    };

    const updateTargetState = (eventTarget) => {
      if (!ringRef.current || !(eventTarget instanceof Element)) return false;
      const isText = Boolean(eventTarget.closest(TEXT_INPUT_SELECTOR));
      const isInteractive = !isText && Boolean(eventTarget.closest(INTERACTIVE_SELECTOR));

      ringRef.current.classList.toggle('is-text', isText);
      ringRef.current.classList.toggle('is-interactive', isInteractive);
      return isInteractive;
    };

    const onPointerMove = (event) => {
      if (event.pointerType === 'touch') return;
      if (!glowVisible) {
        current.x = event.clientX;
        current.y = event.clientY;
      }
      target.x = event.clientX;
      target.y = event.clientY;
      glowVisible = true;
      ringVisible = !isCoarseDefault;
      updateTargetState(event.target);
      scheduleTick();
    };

    const onPointerDown = (event) => {
      const isTouch = event.pointerType === 'touch';
      if (!isTouch && event.button !== 0) return;

      const isInteractive =
        event.target instanceof Element &&
        Boolean(event.target.closest(INTERACTIVE_SELECTOR));

      if (isTouch) {
        window.clearTimeout(touchHideTimer);
        current.x = event.clientX;
        current.y = event.clientY;
        target.x = event.clientX;
        target.y = event.clientY;
        glowVisible = true;
        ringVisible = false;
        applyTransforms();
      } else {
        ringRef.current?.classList.add('is-pressed');
      }

      spawnPulse(event.clientX, event.clientY, { isTouch, isInteractive });
    };

    const onPointerUp = (event) => {
      if (event.pointerType === 'touch') {
        window.clearTimeout(touchHideTimer);
        touchHideTimer = window.setTimeout(() => {
          glowVisible = false;
          applyTransforms();
        }, 220);
        return;
      }
      ringRef.current?.classList.remove('is-pressed');
    };

    const onTouchMove = (event) => {
      const touch = event.touches?.[0];
      if (!touch) return;
      window.clearTimeout(touchHideTimer);
      target.x = touch.clientX;
      target.y = touch.clientY;
      if (!glowVisible) {
        current.x = touch.clientX;
        current.y = touch.clientY;
      }
      glowVisible = true;
      ringVisible = false;
      scheduleTick();
    };

    const onTouchEnd = () => {
      window.clearTimeout(touchHideTimer);
      touchHideTimer = window.setTimeout(() => {
        glowVisible = false;
        applyTransforms();
      }, 220);
    };

    const onLeave = () => {
      glowVisible = false;
      ringVisible = false;
      ringRef.current?.classList.remove('is-interactive', 'is-text', 'is-pressed');
      applyTransforms();
    };

    const onEnter = (event) => {
      if (isCoarseDefault) return;
      glowVisible = true;
      ringVisible = true;
      current.x = event.clientX;
      current.y = event.clientY;
      target.x = event.clientX;
      target.y = event.clientY;
      applyTransforms();
    };

    document.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerdown', onPointerDown, { passive: true });
    document.addEventListener('pointerup', onPointerUp, { passive: true });
    document.addEventListener('pointercancel', onTouchEnd, { passive: true });
    document.addEventListener('touchmove', onTouchMove, { passive: true });
    document.addEventListener('touchend', onTouchEnd, { passive: true });
    document.addEventListener('touchcancel', onTouchEnd, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      window.clearTimeout(touchHideTimer);
      document.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('pointerup', onPointerUp);
      document.removeEventListener('pointercancel', onTouchEnd);
      document.removeEventListener('touchmove', onTouchMove);
      document.removeEventListener('touchend', onTouchEnd);
      document.removeEventListener('touchcancel', onTouchEnd);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <>
      <div ref={glowRef} className="cursor-glow" aria-hidden="true" />
      <div ref={ringRef} className="medical-cursor-ring" aria-hidden="true">
        <svg
          className="medical-cursor-reticle"
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle
            cx="20"
            cy="20"
            r="17"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeDasharray="6 4"
            opacity="0.72"
          />
          <path
            d="M20 1.5V6M20 34V38.5M1.5 20H6M34 20H38.5"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      </div>
      {pulses.map((pulse) => (
        <span
          key={pulse.id}
          className={`medical-cursor-pulse${pulse.isTouch ? ' is-touch' : ''}${pulse.isInteractive ? ' is-interactive' : ''}`}
          aria-hidden="true"
          style={{
            transform: `translate3d(${pulse.x}px, ${pulse.y}px, 0) translate(-50%, -50%)`,
          }}
        >
          <span
            className="medical-cursor-pulse-wave"
            onAnimationEnd={() =>
              setPulses((prev) => prev.filter((item) => item.id !== pulse.id))
            }
          />
          {pulse.isTouch && (
            <>
              <span className="medical-touch-ring-inner" />
              <span className="medical-touch-cross" aria-hidden="true">
                <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="10" cy="10" r="9" fill="currentColor" />
                  <rect x="8.6" y="5" width="2.8" height="10" rx="1" fill="#ffffff" />
                  <rect x="5" y="8.6" width="10" height="2.8" rx="1" fill="#ffffff" />
                </svg>
              </span>
            </>
          )}
        </span>
      ))}
    </>
  );
}
