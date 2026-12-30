import { Link } from 'react-router-dom';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { AspireIcon } from '../components/AspireIcon';
import { CtaSection } from '../components/CtaSection';
import {
  HeroFloatingMedical3D,
  Scroll3DParallaxBand,
} from '../components/FloatingMedical3D';
import { SEO } from '../components/SEO';
import {
  aboutValues,
  aboutWhyTrustUs,
  heroStats,
} from '../data/siteData';
import { useScrollReveal } from '../hooks/useScrollReveal';

const aboutQuickLinks = [
  { to: '/about#story-section', label: 'Our Story' },
  { to: '/about#values-section', label: 'Mission & Vision' },
  { to: '/about#trust-section', label: 'Why Trust Us' },
];

export function AboutPage() {
  useScrollReveal('about');

  return (
    <>
      <SEO
        title="About Us | Aspire Education Solution"
        description="About Aspire Education Solution - Your Trusted MBBS & NEET PG Admission Partner with 10+ years of experience guiding medical aspirants across India."
        canonical="https://aspireeducationsolution.in/about"
      />

      {/* ========== ABOUT HERITAGE STORYBOARD HERO ========== */}
      <section className="about-hero-heritage" id="home">
        <div className="about-hero-heritage-bg" aria-hidden="true" />
        <div className="container about-hero-heritage-container">
          <div className="about-heritage-grid">
            <div className="about-heritage-left">
              <nav className="inner-hero-breadcrumb" aria-label="Breadcrumb">
                <ol>
                  <li>
                    <Link to="/">Home</Link>
                  </li>
                  <li aria-hidden="true" className="inner-hero-breadcrumb-sep">
                    /
                  </li>
                  <li aria-current="page">About Us</li>
                </ol>
              </nav>

              <div className="inner-hero-badge">
                <img
                  src="/images/aspire-logo.png"
                  alt=""
                  className="inner-hero-badge-logo"
                  aria-hidden="true"
                />
                <span>Established 2013 &middot; Medical Admission Advisory</span>
              </div>

              <h1 className="about-heritage-title">
                Turning NEET Scores Into{' '}
                <span className="about-heritage-highlight">Confident Medical Careers</span>
              </h1>

              <p className="about-heritage-desc">
                For more than ten years, families have relied on our plain-spoken counselling,
                accurate fee audits, and round-by-round seat strategy across India&apos;s medical
                colleges.
              </p>

              <div className="inner-hero-actions">
                <Link to="/#contact-section" className="btn btn-gold">
                  Get Free Counselling &rarr;
                </Link>
                <Link to="/#services-section" className="btn-v2 btn-v2-outline">
                  Our Services
                </Link>
              </div>

              <div className="inner-hero-quicklinks" aria-label="On this page">
                <span className="inner-hero-quicklinks-label">Explore:</span>
                <div className="inner-hero-quicklinks-list">
                  {aboutQuickLinks.map((item) => (
                    <Link key={item.to} to={item.to} className="inner-hero-quicklink">
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="about-heritage-right-wrap">
              <HeroFloatingMedical3D variant="about" />
              <div className="about-heritage-white-card">
              <div className="about-heritage-photo">
                <img
                  src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=700"
                  alt="Aspire Education Solution medical education counselling team"
                  loading="eager"
                />
                <div className="about-heritage-legacy-tag">
                  <span>Est. 2013</span>
                  <strong>10+ Years Legacy</strong>
                </div>
              </div>

              <div className="about-heritage-trust-strip">
                <div>
                  <div className="about-heritage-stars" aria-label="4.9 out of 5 rating">
                    <span aria-hidden="true">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
                    <strong>4.9 / 5 Student Rating</strong>
                  </div>
                  <span className="about-heritage-sub">
                    50+ Dedicated MBBS &amp; NEET PG Advisors
                  </span>
                </div>
              </div>
              </div>
            </div>
          </div>

          <div className="about-heritage-stats">
            {heroStats.map((stat) => (
              <div key={stat.label} className="about-heritage-stat">
                <span className="about-heritage-stat-num">
                  <AnimatedCounter target={stat.target} suffix={stat.suffix} />
                </span>
                <span className="about-heritage-stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== SCROLL-ANIMATED 3D HIGHLIGHTS ========== */}
      <Scroll3DParallaxBand variant="about" />

      {/* ========== OUR STORY ========== */}
      <section className="section" id="story-section">
        <div className="container">
          <div className="about-page-grid">
            <div className="about-page-img about-image-3d reveal-left">
              <img
                src="/images/medical-kit-3d.jpg"
                alt="3D illustration of MBBS and NEET PG study kit with graduation cap, stethoscope, DNA helix, and microscope"
                loading="lazy"
              />
            </div>
            <div className="about-page-text reveal-right">
              <span className="section-badge">Who We Are</span>
              <h2>
                Clarity First in <span className="gradient-text">Medical Seat</span> Advisory
              </h2>
              <p>
                Aspire Education Solution began with a straightforward promise: replace rumours
                and guesswork in medical admissions with structured research, verified fee sheets,
                and honest expectations for every family.
              </p>
              <p>
                Our counsellors track MCC All India rounds, deemed university fee revisions, state
                domicile rules, and bond conditions closely&mdash;so students never miss a smarter
                seat option within their budget.
              </p>
              <p>
                From your very first shortlist call through physical document verification and
                campus reporting, one dedicated advisor stays with you at every milestone.
              </p>
              <div className="about-features stagger" style={{ marginTop: '28px' }}>
                <div className="about-feature reveal">
                  <div className="icon" aria-hidden="true">
                    &#10004;
                  </div>
                  <span>Verified Fee Clarity</span>
                </div>
                <div className="about-feature reveal">
                  <div className="icon" aria-hidden="true">
                    &#10004;
                  </div>
                  <span>200+ Partner Campuses</span>
                </div>
                <div className="about-feature reveal">
                  <div className="icon" aria-hidden="true">
                    &#10004;
                  </div>
                  <span>Dedicated Advisors</span>
                </div>
                <div className="about-feature reveal">
                  <div className="icon" aria-hidden="true">
                    &#10004;
                  </div>
                  <span>Round-by-Round Care</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== MISSION, VISION, VALUES ========== */}
      <section className="section section-alt" id="values-section">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-badge">Our Compass</span>
            <h2>
              Principles That <span className="gradient-text">Shape Our Work</span>
            </h2>
            <p>Long-term student outcomes always come before quick promises</p>
          </div>
          <div className="about-values stagger">
            {aboutValues.map((val) => (
              <div key={val.title} className="value-card reveal">
                <div className="value-icon" aria-hidden="true">
                  <span>
                    <AspireIcon name={val.icon} size={24} />
                  </span>
                </div>
                <h3>{val.title}</h3>
                <p>{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== WHY TRUST US ========== */}
      <section className="section" id="trust-section">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-badge">Why Families Choose Us</span>
            <h2>
              Why Aspirants <span className="gradient-text">Rely on Aspire</span>
            </h2>
            <p>Practical advice built on real counselling data, not sales scripts</p>
          </div>
          <div className="why-grid stagger">
            {aboutWhyTrustUs.map((item) => (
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

      {/* ========== CTA ========== */}
      <CtaSection
        heading="Start Your MBBS Journey Today"
        description="Connect with our expert counsellors for free guidance on MBBS admissions."
        primaryLabel="Free Counselling"
        primaryIcon=""
        secondaryLabel="Contact Us"
        secondaryIcon=""
        showWhatsapp={false}
      />
    </>
  );
}
