import { CtaSection } from '../components/CtaSection';
import { PageHero } from '../components/PageHero';
import { SEO } from '../components/SEO';
import {
  aboutValues,
  aboutWhyTrustUs,
  gmbProfileUrl,
  heroStats,
  presenceCities,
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
        title="About Us | Career Tripod"
        description="About Career Tripod - Your Trusted MBBS & NEET PG Admission Partner with 10+ years of experience guiding medical aspirants across India."
        canonical="https://careertripod.in/about"
      />

      {/* ========== ABOUT HERO ========== */}
      <PageHero
        variant="about"
        breadcrumbLabel="About Us"
        badgeText="Since 2013 · A Decade of Trust"
        titleStart="Empowering Medical Aspirants"
        titleHighlight="With Trusted Guidance"
        description="Over the past decade, we have helped thousands of students navigate the complex MBBS & NEET PG admission process with confidence, clarity, and complete transparency."
        primaryAction={{
          to: '/#contact-section',
          label: 'Get Free Counselling',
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
              <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
            </svg>
          ),
        }}
        secondaryAction={{
          to: '/#services-section',
          label: 'Our Services',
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
        quickLinks={aboutQuickLinks}
        stats={heroStats}
        visual={
          <div className="hero-showcase-card hero-showcase-card--about">
            <div className="hero-showcase-media">
              <img
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=700"
                alt="Career Tripod medical education counselling team"
                loading="eager"
              />
              <div className="hero-showcase-media-badge">
                <span className="hero-showcase-media-dot" aria-hidden="true" />
                <span>Est. 2013 · 10+ Years Legacy</span>
              </div>
            </div>

            <div className="hero-showcase-rating-bar">
              <div>
                <div className="hero-showcase-stars" aria-label="4.9 out of 5 rating">
                  <span aria-hidden="true">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
                  <strong>4.9 / 5 Verified Reviews</strong>
                </div>
                <span className="hero-showcase-rating-sub">
                  50+ Senior Medical Education Counsellors
                </span>
              </div>
              <a
                href={gmbProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-showcase-gmb-btn"
              >
                Google Profile &#8599;
              </a>
            </div>

            <div className="hero-showcase-presence">
              <span className="hero-showcase-meta-label">Pan-India Counselling Presence</span>
              <div className="hero-showcase-cities">
                {presenceCities.map((city) => (
                  <span key={city} className="hero-showcase-city-pill">
                    {city}
                  </span>
                ))}
              </div>
            </div>
          </div>
        }
      />

      {/* ========== OUR STORY ========== */}
      <section className="section" id="story-section">
        <div className="container">
          <div className="about-page-grid">
            <div className="about-page-img reveal-left">
              <img
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=700"
                alt="Our Team"
              />
            </div>
            <div className="about-page-text reveal-right">
              <span className="section-badge">Our Story</span>
              <h2>
                India&apos;s Trusted <span className="gradient-text">MBBS Admission</span>{' '}
                Consultancy
              </h2>
              <p>
                Career Tripod was founded with a singular vision: to make quality medical education
                accessible to every deserving student. Over the past decade, we have helped
                thousands of students navigate the complex MBBS admission process with confidence and
                clarity.
              </p>
              <p>
                Our team comprises experienced medical education counsellors, former admission
                officers, and career advisors who bring unmatched expertise to every interaction. We
                maintain partnerships with 200+ top private medical colleges across India, ensuring
                our students have access to the best opportunities.
              </p>
              <p>
                We believe that every student deserves honest guidance, transparent processes, and
                dedicated support throughout their MBBS admission journey.
              </p>
              <div className="about-features stagger" style={{ marginTop: '28px' }}>
                <div className="about-feature reveal">
                  <div className="icon" aria-hidden="true">
                    &#10004;
                  </div>
                  <span>Honest &amp; Transparent</span>
                </div>
                <div className="about-feature reveal">
                  <div className="icon" aria-hidden="true">
                    &#10004;
                  </div>
                  <span>200+ College Partners</span>
                </div>
                <div className="about-feature reveal">
                  <div className="icon" aria-hidden="true">
                    &#10004;
                  </div>
                  <span>Expert Counsellors</span>
                </div>
                <div className="about-feature reveal">
                  <div className="icon" aria-hidden="true">
                    &#10004;
                  </div>
                  <span>24&times;7 Support</span>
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
            <span className="section-badge">What Drives Us</span>
            <h2>
              Our <span className="gradient-text">Mission &amp; Vision</span>
            </h2>
            <p>Built on values that put students first</p>
          </div>
          <div className="about-values stagger">
            {aboutValues.map((val) => (
              <div key={val.title} className="value-card reveal">
                <div className="value-icon" aria-hidden="true">
                  <span>{val.icon}</span>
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
            <span className="section-badge">Why Trust Us</span>
            <h2>
              Why Students <span className="gradient-text">Trust Career Tripod</span>
            </h2>
            <p>We are committed to making your medical education dreams come true</p>
          </div>
          <div className="why-grid stagger">
            {aboutWhyTrustUs.map((item) => (
              <div key={item.title} className="why-card reveal">
                <div className="why-icon" aria-hidden="true">
                  <span>{item.icon}</span>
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
