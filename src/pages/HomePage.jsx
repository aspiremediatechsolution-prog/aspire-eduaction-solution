import { Link } from 'react-router-dom';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { ContactSection } from '../components/ContactSection';
import { CtaSection } from '../components/CtaSection';
import { FaqAccordion } from '../components/FaqAccordion';
import { HomeCollegeShowcase } from '../components/HomeCollegeShowcase';
import { TestimonialsSlider } from '../components/TestimonialsSlider';
import { TiltCard } from '../components/TiltCard';
import { heroStats, homeWhyChooseUs, processSteps, services, gmbProfileUrl } from '../data/siteData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { SEO } from '../components/SEO';

export function HomePage() {
  useScrollReveal('home');

  return (
    <>
      <SEO
        title="Career Tripod | Your Trusted MBBS & NEET PG Admission Partner"
        description="Expert guidance for MBBS and NEET PG (MD/MS/DNB) admissions across India through Merit, Management, NRI, and Sponsored Seats."
        canonical="https://careertripod.in/"
      />

      {/* ========== HERO ========== */}
      <section className="hero-v2" id="home">
        <div className="hero-v2-bg" />

        <div className="hero-particles" aria-hidden="true">
          <div className="particle particle-1" />
          <div className="particle particle-2" />
          <div className="particle particle-3" />
          <div className="particle particle-4" />
          <div className="particle particle-5" />
          <div className="particle particle-6" />
          <div className="particle particle-7" />
          <div className="particle particle-8" />
        </div>

        <div className="hero-v2-grid-overlay" aria-hidden="true" />

        <div className="container">
          <div className="hero-v2-inner">
            <div className="hero-v2-left">
              <div className="hero-v2-badge">
                <span className="hero-v2-badge-dot" aria-hidden="true" />
                #1 MBBS Admission Consultancy in India
              </div>

              <h1 className="hero-v2-title">
                Your Gateway to{' '}
                <span className="hero-v2-gradient-text">Top Medical Colleges</span> in India
              </h1>

              <p className="hero-v2-desc">
                Expert Guidance for MBBS Admission through Management, NRI &amp; Sponsored Seats.
                Trusted by <strong>1000+ students</strong> to make their dream of becoming a doctor
                a reality.
              </p>

              <div className="hero-v2-actions">
                <Link to="/#contact-section" className="btn-v2 btn-v2-primary">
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
                    <polyline points="10 9 9 9 8 9" />
                  </svg>
                  Apply Now
                </Link>
                <Link to="/#contact-section" className="btn-v2 btn-v2-outline">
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
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                  Free Counselling
                </Link>
              </div>

              <div className="hero-v2-trust">
                <div className="hero-v2-trust-avatars" aria-hidden="true">
                  <div
                    className="hero-v2-trust-avatar"
                    style={{ background: 'linear-gradient(135deg, #1E5AA8, #3a7bd4)' }}
                  >
                    &#9786;
                  </div>
                  <div
                    className="hero-v2-trust-avatar"
                    style={{ background: 'linear-gradient(135deg, #0FA958, #34c97a)' }}
                  >
                    &#9786;
                  </div>
                  <div
                    className="hero-v2-trust-avatar"
                    style={{ background: 'linear-gradient(135deg, #5A2D91, #7b4ab5)' }}
                  >
                    &#9786;
                  </div>
                  <div
                    className="hero-v2-trust-avatar"
                    style={{ background: 'linear-gradient(135deg, #e67e22, #f39c12)' }}
                  >
                    &#9786;
                  </div>
                  <div className="hero-v2-trust-avatar hero-v2-trust-more">+996</div>
                </div>
                <div className="hero-v2-trust-text">
                  <strong>1000+</strong> Students Already Guided
                  <div className="hero-v2-trust-stars">
                    <span aria-hidden="true">&#9733;&#9733;&#9733;&#9733;&#9733;</span>{' '}
                    <span>4.9/5 Rating</span> &middot;{' '}
                    <a
                      href={gmbProfileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="gmb-hero-link"
                    >
                      Google Reviews &#8599;
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="hero-v2-right">
              <div className="hero-v2-visual">
                <div className="hero-v2-card hero-v2-card-main">
                  <div className="hero-v2-card-icon" aria-hidden="true">
                    <svg
                      width="36"
                      height="36"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                    </svg>
                  </div>
                  <div className="hero-v2-card-info">
                    <span className="hero-v2-card-label">NEET Score Required</span>
                    <span className="hero-v2-card-value">213 - 720+</span>
                  </div>
                  <div className="hero-v2-card-badge hero-v2-card-badge-green">Eligible</div>
                </div>

                <div className="hero-v2-card hero-v2-card-stat hero-v2-card-stat-1">
                  <div className="hero-v2-card-stat-icon" aria-hidden="true">
                    &#127891;
                  </div>
                  <div>
                    <span className="hero-v2-card-stat-num">200+</span>
                    <span className="hero-v2-card-stat-label">Colleges</span>
                  </div>
                </div>

                <div className="hero-v2-card hero-v2-card-stat hero-v2-card-stat-2">
                  <div className="hero-v2-card-stat-icon" aria-hidden="true">
                    &#127942;
                  </div>
                  <div>
                    <span className="hero-v2-card-stat-num">95%</span>
                    <span className="hero-v2-card-stat-label">Success</span>
                  </div>
                </div>

                <div className="hero-v2-glow-ring" aria-hidden="true" />

                <div className="hero-v2-center-visual">
                  <img
                    src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=500"
                    alt="Medical Student"
                    loading="eager"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="hero-v2-stats-bar">
            {heroStats.map((stat, idx) => (
              <div key={stat.label} style={{ display: 'contents' }}>
                {idx > 0 ? <div className="hero-v2-stat-divider" aria-hidden="true" /> : null}
                <div className="hero-v2-stat-item">
                  <span className="hero-v2-stat-number counter">
                    <AnimatedCounter target={stat.target} suffix={stat.suffix} />
                  </span>
                  <span className="hero-v2-stat-label">{stat.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== PROGRAMS (MBBS & NEET PG) ========== */}
      <section className="section section-alt" id="programs-section">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-badge">Specialized Tracks</span>
            <h2>
              Explore <span className="gradient-text">MBBS &amp; NEET PG</span> Programs
            </h2>
            <p>Dedicated counselling pathways for undergraduate MBBS and postgraduate MD/MS/DNB seats</p>
          </div>
          <div className="programs-grid stagger">
            <div className="program-card reveal">
              <span className="program-card-badge">UG Medical Admission</span>
              <h3>MBBS Admission in India</h3>
              <p>
                End-to-end NEET UG counselling for Government, Private, and 58+ Deemed Medical
                Universities across Merit, Management, NRI, and Sponsored Quotas.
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

            <div className="program-card reveal">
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

      {/* ========== FEATURED MBBS & NEET PG COLLEGES ========== */}
      <HomeCollegeShowcase />

      {/* ========== SERVICES ========== */}
      <section className="section" id="services-section">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-badge">What We Offer</span>
            <h2>
              Our <span className="gradient-text">Premium Services</span>
            </h2>
            <p>Comprehensive admission guidance for aspiring medical professionals</p>
          </div>
          <div className="services-grid stagger">
            {services.map((service) => (
              <TiltCard key={service.title} className="service-card tilt reveal">
                <div className="service-icon" aria-hidden="true">
                  {service.icon}
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <Link to="/#contact-section" className="service-link">
                  Learn More &#8594;
                </Link>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* ========== ABOUT SECTION ========== */}
      <section className="section section-alt about-section" id="about-section">
        <div className="container">
          <div className="about-grid">
            <div className="about-image-wrapper reveal-left">
              <img
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=700"
                alt="Our Counselling Team"
              />
              <div className="experience-badge">
                <span className="num">10+</span>
                <span className="txt">Years Exp</span>
              </div>
            </div>
            <div className="about-text reveal-right">
              <span className="about-subtitle">
                <span aria-hidden="true">&#9733;</span> Who We Are
              </span>
              <h2>
                India&apos;s Trusted <span className="gradient-text">MBBS Admission</span>{' '}
                Consultancy
              </h2>
              <p>
                Career Tripod was founded with a singular vision: to make quality medical education
                accessible to every deserving student. Over the past decade, we have helped
                thousands of students navigate the complex MBBS admission process.
              </p>
              <p>
                Our team comprises experienced medical education counsellors and career advisors who
                bring unmatched expertise to every interaction. We maintain partnerships with 200+
                top private medical colleges across India.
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

      {/* ========== ADMISSION PROCESS ========== */}
      <section className="section section-alt" id="process-section">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-badge">How It Works</span>
            <h2>
              Admission <span className="gradient-text">Process</span>
            </h2>
            <p>A simple and transparent 6-step process to secure your MBBS seat</p>
          </div>
          <div className="timeline">
            {processSteps.map((item, idx) => (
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

      {/* ========== WHY CHOOSE US ========== */}
      <section className="section" id="why-section">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-badge">Why Us</span>
            <h2>
              Why Choose <span className="gradient-text">Career Tripod</span>
            </h2>
            <p>We are committed to making your medical education dreams come true</p>
          </div>
          <div className="why-grid stagger">
            {homeWhyChooseUs.map((item) => (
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
