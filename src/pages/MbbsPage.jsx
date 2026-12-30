import { Link } from 'react-router-dom';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { AspireIcon } from '../components/AspireIcon';
import { ContactSection } from '../components/ContactSection';
import { CtaSection } from '../components/CtaSection';
import { DeemedCarousel } from '../components/DeemedCarousel';
import { FaqAccordion } from '../components/FaqAccordion';
import {
  HeroFloatingMedical3D,
  Scroll3DParallaxBand,
} from '../components/FloatingMedical3D';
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
        title="MBBS Admission in India | Aspire Education Solution"
        description="Complete NEET UG counselling and MBBS admission guidance for Government, Private, Deemed Universities, Management, and NRI Quota seats in India."
        canonical="https://aspireeducationsolution.in/mbbs"
      />

      {/* ========== MBBS ASPIRE ROYAL COBALT HERO ========== */}
      <section className="mbbs-hero-unique" id="home">
        <div className="mbbs-hero-bg" aria-hidden="true" />
        <div className="mbbs-hero-pattern" aria-hidden="true" />

        <div className="container mbbs-hero-container">
          <div className="mbbs-hero-grid">
            <div className="mbbs-hero-left">
              <nav className="inner-hero-breadcrumb" aria-label="Breadcrumb">
                <ol>
                  <li>
                    <Link to="/">Home</Link>
                  </li>
                  <li aria-hidden="true" className="inner-hero-breadcrumb-sep">
                    /
                  </li>
                  <li aria-current="page">MBBS Admission</li>
                </ol>
              </nav>

              <div className="inner-hero-badge mbbs-hero-pill">
                <img
                  src="/images/aspire-logo.png"
                  alt=""
                  className="inner-hero-badge-logo"
                  aria-hidden="true"
                />
                <span>NEET UG Counselling &amp; MBBS Admissions</span>
              </div>

              <h1 className="mbbs-hero-title">
                Structured Planning for{' '}
                <span className="mbbs-hero-highlight">MBBS Admissions</span> Across India
              </h1>

              <p className="mbbs-hero-desc">
                Shortlist NMC-recognized Private and Deemed Medical Colleges with clear five-year
                fee comparisons across Merit, Management, NRI, and Sponsored seat tracks.
              </p>

              <div className="inner-hero-actions">
                <Link to="/mbbs#contact-section" className="btn btn-gold">
                  Apply for MBBS &rarr;
                </Link>
                <Link to="/mbbs#deemed-universities-section" className="btn-v2 btn-v2-outline">
                  Explore 58 Deemed Colleges
                </Link>
              </div>

              <div className="inner-hero-quicklinks" aria-label="On this page">
                <span className="inner-hero-quicklinks-label">Explore:</span>
                <div className="inner-hero-quicklinks-list">
                  {mbbsQuickLinks.map((item) => (
                    <Link key={item.to} to={item.to} className="inner-hero-quicklink">
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="mbbs-white-showcase-wrap">
              <HeroFloatingMedical3D variant="mbbs" />
              <div className="mbbs-white-showcase">
              <div className="mbbs-mosaic-campus">
                <img
                  src="/collegeimage/1.jpg"
                  alt="NMC-recognized medical university campus"
                  loading="eager"
                />
                <div className="mbbs-mosaic-scrim" aria-hidden="true" />
                <div className="mbbs-mosaic-campus-badge">
                  <span className="bento-eligible-pill">NMC Approved</span>
                  <strong>58+ Deemed &amp; 200+ Medical Colleges</strong>
                  <span>KMC Manipal · D.Y. Patil · JSS Mysuru · Symbiosis · SRM</span>
                </div>
              </div>

              <div className="mbbs-mosaic-tiles mbbs-mosaic-tiles--light">
                {mbbsQuotaHighlights.map((item) => (
                  <div key={item.title} className="mbbs-light-tile">
                    <span className="mbbs-light-tag">{item.tag}</span>
                    <strong>{item.title}</strong>
                    <p>{item.detail}</p>
                  </div>
                ))}
                <div className="mbbs-light-tile mbbs-light-tile--accent">
                  <span className="mbbs-light-tag">4.5 + 1 Yr</span>
                  <strong>213 &ndash; 720+ Marks</strong>
                  <p>NEET Qualifying Range &amp; Internship Structure</p>
                </div>
              </div>
              </div>
            </div>
          </div>

          <div className="mbbs-hero-bridge-stats">
            {mbbsStats.map((stat) => (
              <div key={stat.label} className="mbbs-bridge-stat">
                <span className="mbbs-bridge-num">
                  <AnimatedCounter
                    target={stat.target}
                    decimals={stat.decimals || 0}
                    suffix={stat.suffix}
                  />
                </span>
                <span className="mbbs-bridge-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== SCROLL-ANIMATED 3D MBBS HIGHLIGHTS ========== */}
      <Scroll3DParallaxBand variant="mbbs" />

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
                  <AspireIcon name={quota.icon} size={24} />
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
                  <AspireIcon name={item.icon} size={22} />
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
        heading="Need a Realistic MBBS Shortlist for Your Score?"
        description="Speak with an advisor for verified college-wise fees, cutoffs, and round strategy."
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
