import { Link } from 'react-router-dom';
import { ContactSection } from '../components/ContactSection';
import { CtaSection } from '../components/CtaSection';
import { FaqAccordion } from '../components/FaqAccordion';
import { NeetPgColleges } from '../components/NeetPgColleges';
import { PageHero } from '../components/PageHero';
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
        title="NEET PG (MD/MS/DNB) Admission & Counselling | Career Tripod"
        description="Expert NEET PG counselling and admission guidance for MD, MS, DNB, Deemed Universities, Management, and NRI Quota seats in India."
        canonical="https://careertripod.in/neet-pg"
      />

      {/* ========== NEET PG HERO ========== */}
      <PageHero
        variant="pg"
        breadcrumbLabel="NEET PG (MD/MS/DNB)"
        badgeText="MD / MS / DNB Postgraduate Medical Admissions"
        titleStart="Strategic"
        titleHighlight="NEET PG Counselling"
        titleEnd="& Seat Guidance"
        description="End-to-end support for MD, MS, and DNB admissions across 50% AIQ, Deemed Universities, and State Private Medical Colleges—including branch, stipend, and bond analysis."
        primaryAction={{
          to: '/neet-pg#contact-section',
          label: 'Get PG Counselling',
          icon: (
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
            </svg>
          ),
        }}
        secondaryAction={{
          to: '/neet-pg#pg-colleges-section',
          label: 'Explore 262 PG Colleges',
          icon: (
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 16 16 12 12 8" />
              <line x1="8" y1="12" x2="16" y2="12" />
            </svg>
          ),
        }}
        quickLinks={pgQuickLinks}
        stats={neetPgStats}
        visual={
          <div className="hero-showcase-card hero-showcase-card--pg">
            <div className="hero-showcase-header">
              <div className="hero-showcase-title-group">
                <span className="hero-showcase-eyebrow">Postgraduate Seat Intelligence</span>
                <h2>MD / MS / DNB Pathways</h2>
              </div>
              <span className="hero-showcase-status">25+ Branches</span>
            </div>

            <div className="hero-showcase-chips" aria-label="Featured clinical specializations">
              {pgFeaturedBranches.map((branch) => (
                <span key={branch} className="hero-showcase-chip">
                  {branch}
                </span>
              ))}
            </div>

            <div className="hero-showcase-list">
              {pgIntelligenceRows.map((item) => (
                <div key={item.title} className="hero-showcase-row">
                  <div className="hero-showcase-row-body">
                    <strong>{item.title}</strong>
                    <span>{item.detail}</span>
                  </div>
                  <span className="hero-showcase-tag">{item.tag}</span>
                </div>
              ))}
            </div>

            <div className="hero-showcase-footer">
              <div>
                <span className="hero-showcase-meta-label">Residency Track</span>
                <strong className="hero-showcase-meta-value">3 Years MD / MS / DNB</strong>
              </div>
              <div>
                <span className="hero-showcase-meta-label">Round Coverage</span>
                <strong className="hero-showcase-meta-value">Round 1 to Stray Vacancy</strong>
              </div>
            </div>
          </div>
        }
      />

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
                  {track.icon}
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
                  <span>{branch.icon}</span>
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
                  {doc.icon}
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
