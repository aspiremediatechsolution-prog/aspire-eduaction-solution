import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { AspireIcon } from '../components/AspireIcon';
import { BtechMbaSection } from '../components/BtechMbaSection';
import { CollegePredictorSection } from '../components/CollegePredictorSection';
import { ContactSection } from '../components/ContactSection';
import { CtaSection } from '../components/CtaSection';
import { FaqAccordion } from '../components/FaqAccordion';
import {
  HeroFloatingMedical3D,
  MedicalCampus3DStrip,
  Scroll3DParallaxBand,
} from '../components/FloatingMedical3D';
import { HomeCollegeShowcase } from '../components/HomeCollegeShowcase';
import { ScrollKineticTicker } from '../components/ScrollKineticTicker';
import { SEO } from '../components/SEO';
import { TestimonialsSlider } from '../components/TestimonialsSlider';
import { TiltCard } from '../components/TiltCard';
import { useEnquiryModal } from '../context/EnquiryModalContext';
import {
  heroStats,
  homeWhyChooseUs,
  processSteps,
  services,
} from '../data/siteData';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function HomePage() {
  useScrollReveal('home');
  const { openEnquiryModal } = useEnquiryModal();
  const [activeStepIdx, setActiveStepIdx] = useState(0);

  const activeStep = processSteps[activeStepIdx] || processSteps[0];

  return (
    <>
      <SEO
        title="Aspire Education Solution | Your Trusted MBBS & NEET PG Admission Partner"
        description="Expert guidance for MBBS and NEET PG (MD/MS/DNB) admissions across India through Merit, Management, NRI, and Sponsored Seats."
        canonical="https://aspireeducationsolution.in/"
      />

      {/* ========== EDITORIAL OBSIDIAN SPLIT HERO ========== */}
      <section className="hero-bento hero-editorial" id="home">
        <div className="hero-editorial-bg" aria-hidden="true" />
        <div className="hero-editorial-gridlines" aria-hidden="true" />
        <div className="hero-editorial-orb hero-editorial-orb--teal" aria-hidden="true" />
        <div className="hero-editorial-orb hero-editorial-orb--amber" aria-hidden="true" />

        <div className="container hero-bento-container hero-editorial-container">
          <div className="hero-bento-grid hero-editorial-grid">
            <div className="hero-bento-left hero-editorial-left">
              <div className="hero-editorial-eyebrow">
                <span className="hero-editorial-pulse" aria-hidden="true" />
                <span>2026&ndash;27 MBBS &amp; NEET PG Advisory</span>
              </div>

              <h1 className="hero-editorial-title">
                Chart Your Future in{' '}
                <span className="hero-editorial-serif">Medicine</span> With Complete Clarity
              </h1>

              <p className="hero-editorial-desc">
                Independent, data-backed admission counselling for Merit, Management, NRI, and
                Sponsored medical seats. Built for families who prefer verified fee sheets over
                guesswork.
              </p>

              <div className="hero-bento-actions hero-editorial-actions">
                <button
                  type="button"
                  className="btn hero-editorial-btn-primary"
                  onClick={() => openEnquiryModal({ program: 'MBBS' })}
                >
                  Book Free Counselling &rarr;
                </button>
                <a href="#predictor-section" className="btn hero-editorial-btn-ghost">
                  Try College Predictor &rarr;
                </a>
              </div>

              <div className="hero-editorial-trust">
                <div className="hero-bento-avatars" aria-hidden="true">
                  <span className="hb-av hb-av-1">A</span>
                  <span className="hb-av hb-av-2">R</span>
                  <span className="hb-av hb-av-3">S</span>
                  <span className="hb-av hb-av-4">P</span>
                </div>
                <div className="hero-editorial-trust-text">
                  <div className="hero-editorial-trust-line">
                    <span className="hb-stars" aria-hidden="true">
                      &#9733;&#9733;&#9733;&#9733;&#9733;
                    </span>
                    <strong>4.9 / 5</strong>
                    <span className="hero-trust-sep" aria-hidden="true">&middot;</span>
                    <span className="hero-editorial-review-link">
                      Trusted by Families
                    </span>
                  </div>
                  <p>1,000+ aspirants guided across UG &amp; PG rounds</p>
                </div>
              </div>
            </div>

            <div className="hero-bento-right hero-editorial-right">
              <HeroFloatingMedical3D />
              <div className="hero-editorial-showcase">
                <div className="hero-editorial-photo hero-editorial-photo--3d aspire-stage-photo">
                  <img
                    src="/images/doctor-student-3d.jpg"
                    alt="3D illustration of smiling Indian doctor and medical student with stethoscope, graduation cap, books, and DNA helix"
                    loading="eager"
                  />
                  <div className="hero-editorial-photo-scrim" aria-hidden="true" />
                  <div className="hero-editorial-photo-top">
                    <span className="hero-editorial-tag">
                      <span className="bento-live-dot" aria-hidden="true" />
                      NEET Range: 213 &ndash; 720+
                    </span>
                    <span className="hero-editorial-seal">
                      <img src="/images/aspire-logo.png" alt="Aspire Education Solution" />
                    </span>
                  </div>
                  <div className="hero-editorial-photo-caption">
                    <span>Advisory Desk</span>
                    <strong>Merit &middot; Management &middot; NRI Mapping</strong>
                  </div>
                </div>

                <div className="hero-editorial-tracks">
                  <Link to="/mbbs" className="hero-track-card hero-track-card--ug">
                    <div className="hero-track-top">
                      <span className="hero-track-kicker">UG Track</span>
                      <span className="hero-track-arrow" aria-hidden="true">&nearr;</span>
                    </div>
                    <strong>MBBS Admissions</strong>
                    <p>200+ Colleges &middot; 58+ Deemed</p>
                  </Link>

                  <Link to="/neet-pg" className="hero-track-card hero-track-card--pg">
                    <div className="hero-track-top">
                      <span className="hero-track-kicker">PG Track</span>
                      <span className="hero-track-arrow" aria-hidden="true">&nearr;</span>
                    </div>
                    <strong>NEET PG (MD / MS)</strong>
                    <p>262+ Centres &middot; DNB Support</p>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="hero-editorial-metrics">
            {heroStats.map((stat, idx) => (
              <div key={stat.label} className="hero-editorial-metric">
                {idx > 0 ? <span className="hero-editorial-metric-sep" aria-hidden="true" /> : null}
                <div>
                  <span className="hero-editorial-metric-num">
                    <AnimatedCounter target={stat.target} suffix={stat.suffix} />
                  </span>
                  <span className="hero-editorial-metric-label">{stat.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== KINETIC SCROLL-LINKED HIGHLIGHTS RIBBON ========== */}
      <ScrollKineticTicker />

      {/* ========== MOVING 3D DOCTOR & STUDENT EMOJI STRIP ========== */}
      <MedicalCampus3DStrip />

      {/* ========== PROGRAMS (MBBS & NEET PG) ========== */}
      <section className="section section-alt" id="programs-section">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-badge">Academic Pathways</span>
            <h2>
              Focused <span className="gradient-text">MBBS &amp; NEET PG</span> Advisory
            </h2>
            <p>Tailored seat mapping for both undergraduate MBBS entrants and postgraduate MD/MS/DNB doctors</p>
          </div>
          <div className="programs-grid stagger">
            <div className="program-card program-card--ug reveal">
              <span className="program-card-badge">Undergraduate Track</span>
              <h3>MBBS Admissions Across India</h3>
              <p>
                Structured NEET UG counselling covering Government, Private, and 58+ Deemed
                Universities across Merit, Management, NRI, and Sponsored seats.
              </p>
              <ul className="program-highlights">
                <li>
                  <span aria-hidden="true">&#10004;</span> MCC &amp; State Counselling
                </li>
                <li>
                  <span aria-hidden="true">&#10004;</span> 58+ Deemed Universities
                </li>
                <li>
                  <span aria-hidden="true">&#10004;</span> Management &amp; NRI Quota
                </li>
                <li>
                  <span aria-hidden="true">&#10004;</span> Budget &amp; Bond Mapping
                </li>
              </ul>
              <div className="program-card-actions">
                <Link to="/mbbs" className="btn btn-primary">
                  Explore MBBS Page &#8594;
                </Link>
              </div>
            </div>

            <div className="program-card program-card--pg reveal">
              <span className="program-card-badge">PG Medical Admission</span>
              <h3>NEET PG (MD / MS / DNB)</h3>
              <p>
                Strategic NEET PG counselling for clinical and para-clinical branches across 50% AIQ,
                Deemed Universities, DNB hospitals, and State PG quotas.
              </p>
              <ul className="program-highlights">
                <li>
                  <span aria-hidden="true">&#10004;</span> MD, MS &amp; DNB Tracks
                </li>
                <li>
                  <span aria-hidden="true">&#10004;</span> Stipend &amp; Bond Audit
                </li>
                <li>
                  <span aria-hidden="true">&#10004;</span> Round 1 to Stray Vacancy
                </li>
                <li>
                  <span aria-hidden="true">&#10004;</span> PG NRI &amp; Institutional Seats
                </li>
              </ul>
              <div className="program-card-actions">
                <Link to="/neet-pg" className="btn btn-gold">
                  Explore NEET PG Page &#8594;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== NEW: INTERACTIVE COLLEGE PREDICTOR & BUDGET PLANNER ========== */}
      <CollegePredictorSection />

      {/* ========== SCROLL-ANIMATED 3D MEDICAL HIGHLIGHTS ========== */}
      <Scroll3DParallaxBand variant="home" />

      {/* ========== FEATURED MBBS & NEET PG COLLEGES ========== */}
      <HomeCollegeShowcase />

      {/* ========== INDIA B.TECH & MBA ADMISSIONS HUB ========== */}
      <BtechMbaSection />

      {/* ========== SERVICES ========== */}
      <section className="section section-alt" id="services-section">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-badge">Advisory Suite</span>
            <h2>
              How We <span className="gradient-text">Support Your Seat</span>
            </h2>
            <p>Clear fee research, disciplined choice locking, and reliable paperwork help</p>
          </div>
          <div className="services-grid services-bento-grid stagger">
            {services.map((service) => (
              <TiltCard key={service.title} className="service-card tilt reveal">
                <div className="service-icon" aria-hidden="true">
                  <AspireIcon name={service.icon} size={24} />
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <button
                  type="button"
                  className="service-link service-link-btn"
                  onClick={() => openEnquiryModal()}
                >
                  Learn More &#8594;
                </button>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* ========== ABOUT SECTION ========== */}
      <section className="section about-section" id="about-section">
        <div className="container">
          <div className="about-grid">
            <div className="about-image-wrapper about-image-3d reveal-left">
              <span className="about-floating-emoji" aria-hidden="true">🩺</span>
              <img
                src="/images/medical-kit-3d.jpg"
                alt="3D illustration of MBBS and NEET PG study kit with graduation cap, stethoscope, DNA helix, and microscope"
                loading="lazy"
              />
              <div className="experience-badge">
                <span className="num">10+</span>
                <span className="txt">Years Exp</span>
              </div>
            </div>
            <div className="about-text reveal-right">
              <span className="about-subtitle">
                <span aria-hidden="true">&#9733;</span> Our Approach
              </span>
              <h2>
                Honest Guidance for <span className="gradient-text">Every Medical Seat</span>
              </h2>
              <p>
                Aspire Education Solution was built to give students and parents calm, factual
                direction through India&apos;s fast-moving medical counselling cycles. No exaggerated
                claims&mdash;just verified fee structures and realistic shortlists.
              </p>
              <p>
                Our advisors monitor deemed university updates, state eligibility norms, and bond
                rules closely across 200+ partner campuses so every family chooses with full
                confidence.
              </p>
              <div className="about-features stagger">
                <div className="about-feature reveal">
                  <div className="icon" aria-hidden="true">
                    &#10004;
                  </div>
                  <span>
                    <AnimatedCounter target={1000} suffix="+" /> Students Guided
                  </span>
                </div>
                <div className="about-feature reveal">
                  <div className="icon" aria-hidden="true">
                    &#10004;
                  </div>
                  <span>
                    <AnimatedCounter target={200} suffix="+" /> College Partners
                  </span>
                </div>
                <div className="about-feature reveal">
                  <div className="icon" aria-hidden="true">
                    &#10004;
                  </div>
                  <span>
                    <AnimatedCounter target={95} suffix="%" /> Success Rate
                  </span>
                </div>
                <div className="about-feature reveal">
                  <div className="icon" aria-hidden="true">
                    &#10004;
                  </div>
                  <span>24&times;7 Student Support</span>
                </div>
              </div>
              <Link to="/about" className="btn btn-primary" style={{ marginTop: '32px' }}>
                Learn More About Us &#8594;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ========== INTERACTIVE 6-STEP ADMISSION ROADMAP ========== */}
      <section className="section section-alt" id="process-section">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-badge">The Journey</span>
            <h2>
              Six-Step <span className="gradient-text">Seat Roadmap</span>
            </h2>
            <p>A calm, transparent sequence from first consultation to final campus reporting</p>
          </div>

          <div className="roadmap-stepper reveal">
            <div className="roadmap-tabs" role="tablist" aria-label="6-step admission roadmap">
              {processSteps.map((item, idx) => {
                const isActive = idx === activeStepIdx;
                return (
                  <button
                    key={item.step}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`roadmap-tab-btn${isActive ? ' active' : ''}`}
                    onClick={() => setActiveStepIdx(idx)}
                  >
                    <span className="roadmap-tab-num">0{item.step}</span>
                    <span className="roadmap-tab-title">{item.title}</span>
                  </button>
                );
              })}
            </div>

            <div className="roadmap-spotlight-card" role="tabpanel">
              <div className="roadmap-spotlight-left">
                <span className="roadmap-stage-badge">
                  Step 0{activeStep.step} of 0{processSteps.length}
                </span>
                <h3>{activeStep.title}</h3>
                <p>{activeStep.description}</p>
                <div className="roadmap-spotlight-actions">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => openEnquiryModal()}
                  >
                    Start Step 0{activeStep.step} Free &rarr;
                  </button>
                  <button
                    type="button"
                    className="roadmap-next-btn"
                    onClick={() => setActiveStepIdx((prev) => (prev + 1) % processSteps.length)}
                  >
                    Next Step &rarr;
                  </button>
                </div>
              </div>

              <div className="roadmap-overview-grid">
                {processSteps.map((item, idx) => (
                  <button
                    key={item.step}
                    type="button"
                    className={`roadmap-mini-card${idx === activeStepIdx ? ' active' : ''}`}
                    onClick={() => setActiveStepIdx(idx)}
                  >
                    <span className="roadmap-mini-num">0{item.step}</span>
                    <strong>{item.title}</strong>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== WHY CHOOSE US ========== */}
      <section className="section" id="why-section">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-badge">Our Edge</span>
            <h2>
              Why Families Pick <span className="gradient-text">Aspire Education Solution</span>
            </h2>
            <p>Straightforward advice designed around real scores, real fees, and real outcomes</p>
          </div>
          <div className="why-grid stagger">
            {homeWhyChooseUs.map((item) => (
              <div key={item.title} className="why-card reveal">
                <div className="why-icon" aria-hidden="true">
                  <span>
                    <AspireIcon name={item.icon} size={24} />
                  </span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== TESTIMONIALS ========== */}
      <TestimonialsSlider />

      {/* ========== FAQ ========== */}
      <FaqAccordion />

      {/* ========== CTA ========== */}
      <CtaSection />

      {/* ========== CONTACT ========== */}
      <ContactSection />
    </>
  );
}
