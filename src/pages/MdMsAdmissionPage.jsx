import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { ContactSection } from '../components/ContactSection';
import {
  HeroFloatingMedical3D,
  Scroll3DParallaxBand,
} from '../components/FloatingMedical3D';
import { CtaSection } from '../components/CtaSection';
import { FaqAccordion } from '../components/FaqAccordion';
import { SEO } from '../components/SEO';
import {
  mdMsDegreeComparisons,
  mdMsFaqs,
  mdMsFilterTabs,
  mdMsHeroStats,
  mdMsKeyFacts,
  mdMsMockPills,
  mdMsQuickLinks,
  mdMsSeatMatrixRows,
  mdMsSpecialisations,
  mdMsStrategySteps,
} from '../data/mdMsData';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function MdMsAdmissionPage() {
  useScrollReveal('md-ms-admission');
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleSpecialisations =
    activeFilter === 'all'
      ? mdMsSpecialisations
      : mdMsSpecialisations.filter((spec) => spec.categories.includes(activeFilter));

  const handleQuickPillClick = (filter) => {
    if (filter) {
      setActiveFilter(filter);
    }
  };

  return (
    <>
      <SEO
        title="NEET PG 2026 — MD & MS Admission Guide | Aspire Education Solution"
        description="NEET PG 2026 MD & MS Admission Guide by Aspire Education Solution. Expert guidance on branch selection, closing cutoffs, management quota seats, and counselling strategy."
        canonical="https://aspireeducationsolution.in/md-ms-admission"
      />

      {/* ========== MD/MS DAYLIGHT EDITORIAL HERO ========== */}
      <section className="mdms-hero-editorial" id="home">
        <div className="mdms-hero-bg" aria-hidden="true" />
        <div className="container mdms-hero-container">
          <div className="mdms-hero-grid">
            <div className="mdms-hero-left">
              <div className="hero-bento-badge">
                <img
                  src="/images/aspire-logo.png"
                  alt=""
                  className="hero-bento-badge-logo"
                  aria-hidden="true"
                />
                <span>#1 NEET PG &amp; Medical PG Admission Consultancy in India</span>
              </div>

              <h1 className="mdms-hero-title">
                MD &middot; MS Admission 2026 &mdash;{' '}
                <span className="hero-bento-gradient-text">Your Specialisation,</span> Your Career
                Legacy
              </h1>

              <p className="mdms-hero-desc">
                After MBBS, your PG branch defines your medical identity, clinical mastery, and
                professional trajectory. <strong>Aspire Education Solution</strong> empowers doctors
                across India with honest score analysis, closing cutoff insights, and management
                quota medical admissions.
              </p>

              <div className="mdms-hero-actions">
                <Link to="/md-ms-admission#contact-section" className="btn btn-primary">
                  Book PG Counselling &rarr;
                </Link>
              </div>

              <div className="mdms-quick-links" aria-label="Quick section links">
                {mdMsQuickLinks.map((item) => (
                  <Link
                    key={item.id}
                    to={item.href}
                    className="mdms-quick-pill"
                    onClick={() => handleQuickPillClick(item.filter)}
                  >
                    <span aria-hidden="true">{item.icon}</span> {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="mdms-hero-right">
              <HeroFloatingMedical3D variant="md-ms" tone="light" />
              <div className="mdms-editorial-collage">
                <div className="mdms-portrait-frame">
                  <img
                    src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600"
                    alt="Doctor Specialist"
                    loading="eager"
                  />
                  <div className="mdms-portrait-caption">
                    <span>NEET PG 2026</span>
                    <strong>70,000+ Seats Open</strong>
                  </div>
                </div>

                <div className="mdms-side-cards">
                  <div className="mdms-kpi-card mdms-kpi-card--cobalt">
                    <span className="mdms-kpi-eyebrow">Live Seat Intake</span>
                    <strong>70,000+</strong>
                    <span>MD / MS / DNB Seats Across India</span>
                  </div>
                  <div className="mdms-kpi-card mdms-kpi-card--light">
                    <span className="mdms-kpi-icon" aria-hidden="true">
                      &#128300;
                    </span>
                    <strong>12+</strong>
                    <span>Core Clinical Specialisations</span>
                  </div>
                  <div className="mdms-kpi-card mdms-kpi-card--light">
                    <span className="mdms-kpi-icon" aria-hidden="true">
                      &#127973;
                    </span>
                    <strong>200+</strong>
                    <span>Partner Medical Colleges</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="hero-bento-stats-dock">
            {mdMsHeroStats.map((stat, idx) => (
              <div key={stat.label} className="hero-bento-stat-item">
                {idx > 0 ? <span className="hero-bento-stat-sep" aria-hidden="true" /> : null}
                <div className="hero-bento-stat-inner">
                  <span className="hero-bento-stat-num">
                    <AnimatedCounter target={stat.target} suffix={stat.suffix} />
                  </span>
                  <span className="hero-bento-stat-label">{stat.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== SCROLL-ANIMATED 3D MD/MS HIGHLIGHTS ========== */}
      <Scroll3DParallaxBand variant="md-ms" />

      {/* ========== DOCTOR TO DOCTOR INTRO ========== */}
      <section className="section section-alt" id="intro-doc">
        <div className="container">
          <div className="intro-grid">
            <div className="reveal-left">
              <span className="section-badge">Doctor-To-Doctor Guidance</span>
              <h2 className="intro-doc-heading">
                You Have Already Done <br />
                <span className="gradient-text">The Hardest Part (MBBS)</span>
              </h2>
              <p className="intro-doc-lead">
                Graduating with an MBBS degree is a monumental achievement. Five and a half grueling
                years of anatomy dissections, clinical postings, ward emergencies, and internship
                duties have earned you the noble title of <strong>&ldquo;Doctor.&rdquo;</strong> Now
                comes the pivotal decision that dictates your next 30 years:{' '}
                <em>Which specialisation will you choose?</em>
              </p>
              <p className="intro-doc-copy">
                NEET PG rank competition is intense. Government clinical seats, intricate MCC AIQ
                counselling rules, and state management quota policies create complexity. At{' '}
                <strong>Aspire Education Solution</strong>, our medical education advisors provide clear,
                data-driven, and transparent counselling so you land the best possible branch
                matching your score and clinical goals.
              </p>

              <div className="doctor-quote-card">
                <p className="doctor-quote-text">
                  &ldquo;A wrong specialisation choice or an uninformed counselling step can trap a
                  doctor in years of frustration. Strategic branch selection aligned with your
                  score, career trajectory, and temperament makes all the difference.&rdquo;
                </p>
                <div className="doctor-quote-author">
                  <div className="doctor-avatar-circle" aria-hidden="true">
                    &#9877;
                  </div>
                  <div className="doctor-author-info">
                    <h5>Aspire Education Solution Medical Advisory Board</h5>
                    <p>Senior Medical Education Counsellors &amp; Admission Strategists</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="reveal-right">
              <div className="key-stats-panel">
                <span className="key-stats-badge">
                  <span aria-hidden="true">&#128202;</span> NEET PG 2026 &mdash; Quick Facts
                </span>
                <div className="key-stats-list">
                  {mdMsKeyFacts.map((fact) => (
                    <div key={fact.label} className="key-stat-row">
                      <span className="key-stat-label">{fact.label}</span>
                      <span className={`key-stat-value${fact.tone ? ` ${fact.tone}` : ''}`}>
                        {fact.value}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="key-stats-cta">
                  <Link
                    to="/md-ms-admission#contact-section"
                    className="btn btn-gold btn-full key-stats-cta-btn"
                  >
                    Get Free PG Score Evaluation &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== MD VS MS DEGREE COMPARISON ========== */}
      <section className="section" id="understanding">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-badge">Degree Comparison</span>
            <h2>
              MD vs MS Degrees &mdash; <span className="gradient-text">Clearly Explained</span>
            </h2>
            <p>
              Demystifying postgraduate medical degrees so you choose the exact path for your career
              goals.
            </p>
          </div>

          <div className="degree-compare-grid degree-compare-grid--two stagger">
            {mdMsDegreeComparisons.map((card) => (
              <div key={card.title} className={`degree-card ${card.variant} reveal`}>
                <div className="degree-card-icon" aria-hidden="true">
                  {card.icon}
                </div>
                <span className="degree-card-tag">{card.tag}</span>
                <h3>{card.title}</h3>
                <p>
                  {card.descriptionLead}
                  <strong>{card.descriptionStrong}</strong>
                  {card.descriptionEnd}
                </p>
                <div className="degree-branches-list">
                  <strong>Key Branches:</strong> {card.branches}
                </div>
                <div className="degree-card-highlight">
                  <span aria-hidden="true">&#9889;</span> <strong>{card.highlightLabel}</strong>{' '}
                  {card.highlightText}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== SPECIALISATIONS SHOWCASE (MD & MS) ========== */}
      <section className="section section-alt" id="md-specs">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-badge">Explore Specialisations</span>
            <h2>
              Postgraduate Branches &mdash;{' '}
              <span className="gradient-text">Scope, Demand &amp; Cutoffs</span>
            </h2>
            <p>
              Comprehensive overview of every major medical branch to help you make an informed
              lifelong decision.
            </p>
          </div>

          <div className="branch-filters-wrapper reveal" role="group" aria-label="Filter specialisations">
            {mdMsFilterTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`branch-filter-btn${activeFilter === tab.id ? ' active' : ''}`}
                aria-pressed={activeFilter === tab.id}
                onClick={() => setActiveFilter(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="spec-grid-v2">
            {visibleSpecialisations.map((spec) => (
              <div key={spec.title} id={spec.id} className="spec-card-v2">
                <div className="spec-header-v2" style={{ background: spec.gradient }}>
                  <div className="spec-icon-box" aria-hidden="true">
                    {spec.icon}
                  </div>
                  <div>
                    <h4>{spec.title}</h4>
                    <p>{spec.subtitle}</p>
                  </div>
                </div>
                <div className="spec-body-v2">
                  <div className="spec-details-list">
                    {spec.rows.map((row) => (
                      <div key={row.label} className="spec-row-v2">
                        <span className="label">{row.label}</span>
                        <span className={`val${row.tone ? ` ${row.tone}` : ''}`}>{row.value}</span>
                      </div>
                    ))}
                  </div>
                  <div className="spec-badge-row">
                    {spec.badges.map((badge) => (
                      <span key={badge.text} className={`demand-pill ${badge.tone}`}>
                        {badge.text}
                      </span>
                    ))}
                  </div>
                  <p className="spec-desc-text">{spec.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== SEAT MATRIX & QUOTA ADMISSION OVERVIEW ========== */}
      <section className="section" id="seat-matrix">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-badge">Seat Matrix &amp; Quotas</span>
            <h2>
              Management &amp; NRI Quota &mdash;{' '}
              <span className="gradient-text">Seat Matrix 2026</span>
            </h2>
            <p>
              Comprehensive branch-wise seat availability status across private medical colleges and
              deemed universities in India.
            </p>
          </div>

          <div className="fees-matrix-card reveal">
            <p className="fees-matrix-intro">
              Postgraduate medical seats are categorized across All India Quota (AIQ 50%), State
              Quota (50%), Deemed Universities (100%), and Private Management Quota. Aspire Education Solution
              assists qualified candidates across all categories.
            </p>

            <div
              className="fees-table-wrap"
              role="region"
              aria-label="MD MS Seat Matrix and Quota Availability"
              tabIndex={0}
            >
              <table className="fees-table" aria-label="MD MS Seat Matrix and Quota Availability">
                <thead>
                  <tr>
                    <th>Specialisation Branch</th>
                    <th>Demand Level</th>
                    <th>Admission Pathways &amp; Quotas</th>
                  </tr>
                </thead>
                <tbody>
                  {mdMsSeatMatrixRows.map((row) => (
                    <tr key={row.branch}>
                      <td>
                        <strong>{row.branch}</strong>
                      </td>
                      <td>
                        <span className={`demand-pill ${row.demandTone}`}>{row.demand}</span>
                      </td>
                      <td>
                        <span className="fee-val-tag standard">{row.pathways}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="fees-matrix-note">
              *Note: Exact seat distribution, category reservations, and round-wise vacancy matrices
              are published by respective State DME and MCC authorities. Aspire Education Solution provides
              real-time seat tracking during live counselling rounds.
            </p>

            <div className="warning-deposit-alert">
              <div className="warning-deposit-icon" aria-hidden="true">
                &#9888;
              </div>
              <div className="warning-deposit-content">
                <h5>PG Security Deposit Forfeiture Alert (MCC PG Rules)</h5>
                <p>
                  In MCC AIQ and Deemed University PG counselling, security deposits are mandatory
                  during registration. If you are allotted a seat in Round 2 and fail to report,
                  your security deposit is forfeited, and you may be barred from subsequent rounds.
                  Aspire Education Solution formulates an airtight choice-filling hierarchy to protect your
                  deposit and maximize seat upgrades.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== 5-STEP NEET PG COUNSELLING STRATEGY ========== */}
      <section className="section section-alt" id="neet-pg-strategy">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-badge">Our Strategic Roadmap</span>
            <h2>
              How Aspire Education Solution Guides You &mdash;{' '}
              <span className="gradient-text">The 5-Step Timeline</span>
            </h2>
            <p>
              Postgraduate medical admissions move rapidly. Here is our proven roadmap from results
              day to your college joining.
            </p>
          </div>

          <div className="strategy-timeline-v2">
            {mdMsStrategySteps.map((item) => (
              <div
                key={item.step}
                className={`timeline-step-v2${item.highlight ? ' highlight-step' : ''} reveal`}
              >
                <div className="step-num-circle">{item.step}</div>
                <div className="step-info-v2">
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== PRACTICE & BASELINE SCORE BENCHMARK CALLOUT ========== */}
      <section className="section mock-test-section" id="mock-test">
        <div className="container">
          <div className="mock-test-card-v2 reveal">
            <span className="section-badge mock-test-badge">Self-Assessment Guidance</span>
            <h3 className="mock-test-heading">
              Practice &amp; Baseline Score Benchmark for NEET PG Aspirants
            </h3>
            <p className="mock-test-desc">
              Before you finalize your specialisation preferences, having a realistic baseline score
              helps ground your counselling strategy. Taking authentic previous-year question (PYQ)
              mock tests under real timed conditions provides vital data for realistic branch
              planning.
            </p>

            <div className="mock-pills-row">
              {mdMsMockPills.map((pill) => (
                <div key={pill} className="mock-feature-pill">
                  {pill}
                </div>
              ))}
            </div>

            <div className="mock-test-actions">
              <Link to="/md-ms-admission#contact-section" className="btn btn-gold">
                Discuss Your Score with Aspire Education Solution &rarr;
              </Link>
              <span className="mock-test-hours">
                Free 1-on-1 score assessment available daily 10 AM &ndash; 7 PM.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ========== COMPREHENSIVE FAQ SECTION ========== */}
      <FaqAccordion
        items={mdMsFaqs}
        badge="Got Questions?"
        headingLead="Frequently Asked"
        headingHighlight="Questions"
        subtitle="Find answers to common questions about MD & MS medical admissions"
        accordionName="md-ms-faq-accordion"
      />

      {/* ========== CTA ========== */}
      <CtaSection
        heading="Ready to Start Your MD/MS Journey?"
        description="Get free expert counselling today and take the next step in your medical career."
        primaryLabel="Apply Now"
        secondaryLabel="Free Counselling"
        contactPath="/md-ms-admission#contact-section"
      />

      {/* ========== CONTACT ========== */}
      <ContactSection
        programType="NEET PG"
        formTitle="Send Us a Message"
        subtitle="Reach out for free counselling and admission guidance"
      />
    </>
  );
}
