import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { collegeRegions, deemedColleges } from '../data/deemedColleges';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const ITEMS_PER_SLIDE = 8;
const GRID_INITIAL_COUNT = 12;

export function DeemedCarousel() {
  const { pathname } = useLocation();
  const reducedMotion = usePrefersReducedMotion();

  const [selectedRegion, setSelectedRegion] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('carousel'); // 'carousel' | 'grid'
  const [showAllInGrid, setShowAllInGrid] = useState(false);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(() => reducedMotion);
  const [isInteracting, setIsInteracting] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [activeCollege, setActiveCollege] = useState(null);

  const touchStartX = useRef(0);
  const dialogRef = useRef(null);
  const lastTriggerRef = useRef(null);

  const regionCounts = useMemo(() => {
    const counts = { All: deemedColleges.length };
    for (const college of deemedColleges) {
      counts[college.region] = (counts[college.region] || 0) + 1;
    }
    return counts;
  }, []);

  const filteredColleges = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return deemedColleges.filter((college) => {
      const matchesRegion = selectedRegion === 'All' || college.region === selectedRegion;
      if (!matchesRegion) return false;
      if (!q) return true;
      return (
        college.name.toLowerCase().includes(q) ||
        college.location.toLowerCase().includes(q) ||
        college.state.toLowerCase().includes(q)
      );
    });
  }, [selectedRegion, searchQuery]);

  const slides = useMemo(() => {
    const chunks = [];
    for (let i = 0; i < filteredColleges.length; i += ITEMS_PER_SLIDE) {
      chunks.push(filteredColleges.slice(i, i + ITEMS_PER_SLIDE));
    }
    return chunks;
  }, [filteredColleges]);

  const totalSlides = slides.length;

  useEffect(() => {
    setCurrentIndex(0);
    setShowAllInGrid(false);
  }, [selectedRegion, searchQuery]);

  useEffect(() => {
    if (reducedMotion) {
      setIsPaused(true);
    }
  }, [reducedMotion]);

  const goToSlide = useCallback(
    (nextIdx, announce = false) => {
      if (totalSlides === 0) return;
      const normalized = ((nextIdx % totalSlides) + totalSlides) % totalSlides;
      setCurrentIndex(normalized);
      if (announce) {
        setStatusMessage(`Slide ${normalized + 1} of ${totalSlides}`);
      }
    },
    [totalSlides]
  );

  useEffect(() => {
    if (
      viewMode !== 'carousel' ||
      totalSlides <= 1 ||
      isPaused ||
      isInteracting ||
      activeCollege ||
      reducedMotion
    ) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % totalSlides);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [viewMode, totalSlides, isPaused, isInteracting, activeCollege, reducedMotion]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    if (activeCollege) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
    return undefined;
  }, [activeCollege]);

  const openCollegeModal = (college, event) => {
    lastTriggerRef.current = event.currentTarget;
    setActiveCollege(college);
  };

  const closeCollegeModal = () => {
    setActiveCollege(null);
    window.requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  };

  const handleTouchStart = (event) => {
    touchStartX.current = event.changedTouches[0].screenX;
  };

  const handleTouchEnd = (event) => {
    const diff = touchStartX.current - event.changedTouches[0].screenX;
    if (Math.abs(diff) > 50) {
      goToSlide(diff > 0 ? currentIndex + 1 : currentIndex - 1, true);
    }
  };

  const resetFilters = () => {
    setSelectedRegion('All');
    setSearchQuery('');
  };

  const contactTarget = pathname === '/mbbs' ? '/mbbs#contact-section' : '/#contact-section';
  const progressPercent = totalSlides > 0 ? ((currentIndex + 1) / totalSlides) * 100 : 0;

  const gridItems = showAllInGrid
    ? filteredColleges
    : filteredColleges.slice(0, GRID_INITIAL_COUNT);

  const renderCollegeCard = (college) => (
    <article key={college.rank} className="deemed-cell">
      <div className="d-glow" aria-hidden="true" />
      <div className="d-card">
        <div className="d-card-top">
          <span className="d-rank">#{college.rank}</span>
          <span className="d-state-pill">{college.state}</span>
          <img src={college.image} alt={college.alt} loading="lazy" />
          <div className="d-card-overlay" aria-hidden="true" />
          <div className="d-card-shine" aria-hidden="true" />
        </div>
        <div className="d-card-bot">
          <div className="d-card-tags">
            <span className="d-tag-nmc">NMC Recognized</span>
            <span className="d-tag-course">MBBS</span>
          </div>
          <h4>{college.name}</h4>
          <p className="d-card-location">
            <span aria-hidden="true">&#128205;</span> {college.location}
          </p>
          <p className="d-card-desc">{college.description}</p>
          <div className="d-card-actions">
            <button
              type="button"
              className="d-card-btn-details"
              onClick={(event) => openCollegeModal(college, event)}
            >
              View Details
            </button>
            <Link to={contactTarget} className="d-card-btn-enquire">
              Enquire &#8594;
            </Link>
          </div>
        </div>
      </div>
    </article>
  );

  return (
    <section
      className="deemed-section"
      id="deemed-universities-section"
      aria-roledescription={viewMode === 'carousel' ? 'carousel' : undefined}
      aria-label="Top Deemed Medical Universities"
    >
      <div className="deemed-section-bg" />
      <div className="deemed-section-particles" aria-hidden="true">
        <div className="d-particle d-p1" />
        <div className="d-particle d-p2" />
        <div className="d-particle d-p3" />
        <div className="d-particle d-p4" />
        <div className="d-particle d-p5" />
      </div>
      <div className="deemed-section-grid-overlay" aria-hidden="true" />

      <div className="container">
        <div className="deemed-header reveal">
          <span className="deemed-badge">
            <span className="deemed-badge-dot" aria-hidden="true" />
            {deemedColleges.length} NMC-Recognized Deemed Colleges
          </span>
          <h2 className="deemed-title">
            Top Deemed <span className="deemed-gradient-text">Medical Universities</span>
          </h2>
          <p className="deemed-subtitle">
            Search, filter by state, and explore India&apos;s top deemed medical universities for
            MBBS admission
          </p>

          <div className="pg-summary-strip">
            <div className="pg-summary-chip">
              <strong>58+</strong>
              <span>Deemed Colleges</span>
            </div>
            <div className="pg-summary-chip">
              <strong>14+</strong>
              <span>States &amp; UTs</span>
            </div>
            <div className="pg-summary-chip">
              <strong>NMC</strong>
              <span>Approved Seats</span>
            </div>
            <div className="pg-summary-chip">
              <strong>Merit / Mgmt</strong>
              <span>&amp; NRI Quota</span>
            </div>
          </div>
        </div>

        {/* Search, State Filters & View Toggle */}
        <div className="deemed-toolbar deemed-toolbar-glass">
          <div className="deemed-toolbar-top">
            <search className="deemed-search-box">
              <label htmlFor="deemed-college-search" className="visually-hidden">
                Search medical colleges by name, city, or state
              </label>
              <span className="deemed-search-icon" aria-hidden="true">
                &#128269;
              </span>
              <input
                id="deemed-college-search"
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search college, city, or state..."
                className="deemed-search-input"
              />
              {searchQuery ? (
                <button
                  type="button"
                  className="deemed-search-clear"
                  aria-label="Clear search"
                  onClick={() => setSearchQuery('')}
                >
                  &times;
                </button>
              ) : null}
            </search>

            <div className="deemed-toolbar-right">
              <span className="deemed-result-count">
                Showing <strong>{filteredColleges.length}</strong> of {deemedColleges.length}
              </span>
              <div className="deemed-view-toggle" role="group" aria-label="Layout view">
                <button
                  type="button"
                  className={`deemed-view-btn${viewMode === 'carousel' ? ' active' : ''}`}
                  aria-pressed={viewMode === 'carousel'}
                  onClick={() => setViewMode('carousel')}
                >
                  Carousel
                </button>
                <button
                  type="button"
                  className={`deemed-view-btn${viewMode === 'grid' ? ' active' : ''}`}
                  aria-pressed={viewMode === 'grid'}
                  onClick={() => setViewMode('grid')}
                >
                  All Grid
                </button>
              </div>
            </div>
          </div>

          <div className="deemed-filter-pills" role="group" aria-label="Filter colleges by state">
            {collegeRegions.map((region) => (
              <button
                key={region}
                type="button"
                className={`deemed-filter-pill${selectedRegion === region ? ' active' : ''}`}
                aria-pressed={selectedRegion === region}
                onClick={() => setSelectedRegion(region)}
              >
                <span>{region}</span>
                <span className="deemed-pill-count">{regionCounts[region] || 0}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Empty State */}
        {filteredColleges.length === 0 ? (
          <div className="deemed-empty-state">
            <p>
              No medical colleges matched &ldquo;{searchQuery}&rdquo; in {selectedRegion}.
            </p>
            <button type="button" className="btn btn-gold" onClick={resetFilters}>
              Show All {deemedColleges.length} Colleges
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          <>
            <div className="deemed-grid-all">{gridItems.map(renderCollegeCard)}</div>
            {filteredColleges.length > GRID_INITIAL_COUNT ? (
              <div className="deemed-grid-more-wrap">
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => setShowAllInGrid((prev) => !prev)}
                >
                  {showAllInGrid
                    ? `Show Fewer (${GRID_INITIAL_COUNT})`
                    : `View All ${filteredColleges.length} Colleges`}
                </button>
              </div>
            ) : null}
          </>
        ) : (
          <>
            <div
              className="deemed-stage"
              onMouseEnter={() => setIsInteracting(true)}
              onMouseLeave={() => setIsInteracting(false)}
              onFocus={() => setIsInteracting(true)}
              onBlur={() => setIsInteracting(false)}
            >
              {totalSlides > 1 ? (
                <button
                  type="button"
                  className="deemed-arrow deemed-prev"
                  aria-label="Previous slide"
                  onClick={() => goToSlide(currentIndex - 1, true)}
                >
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="15 18 9 12 15 6" />
                  </svg>
                </button>
              ) : null}

              <div className="deemed-viewport">
                <div
                  className="deemed-track"
                  id="deemedCarouselTrack"
                  role="group"
                  aria-label="University slides"
                  style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                  onTouchStart={handleTouchStart}
                  onTouchEnd={handleTouchEnd}
                >
                  {slides.map((group, slideIdx) => (
                    <div
                      key={`${selectedRegion}-${slideIdx}`}
                      className="deemed-slide"
                      role="group"
                      aria-roledescription="slide"
                      aria-label={`${slideIdx + 1} of ${totalSlides}`}
                    >
                      {group.map(renderCollegeCard)}
                    </div>
                  ))}
                </div>
              </div>

              {totalSlides > 1 ? (
                <button
                  type="button"
                  className="deemed-arrow deemed-next"
                  aria-label="Next slide"
                  onClick={() => goToSlide(currentIndex + 1, true)}
                >
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </button>
              ) : null}
            </div>

            {totalSlides > 1 ? (
              <div className="deemed-footer">
                <div className="deemed-page-dots" role="group" aria-label="Choose slide">
                  {slides.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      className={`deemed-page-dot${idx === currentIndex ? ' active' : ''}`}
                      aria-label={`Go to slide ${idx + 1}`}
                      aria-current={idx === currentIndex ? 'true' : undefined}
                      onClick={() => goToSlide(idx, true)}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </button>
                  ))}
                </div>

                <div className="deemed-footer-meta">
                  <div className="deemed-progress" aria-hidden="true">
                    <div
                      className="deemed-progress-bar"
                      id="deemedProgress"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                  <div className="deemed-counter" aria-hidden="true">
                    <span id="deemedCurrent">{String(currentIndex + 1).padStart(2, '0')}</span> /{' '}
                    <span id="deemedTotal">{String(totalSlides).padStart(2, '0')}</span>
                  </div>
                  <button
                    type="button"
                    className="carousel-pause-btn"
                    onClick={() => setIsPaused((prev) => !prev)}
                  >
                    {isPaused ? 'Play' : 'Pause'}
                  </button>
                </div>
              </div>
            ) : null}
          </>
        )}

        <p className="visually-hidden" role="status" aria-live="polite">
          {statusMessage}
        </p>
      </div>

      {/* Native Accessible Quick-View Modal */}
      <dialog
        ref={dialogRef}
        className="college-detail-dialog"
        aria-labelledby="college-dialog-title"
        onCancel={(event) => {
          event.preventDefault();
          closeCollegeModal();
        }}
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            closeCollegeModal();
          }
        }}
      >
        {activeCollege ? (
          <div className="college-dialog-card">
            <button
              type="button"
              className="college-dialog-close"
              aria-label="Close college details"
              onClick={closeCollegeModal}
            >
              &times;
            </button>
            <div className="college-dialog-media">
              <img src={activeCollege.image} alt={activeCollege.alt} />
              <span className="d-rank">#{activeCollege.rank}</span>
              <span className="d-state-pill">{activeCollege.state}</span>
            </div>
            <div className="college-dialog-body">
              <h3 id="college-dialog-title">{activeCollege.name}</h3>
              <p className="college-dialog-location">
                <span aria-hidden="true">&#128205;</span> {activeCollege.location}
              </p>
              <p className="college-dialog-desc">{activeCollege.description}</p>
              <div className="college-dialog-actions">
                <Link
                  to={contactTarget}
                  className="btn btn-gold"
                  onClick={() => setActiveCollege(null)}
                >
                  Enquire for Admission &#8594;
                </Link>
                <button type="button" className="college-dialog-close-btn" onClick={closeCollegeModal}>
                  Close
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </dialog>
    </section>
  );
}
