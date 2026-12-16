import { Link } from 'react-router-dom';
import { CtaSection } from '../components/CtaSection';
import { PageHero } from '../components/PageHero';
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
      'Career Tripod ("we", "our", or "us") respects your privacy and is committed to protecting the personal and academic information you share when exploring MBBS and NEET PG (MD/MS/DNB) admission guidance on careertripod.in.',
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
      'Direct Communications: Information you voluntarily share when calling +91 91150 30555, emailing info@careertripod.in, or messaging our counselling desk on WhatsApp.',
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
      'Our website also includes embedded Google Maps directions for our Navi Mumbai head office and links to our Google Business Profile. Interactions with WhatsApp, Google Maps, or external university portals are governed by their respective privacy policies.',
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
      'You have the right to review, update, or request deletion of the personal details you have shared with Career Tripod, or opt out of counselling follow-ups at any time.',
      'To exercise these rights or ask any privacy-related questions, reach out to our office using the details below:',
    ],
  },
];

export function PrivacyPolicyPage() {
  useScrollReveal('privacy-policy');

  return (
    <>
      <SEO
        title="Privacy Policy | Career Tripod"
        description="Read Career Tripod's Privacy Policy covering how student NEET UG & NEET PG counselling enquiries, contact details, and preferences are handled transparently."
        canonical="https://careertripod.in/privacy-policy"
      />

      {/* ========== PRIVACY POLICY HERO ========== */}
      <PageHero
        variant="about"
        breadcrumbLabel="Privacy Policy"
        badgeText={`Updated ${LAST_UPDATED} · Student Data Protection`}
        titleStart="Privacy and"
        titleHighlight="Policy"
        description="Transparency is at the heart of Career Tripod. Here is a clear breakdown of what admission details we collect, how your enquiry is handled, and how we protect your information."
        primaryAction={{
          to: '/#contact-section',
          label: 'Contact Counselling Desk',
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
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          ),
        }}
        secondaryAction={{
          to: '/about',
          label: 'About Career Tripod',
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
              <line x1="12" y1="16" x2="12" y2="12" />
              <line x1="12" y1="8" x2="12.01" y2="8" />
            </svg>
          ),
        }}
        quickLinks={policyQuickLinks}
        stats={policyStats}
      />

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
                  <a href="mailto:info@careertripod.in" className="legal-toc-email">
                    info@careertripod.in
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
                        <span className="legal-contact-label">Head Office</span>
                        <strong>Career Tripod</strong>
                        <p>
                          Unit No. 30, The Great Eastern Galleria, Sector 4, Nerul, Navi Mumbai,
                          Maharashtra &ndash; 400706
                        </p>
                      </div>
                      <div className="legal-contact-links">
                        <a href="mailto:info@careertripod.in">
                          <span aria-hidden="true">&#9993;</span> info@careertripod.in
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
