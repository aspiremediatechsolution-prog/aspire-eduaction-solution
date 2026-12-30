import { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const TICKER_ITEMS = [
  '1000+ Students Guided',
  '200+ Partner Medical Colleges',
  '58+ Deemed Universities',
  '262+ NEET PG Centres',
  '95% Admission Success Rate',
  'Merit, Management & NRI Quotas',
  '10+ Years of Trusted Guidance',
  '4.9 / 5 Student Rating',
];

export function ScrollKineticTicker() {
  const reducedMotion = usePrefersReducedMotion();
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reducedMotion) setPaused(true);
  }, [reducedMotion]);

  const renderSet = (keyPrefix, hidden = false) => (
    <div className="kinetic-ticker-group" aria-hidden={hidden || undefined}>
      {TICKER_ITEMS.map((item) => (
        <span key={`${keyPrefix}-${item}`} className="kinetic-ticker-item">
          <span className="kinetic-ticker-diamond" aria-hidden="true" />
          <span>{item}</span>
        </span>
      ))}
    </div>
  );

  return (
    <div
      className={`kinetic-ticker${paused ? ' is-paused' : ''}`}
      role="region"
      aria-label="Aspire Education highlights"
    >
      <div className="kinetic-ticker-parallax">
        <div className="kinetic-ticker-viewport">
          <div className="kinetic-ticker-track">
            {renderSet('a', false)}
            {renderSet('b', true)}
          </div>
        </div>
      </div>

      {!reducedMotion ? (
        <button
          type="button"
          className="kinetic-ticker-toggle"
          onClick={() => setPaused((prev) => !prev)}
          aria-label={paused ? 'Play highlights ticker' : 'Pause highlights ticker'}
          title={paused ? 'Play ticker' : 'Pause ticker'}
        >
          {paused ? (
            <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
              <path d="M2.5 1.7L10 6L2.5 10.3V1.7Z" />
            </svg>
          ) : (
            <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
              <rect x="2.5" y="1.8" width="2.4" height="8.4" rx="0.8" />
              <rect x="7.1" y="1.8" width="2.4" height="8.4" rx="0.8" />
            </svg>
          )}
        </button>
      ) : null}
    </div>
  );
}
