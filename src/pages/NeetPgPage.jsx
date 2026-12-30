import { Link } from 'react-router-dom';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { AspireIcon } from '../components/AspireIcon';
import { ContactSection } from '../components/ContactSection';
import { CtaSection } from '../components/CtaSection';
import { FaqAccordion } from '../components/FaqAccordion';
import {
  HeroFloatingMedical3D,
  Scroll3DParallaxBand,
} from '../components/FloatingMedical3D';
import { NeetPgColleges } from '../components/NeetPgColleges';
import { SEO } from '../components/SEO';
import { TiltCard } from '../components/TiltCard';
import {
  neetPgBranches,
  neetPgCounsellingSteps,
  neetPgDocuments,
  neetPgFaqs,
  neetPgStats,
  neetPgTracks,
} from '../data/programData';
import { useScrollReveal } from '../hooks/useScrollReveal';

const pgQuickLinks = [
  { to: '/neet-pg#pg-tracks-section', label: 'MD / MS Tracks' },
  { to: '/neet-pg#pg-branches-section', label: 'Clinical Branches' },
  { to: '/neet-pg#pg-colleges-section', label: '262+ PG Colleges' },
  { to: '/neet-pg#pg-documents-section', label: 'Document Checklist' },
];

const pgFeaturedBranches = [
  'MD Radio-Diagnosis',
  'MD General Medicine',
  'MS Orthopaedics',
  'MS OBG & Paediatrics',
  'MS General Surgery',
  'MD Dermatology',
];

const pgIntelligenceRows = [
  {
    title: '50% AIQ, Deemed & DNB Counselling',
    detail: 'Parallel choice locking across MCC and state PG portals',
    tag: 'MCC + State',
  },
  {
    title: 'Stipend, Bond & OPD Audit',
    detail: 'Verified monthly resident stipends, bond terms & surgical load',
    tag: 'Data-Backed',
  },
  {
    title: 'Management & NRI PG Quotas',
    detail: 'Round 1 to Stray Vacancy support across 262+ PG institutions',
    tag: '262+ Colleges',
  },
];

export function NeetPgPage() {
  useScrollReveal('neet-pg');

  return (
    <>
      <SEO
        title="NEET PG (MD/MS/DNB) Admission & Counselling | Aspire Education Solution"
        description="Expert NEET PG counselling and admission guidance for MD, MS, DNB, Deemed Universities, Management, and NRI Quota seats in India."
        canonical="https://aspireeducationsolution.in/neet-pg"
      />

      {/* ========== NEET PG ARCHED ROYAL COMMAND HERO ========== */}
      <section className="pg-hero-arched-wrap" id="home">
        <div className="container">
          <div className="pg-hero-arched-banner">
            <div className="pg-hero-arched-header">
              <nav className="inner-hero-breadcrumb pg-command-crumb" aria-label="Breadcrumb">
                <ol>
                  <li>
                    <Link to="/">Home</Link>
                  </li>
                  <li aria-hidden="true" className="inner-hero-breadcrumb-sep">
                    /
                  </li>
                  <li aria-current="page">NEET PG (MD/MS/DNB)</li>
                </ol>
              </nav>

              <div className="inner-hero-badge pg-command-badge">
                <img
                  src="/images/aspire-logo.png"
                  alt=""
                  className="inner-hero-badge-logo"
                  aria-hidden="true"
                />
                <span>MD / MS / DNB Postgraduate Medical Admissions</span>
              </div>

              <h1 className="pg-command-title">
                Data-Backed <span className="pg-command-gradient">NEET PG Advisory</span> &amp;
                Branch Strategy
              </h1>

              <p className="pg-command-desc">
                Precision counselling for MD, MS, and DNB residencies across 50% AIQ, Deemed
                Universities, and State Private Medical Colleges&mdash;complete with stipend, OPD,
                and bond audits.
              </p>

              <div className="pg-command-actions">
                <Link to="/neet-pg#contact-section" className="btn btn-gold">
                  Get PG Counselling &rarr;
                </Link>
                <Link to="/neet-pg#pg-colleges-section" className="btn-v2 btn-v2-outline">
                  Explore 262 PG Colleges
                </Link>
              </div>

              <div className="pg-command-quicklinks" aria-label="On this page">
                {pgQuickLinks.map((item) => (
                  <Link key={item.to} to={item.to} className="inner-hero-quicklink">
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="pg-command-deck-wrap">
            <HeroFloatingMedical3D variant="neet-pg" tone="light" />
            <div className="pg-command-deck pg-command-deck--overlap">
            <div className="pg-deck-white-card">
              <span className="pg-deck-white-eyebrow">25+ Clinical Specialties</span>
              <h3>Top PG Branches</h3>
              <div className="pg-white-chips">
                {pgFeaturedBranches.map((branch) => (
                  <span key={branch} className="pg-white-chip">
                    {branch}
                  </span>
                ))}
              </div>
            </div>

            <div className="pg-deck-white-card pg-deck-white-card--center">
              <span className="pg-deck-white-eyebrow">Counselling Intelligence</span>
              <h3>AIQ, Deemed &amp; State Quotas</h3>
              <div className="pg-white-rows">
                {pgIntelligenceRows.map((item) => (
                  <div key={item.title} className="pg-white-row">
                    <div>
                      <strong>{item.title}</strong>
                      <span>{item.detail}</span>
                    </div>
                    <span className="pg-white-tag">{item.tag}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pg-deck-white-card pg-deck-white-card--stats">
              <span className="pg-deck-white-eyebrow">Residency Overview</span>
              <h3>262+ PG Medical Centres</h3>
              <div className="pg-white-stat-grid">
                {neetPgStats.map((stat) => (
                  <div key={stat.label} className="pg-white-stat-box">
                    <strong>
                      <AnimatedCounter
                        target={stat.target}
                        decimals={stat.decimals || 0}
                        suffix={stat.suffix}
                      />
                    </strong>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== SCROLL-ANIMATED 3D NEET PG HIGHLIGHTS ========== */}
      <Scroll3DParallaxBand variant="neet-pg" />

      {/* ========== PG DEGREE TRACKS ========== */}
      <section className="section" id="pg-tracks-section">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-badge">Postgraduate Tracks</span>
            <h2>
              MD &amp; MS <span className="gradient-text">Admission Pathways</span>
            </h2>
            <p>Specialized guidance across central, state, deemed, and institutional PG quotas</p>
          </div>
          <div className="why-grid stagger">
            {neetPgTracks.map((track) => (
              <TiltCard key={track.title} className="service-card tilt reveal">
                <div className="service-icon" aria-hidden="true">
                  <AspireIcon name={track.icon} size={24} />
                </div>
                <h3>{track.title}</h3>
                <p>{track.description}</p>
                <Link to="/neet-pg#contact-section" className="service-link">
                  Check Availability &#8594;
                </Link>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* ========== TOP CLINICAL BRANCHES ========== */}
      <section className="section section-alt" id="pg-branches-section">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-badge">Specializations</span>
            <h2>
              Top <span className="gradient-text">Clinical Branches</span>
            </h2>
            <p>
              Rank-wise and budget-wise branch mapping with hospital OPD &amp; surgical volume
              insights
            </p>
          </div>
          <div className="why-grid stagger">
            {neetPgBranches.map((branch) => (
              <div key={branch.title} className="why-card reveal">
                <div className="why-icon" aria-hidden="true">
                  <span>
                    <AspireIcon name={branch.icon} size={24} />
                  </span>
                </div>
                <h3>{branch.title}</h3>
                <p>{branch.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== STATE-WISE NEET PG COLLEGES ========== */}
      <NeetPgColleges />

      {/* ========== NEET PG COUNSELLING ROADMAP ========== */}
      <section className="section" id="pg-process-section">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-badge">Counselling Strategy</span>
            <h2>
              NEET PG <span className="gradient-text">Counselling Process</span>
            </h2>
            <p>Precision round-by-round planning to secure your preferred specialization</p>
          </div>
          <div className="timeline">
            {neetPgCounsellingSteps.map((item, idx) => (
              <div
                key={item.step}
                className={`timeline-item ${idx % 2 === 0 ? 'reveal-left' : 'reveal-right'}`}
              >
                <div className="timeline-dot">{item.step}</div>
                <div className="timeline-content">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== NEET PG DOCUMENTS ========== */}
      <section className="section section-alt" id="pg-documents-section">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-badge">Document Checklist</span>
            <h2>
              NEET PG <span className="gradient-text">Required Documents</span>
            </h2>
            <p>Essential academic and council registration documents for PG reporting</p>
          </div>
          <div className="two-col-cards-grid stagger">
            {neetPgDocuments.map((doc) => (
              <div key={doc.title} className="info-feature-card reveal">
                <div className="info-feature-icon" aria-hidden="true">
                  <AspireIcon name={doc.icon} size={22} />
                </div>
                <div>
                  <h3>{doc.title}</h3>
                  <p>{doc.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== NEET PG FAQ ========== */}
      <FaqAccordion
        items={neetPgFaqs}
        badge="NEET PG FAQ"
        headingLead="NEET PG"
        headingHighlight="Questions"
        subtitle="Answers on MCC AIQ, Deemed PG fees, DNB equivalence, stipends, and stray rounds"
        accordionName="neet-pg-faq-accordion"
      />

      {/* ========== CTA ========== */}
      <CtaSection
        heading="Plan Your MD / MS / DNB Seat With Confidence"
        description="Get branch-wise cutoff trends, stipend data, and bond details tailored to your NEET PG rank."
        primaryLabel="Book PG Counselling"
        secondaryLabel="Contact PG Desk"
        contactPath="/neet-pg#contact-section"
      />

      {/* ========== CONTACT ========== */}
      <ContactSection
        programType="NEET PG"
        formTitle="Request NEET PG Counselling"
        subtitle="Share your NEET PG rank/score and preferred clinical branch for expert guidance"
      />
    </>
  );
}
