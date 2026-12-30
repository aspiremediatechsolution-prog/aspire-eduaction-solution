import { Link } from 'react-router-dom';
import { CtaSection } from '../components/CtaSection';
import {
  HeroFloatingMedical3D,
  Scroll3DParallaxBand,
} from '../components/FloatingMedical3D';
import { SEO } from '../components/SEO';
import { useScrollReveal } from '../hooks/useScrollReveal';

const LAST_UPDATED = 'December 14, 2026';

const policyQuickLinks = [
  { to: '/privacy-policy#info-collected', label: 'Information Collected' },
  { to: '/privacy-policy#how-we-use', label: 'How We Use Data' },
  { to: '/privacy-policy#whatsapp-third-party', label: 'WhatsApp & Third Parties' },
  { to: '/privacy-policy#your-rights', label: 'Your Rights & Contact' },
];

const policyStats = [
  { target: 100, suffix: '%', label: 'Confidential Counselling' },
  { target: 0, suffix: '', label: 'Third-Party Data Sales' },
  { target: 10, suffix: '+ Yrs', label: 'Trusted Practice' },
  { target: 24, suffix: '×7', label: 'Grievance & Support Desk' },
];

const policySections = [
  {
    id: 'overview',
    number: '01',
    title: 'Overview & Commitment',
    paragraphs: [
      'Aspire Education Solution ("we", "our", or "us") respects your privacy and is committed to protecting the personal and academic information you share when exploring MBBS and NEET PG (MD/MS/DNB) admission guidance on aspireeducationsolution.in.',
      'This Privacy Policy explains what information we collect through our website and counselling enquiry forms, how we use it to assist your medical admission journey, and the choices you have regarding your data.',
    ],
  },
  {
    id: 'info-collected',
    number: '02',
    title: 'Information We Collect',
    paragraphs: [
      'We only ask for information that helps our senior counsellors evaluate your admission eligibility and suggest suitable NMC-recognized medical colleges.',
    ],
    bullets: [
      'Contact Details: Full name, 10-digit mobile number, city, and home state.',
      'Academic & Exam Details: Program preference (MBBS or NEET PG), NEET UG score (0–720) or NEET PG score/rank.',
      'Counselling Preferences: Preferred annual/course budget bracket and target quota options (Merit, Deemed, Management, or NRI/Sponsored).',
      'Direct Communications: Information you voluntarily share when calling +91 91150 30555, emailing info@aspireeducationsolution.in, or messaging our counselling desk on WhatsApp.',
    ],
  },
  {
    id: 'how-we-use',
    number: '03',
    title: 'How We Use Your Information',
    paragraphs: [
      'Your information is used strictly for academic counselling and admission coordination:',
    ],
    bullets: [
      'Evaluating realistic college and clinical branch options based on your NEET score, rank, category, and budget.',
      'Guiding you through MCC All India / Deemed University and State counselling registrations, choice filling, and reporting timelines.',
      'Providing fee structures, resident stipend details, service bond comparisons, and NRI sponsorship documentation checklists.',
      'Responding to follow-up queries and sharing important round-wise admission updates you request.',
    ],
  },
  {
    id: 'whatsapp-third-party',
    number: '04',
    title: 'Enquiry Forms, WhatsApp & Third-Party Services',
    paragraphs: [
      'When you submit the counselling form on any page or in our welcome enquiry dialog, the details you entered are formatted into a direct WhatsApp message to our official counselling number (+91 91150 30555) so you can review and send your enquiry directly.',
      'Interactions with WhatsApp or external university portals are governed by their respective privacy policies.',
    ],
  },
  {
    id: 'data-sharing',
    number: '05',
    title: 'Data Sharing & Confidentiality',
    paragraphs: [
      'We do not sell, rent, or trade student or parent contact details to third-party marketing agencies or unrelated lead aggregators.',
      'Information may only be shared with authorized internal counsellors or—strictly with your prior approval—during college application and reporting formalities with relevant medical institutions or counselling authorities.',
    ],
  },
  {
    id: 'security-retention',
    number: '06',
    title: 'Data Security & Retention',
    paragraphs: [
      'We follow reasonable administrative and organizational safeguards to keep student counselling records confidential and accessible only to authorized team members.',
      'We retain enquiry details only for as long as needed to support your active counselling cycle, comply with applicable legal obligations, or resolve queries—unless you request earlier deletion.',
    ],
  },
  {
    id: 'your-rights',
    number: '07',
    title: 'Your Rights & Grievance Contact',
    paragraphs: [
      'You have the right to review, update, or request deletion of the personal details you have shared with Aspire Education Solution, or opt out of counselling follow-ups at any time.',
      'To exercise these rights or ask any privacy-related questions, reach out to our office using the details below:',
    ],
  },
];

export function PrivacyPolicyPage() {
  useScrollReveal('privacy-policy');

  return (
    <>
      <SEO
        title="Privacy Policy | Aspire Education Solution"
        description="Read Aspire Education Solution's Privacy Policy covering how student NEET UG & NEET PG counselling enquiries, contact details, and preferences are handled transparently."
        canonical="https://aspireeducationsolution.in/privacy-policy"
      />

      {/* ========== LEGAL DOCUMENT MASTHEAD HERO ========== */}
      <section className="legal-hero-masthead" id="home">
        <div className="container">
          <div className="legal-masthead-card">
            <HeroFloatingMedical3D variant="privacy" tone="light" />
            <div className="legal-masthead-top">
              <div>
                <nav className="legal-masthead-crumb" aria-label="Breadcrumb">
                  <ol>
                    <li>
                      <Link to="/">Home</Link>
                    </li>
                    <li aria-hidden="true">/</li>
                    <li aria-current="page">Privacy Policy</li>
                  </ol>
                </nav>

                <div className="legal-masthead-badge">
                  <img
                    src="/images/aspire-logo.png"
                    alt=""
                    className="hero-bento-badge-logo"
                    aria-hidden="true"
                  />
                  <span>Updated {LAST_UPDATED} &middot; Student Data Protection</span>
                </div>

                <h1 className="legal-masthead-title">
                  Privacy and <span className="hero-bento-gradient-text">Policy</span>
                </h1>

                <p className="legal-masthead-desc">
                  Transparency is at the heart of Aspire Education Solution. Here is a clear
                  breakdown of what admission details we collect, how your enquiry is handled, and
                  how we protect your information.
                </p>

                <div className="legal-masthead-actions">
                  <Link to="/#contact-section" className="btn btn-primary">
                    Contact Counselling Desk &rarr;
                  </Link>
                  <Link to="/about" className="btn hero-bento-secondary-btn">
                    About Aspire Education Solution
                  </Link>
                </div>
              </div>

              <div className="legal-masthead-stats" aria-label="Privacy commitments">
                {policyStats.map((stat) => (
                  <div key={stat.label} className="legal-masthead-stat">
                    <strong>
                      {stat.target}
                      {stat.suffix}
                    </strong>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="legal-masthead-quicklinks" aria-label="Jump to policy section">
              <span className="legal-masthead-jump-label">Sections:</span>
              {policyQuickLinks.map((item) => (
                <Link key={item.to} to={item.to} className="legal-masthead-jump-pill">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========== SCROLL-ANIMATED 3D PRIVACY HIGHLIGHTS ========== */}
      <Scroll3DParallaxBand variant="privacy" />

      {/* ========== PRIVACY POLICY CONTENT ========== */}
      <section className="section section-alt legal-section" id="policy-details">
        <div className="container">
          <div className="legal-layout">
            <aside className="legal-toc" aria-label="Privacy policy sections">
              <div className="legal-toc-card">
                <span className="legal-toc-eyebrow">Quick Navigation</span>
                <h2>Policy Sections</h2>
                <nav aria-label="Table of contents">
                  <ol className="legal-toc-list">
                    {policySections.map((sec) => (
                      <li key={sec.id}>
                        <a href={`#${sec.id}`}>
                          <span className="legal-toc-num">{sec.number}</span>
                          <span>{sec.title}</span>
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>

                <div className="legal-toc-help">
                  <strong>Need data removal?</strong>
                  <p>Write to us anytime and our team will assist within 48 business hours.</p>
                  <a href="mailto:info@aspireeducationsolution.in" className="legal-toc-email">
                    info@aspireeducationsolution.in
                  </a>
                </div>
              </div>
            </aside>

            <div className="legal-articles">
              {policySections.map((sec) => (
                <article key={sec.id} id={sec.id} className="legal-card reveal">
                  <div className="legal-card-header">
                    <span className="legal-card-num" aria-hidden="true">
                      {sec.number}
                    </span>
                    <h2>{sec.title}</h2>
                  </div>

                  {sec.paragraphs.map((text) => (
                    <p key={text}>{text}</p>
                  ))}

                  {sec.bullets ? (
                    <ul className="legal-bullet-list">
                      {sec.bullets.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : null}

                  {sec.id === 'your-rights' ? (
                    <div className="legal-contact-box">
                      <div>
                        <span className="legal-contact-label">Delhi Office (Head Office)</span>
                        <strong>Aspire Education Solution</strong>
                        <p>
                          Gate No-5, Metro Station, A- 1504, 15th Floor Statesman House Barakhamba
                          Road, Connaught place, Barakhamba, New Delhi, Delhi 110001
                        </p>
                      </div>
                      <div className="legal-contact-links">
                        <a href="mailto:info@aspireeducationsolution.in">
                          <span aria-hidden="true">&#9993;</span> info@aspireeducationsolution.in
                        </a>
                        <a href="tel:+919115030555">
                          <span aria-hidden="true">&#128222;</span> +91 91150 30555
                        </a>
                        <Link to="/#contact-section">
                          <span aria-hidden="true">&#8594;</span> Open Counselling Form
                        </Link>
                      </div>
                    </div>
                  ) : null}
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========== CTA ========== */}
      <CtaSection
        heading="Have Questions About Your Counselling Enquiry?"
        description="Speak directly with our senior counsellors for transparent MBBS & NEET PG admission support."
      />
    </>
  );
}
