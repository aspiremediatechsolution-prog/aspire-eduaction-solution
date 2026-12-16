import { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export function LoadingScreen() {
  const reducedMotion = usePrefersReducedMotion();
  const [hidden, setHidden] = useState(reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setHidden(true);
      return undefined;
    }

    const hide = () => setHidden(true);
    let loadTimer;
    const onLoad = () => {
      loadTimer = window.setTimeout(hide, 700);
    };

    if (document.readyState === 'complete') {
      loadTimer = window.setTimeout(hide, 700);
    } else {
      window.addEventListener('load', onLoad, { once: true });
    }

    const fallbackTimer = window.setTimeout(hide, 2500);

    return () => {
      window.removeEventListener('load', onLoad);
      window.clearTimeout(loadTimer);
      window.clearTimeout(fallbackTimer);
    };
  }, [reducedMotion]);

  return (
    <div className={`loading-screen${hidden ? ' hidden' : ''}`} aria-hidden="true">
      <div className="loader">
        <video className="loader-video" autoPlay loop muted playsInline>
          <source src="/images/loader.webm" type="video/webm" />
        </video>
      </div>
    </div>
  );
}
