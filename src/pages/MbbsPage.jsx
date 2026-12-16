import { Link } from 'react-router-dom';
import { ContactSection } from '../components/ContactSection';
import { CtaSection } from '../components/CtaSection';
import { DeemedCarousel } from '../components/DeemedCarousel';
import { FaqAccordion } from '../components/FaqAccordion';
import { PageHero } from '../components/PageHero';
import { SEO } from '../components/SEO';
import { TiltCard } from '../components/TiltCard';
import {
  mbbsCounsellingSteps,
  mbbsEligibilityDocs,
  mbbsFaqs,
  mbbsQuotas,
  mbbsStats,
} from '../data/programData';
import { useScrollReveal } from '../hooks/useScrollReveal';

const mbbsQuickLinks = [
  { to: '/mbbs#quotas-section', label: 'Admission Quotas' },
  { to: '/mbbs#deemed-universities-section', label: '58+ Deemed Universities' },
  { to: '/mbbs#mbbs-process-section', label: 'Counselling Roadmap' },
  { to: '/mbbs#mbbs-eligibility-section', label: 'Eligibility & Docs' },
];

const mbbsQuotaHighlights = [
  {
    title: '15% AIQ & MCC Deemed',
    detail: 'Centralized choice locking for 58+ NMC-recognized deemed universities',
    tag: 'MCC Portal',
  },
  {
    title: '85% State & Open States',
    detail: 'UP, Karnataka, Rajasthan, Haryana, Uttarakhand & West Bengal seats',
    tag: 'Multi-State',
  },
  {
    title: 'Management & NRI Quotas',
    detail: 'Transparent fee mapping, embassy affidavits & institutional reporting',
    tag: '213+ Score',
  },
];

export function MbbsPage() {
  useScrollReveal('mbbs');

  return (
    <>
      <SEO
        title="MBBS Admission in India | Career Tripod"
        description="Complete NEET UG counselling and MBBS admission guidance for Government, Private, Deemed Universities, Management, and NRI Quota seats in India."
        canonical="https://careertripod.in/mbbs"
      />

      {/* ========== MBBS HERO ========== */}
      <PageHero
        variant="mbbs"
        breadcrumbLabel="MBBS Admission"
        badgeText="NEET UG Counselling & MBBS Admissions"
        titleStart="Complete Guidance for"
        titleHighlight="MBBS Admission"
        titleEnd="in India"
        description="Secure your MBBS seat across top NMC-recognized Private & Deemed Medical Universities through Merit, Management, NRI, and Sponsored Quotas with transparent counselling."
        primaryAction={{
          to: '/mbbs#contact-section',
          label: 'Apply for MBBS',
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
          to: '/mbbs#deemed-universities-section',
          label: 'Explore 58 Deemed Colleges',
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
        quickLinks={mbbsQuickLinks}
        stats={mbbsStats}
        visual={
          <div className="hero-showcase-card hero-showcase-card--mbbs">
            <div className="hero-showcase-header">
              <div className="hero-showcase-title-group">
                <span className="hero-showcase-eyebrow">NEET UG Admission Desk</span>
                <h2>MBBS Seat &amp; Quota Matrix</h2>
              </div>
              <span className="hero-showcase-status">NMC Approved</span>
            </div>

            <div className="hero-showcase-campus">
              <div className="hero-showcase-thumb">
                <img
                  src="/collegeimage/1.jpg"
                  alt="NMC-recognized medical university campus"
                  loading="eager"
                />
              </div>
              <div className="hero-showcase-campus-info">
                <strong>58+ Deemed &amp; 200+ Medical Colleges</strong>
                <span>KMC Manipal · D.Y. Patil · JSS Mysuru · Symbiosis · SRM</span>
              </div>
            </div>

            <div className="hero-showcase-list">
              {mbbsQuotaHighlights.map((item) => (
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
                <span className="hero-showcase-meta-label">NEET Qualifying Range</span>
                <strong className="hero-showcase-meta-value">213 – 720+ Marks</strong>
              </div>
              <div>
                <span className="hero-showcase-meta-label">Program Structure</span>
                <strong className="hero-showcase-meta-value">4.5 Yrs + 1 Yr Internship</strong>
              </div>
            </div>
          </div>
        }
      />

      {/* ========== MBBS ADMISSION QUOTAS ========== */}
      <section className="section" id="quotas-section">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-badge">Admission Pathways</span>
            <h2>
              MBBS <span className="gradient-text">Quotas &amp; Counselling</span>
            </h2>
            <p>Tailored admission guidance based on your NEET UG rank, category, and budget</p>
          </div>
          <div className="services-grid stagger">
            {mbbsQuotas.map((quota) => (
              <TiltCard key={quota.title} className="service-card tilt reveal">
                <div className="service-icon" aria-hidden="true">
                  {quota.icon}
                </div>
                <h3>{quota.title}</h3>
                <p>{quota.description}</p>
                <Link to="/mbbs#contact-section" className="service-link">
                  Get Seat Matrix &#8594;
                </Link>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* ========== TOP DEEMED UNIVERSITIES ========== */}
      <DeemedCarousel />

      {/* ========== MBBS COUNSELLING PROCESS ========== */}
      <section className="section section-alt" id="mbbs-process-section">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-badge">Step-by-Step Roadmap</span>
            <h2>
              NEET UG <span className="gradient-text">Counselling Process</span>
            </h2>
            <p>Structured support from rank evaluation to physical college reporting</p>
          </div>
          <div className="timeline">
            {mbbsCounsellingSteps.map((item, idx) => (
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

      {/* ========== ELIGIBILITY & DOCUMENTS ========== */}
      <section className="section" id="mbbs-eligibility-section">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-badge">Checklist</span>
            <h2>
              MBBS Eligibility &amp; <span className="gradient-text">Documents Required</span>
            </h2>
            <p>Keep these essential credentials ready for smooth MCC and State verification</p>
          </div>
          <div className="two-col-cards-grid stagger">
            {mbbsEligibilityDocs.map((item) => (
              <div key={item.title} className="info-feature-card reveal">
                <div className="info-feature-icon" aria-hidden="true">
                  {item.icon}
                </div>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== MBBS FAQ ========== */}
      <FaqAccordion
        items={mbbsFaqs}
        badge="MBBS FAQ"
        headingLead="MBBS Admission"
        headingHighlight="Questions"
        subtitle="Clear answers on NEET UG cutoffs, open states, deemed universities, and fees"
        accordionName="mbbs-faq-accordion"
      />

      {/* ========== CTA ========== */}
      <CtaSection
        heading="Looking for the Best MBBS College for Your NEET Score?"
        description="Talk to our senior counsellors for a personalized MBBS college & budget shortlist."
        contactPath="/mbbs#contact-section"
      />

      {/* ========== CONTACT ========== */}
      <ContactSection
        programType="MBBS"
        formTitle="Request MBBS Counselling"
        subtitle="Share your NEET UG score and preferred budget for a tailored MBBS shortlist"
      />
    </>
  );
}
