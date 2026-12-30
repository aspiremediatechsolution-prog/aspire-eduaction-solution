import { useCallback, useEffect, useRef, useState } from 'react';
import { testimonials } from '../data/siteData';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export function TestimonialsSlider() {
  const total = testimonials.length;
  const reducedMotion = usePrefersReducedMotion();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(() => reducedMotion);
  const [statusMessage, setStatusMessage] = useState('');
  const touchStartX = useRef(0);

  useEffect(() => {
    if (reducedMotion) {
      setIsPaused(true);
    }
  }, [reducedMotion]);

  const goToSlide = useCallback(
    (nextIdx, announce = false) => {
      const normalized = ((nextIdx % total) + total) % total;
      setCurrentIndex(normalized);
      if (announce) {
        setStatusMessage(`Testimonial ${normalized + 1} of ${total}`);
      }
    },
    [total]
  );

  useEffect(() => {
    if (isPaused || reducedMotion) return undefined;
    const timer = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % total);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [isPaused, reducedMotion, total]);

  const handleTouchStart = (event) => {
    touchStartX.current = event.changedTouches[0].screenX;
  };

  const handleTouchEnd = (event) => {
    const diff = touchStartX.current - event.changedTouches[0].screenX;
    if (Math.abs(diff) > 50) {
      goToSlide(diff > 0 ? currentIndex + 1 : currentIndex - 1, true);
    }
  };

  return (
    <section className="section section-alt" id="testimonials-section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-badge">Testimonials</span>
          <h2>
            What Our <span className="gradient-text">Students Say</span>
          </h2>
          <p>Hear from students who achieved their MBBS dreams with us</p>
        </div>

        <div className="testimonials-split-grid">
          <aside className="reviews-summary-card reveal-left" aria-label="Student rating summary">
            <div className="reviews-summary-top">
              <img
                src="/images/aspire-logo.png"
                alt="Aspire Education Solution"
                className="reviews-summary-logo"
              />
              <div>
                <span className="reviews-summary-eyebrow">Verified Student Trust</span>
                <h3>Student Feedback Rating</h3>
              </div>
            </div>

            <div className="reviews-score-hero">
              <strong>4.9</strong>
              <div>
                <div className="reviews-score-stars" aria-label="4.9 out of 5 stars">
                  &#9733;&#9733;&#9733;&#9733;&#9733;
                </div>
                <span>Based on 1000+ guided families</span>
              </div>
            </div>

            <div className="reviews-bars" aria-hidden="true">
              <div className="reviews-bar-row">
                <span>5&#9733;</span>
                <div className="reviews-bar-track">
                  <div className="reviews-bar-fill" style={{ width: '94%' }} />
                </div>
                <span>94%</span>
              </div>
              <div className="reviews-bar-row">
                <span>4&#9733;</span>
                <div className="reviews-bar-track">
                  <div className="reviews-bar-fill" style={{ width: '6%' }} />
                </div>
                <span>6%</span>
              </div>
            </div>
          </aside>

          <div
            className="testimonials-wrapper reveal-scale"
            role="region"
            aria-roledescription="carousel"
            aria-label="Student testimonials"
          >
            <div
              className="testimonials-slider"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              {testimonials.map((item, idx) => (
                <div
                  key={item.name}
                  className="testimonial-card"
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${idx + 1} of ${total}`}
                >
                  <div className="testimonial-inner">
                    <div className="testimonial-stars" aria-label="5 out of 5 stars">
                      &#9733;&#9733;&#9733;&#9733;&#9733;
                    </div>
                    <p className="testimonial-text">{item.text}</p>
                    <h4 className="testimonial-name">{item.name}</h4>
                    <p className="testimonial-college">{item.college}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="testimonials-controls-row">
              <div className="testimonials-controls">
                <button
                  type="button"
                  className="testimonial-prev"
                  aria-label="Previous testimonial"
                  onClick={() => goToSlide(currentIndex - 1, true)}
                >
                  &#10094;
                </button>
                <button
                  type="button"
                  className="testimonial-next"
                  aria-label="Next testimonial"
                  onClick={() => goToSlide(currentIndex + 1, true)}
                >
                  &#10095;
                </button>
              </div>

              <nav className="testimonials-dots" aria-label="Choose a testimonial">
                {testimonials.map((item, idx) => (
                  <button
                    key={item.name}
                    type="button"
                    className={`dot${idx === currentIndex ? ' active' : ''}`}
                    aria-label={`Go to testimonial ${idx + 1}: ${item.name}`}
                    aria-current={idx === currentIndex ? 'true' : undefined}
                    onClick={() => goToSlide(idx, true)}
                  />
                ))}
              </nav>

              <button
                type="button"
                className="carousel-pause-btn carousel-pause-btn-light"
                onClick={() => setIsPaused((prev) => !prev)}
              >
                {isPaused ? 'Play' : 'Pause'}
              </button>
            </div>

            <p className="visually-hidden" role="status" aria-live="polite">
              {statusMessage}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
