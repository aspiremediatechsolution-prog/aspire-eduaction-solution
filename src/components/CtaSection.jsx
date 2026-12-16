import { Link } from 'react-router-dom';

export function CtaSection({
  heading = 'Ready to Start Your MBBS Journey?',
  description = 'Get free expert counselling today and take the first step towards becoming a doctor.',
  primaryLabel = 'Apply Now',
  primaryIcon = '\u{1F4CB}',
  secondaryLabel = 'Free Counselling',
  secondaryIcon = '\u{1F4AC}',
  contactPath = '/#contact-section',
  showWhatsapp = true,
}) {
  return (
    <section className="cta-section">
      <div className="container">
        <div className="cta-content reveal-scale">
          <h2>{heading}</h2>
          <p>{description}</p>
          <div className="cta-buttons">
            <Link to={contactPath} className="btn btn-gold">
              {primaryIcon ? <span aria-hidden="true">{primaryIcon}</span> : null} {primaryLabel}
            </Link>
            <Link to={contactPath} className="btn btn-outline">
              {secondaryIcon ? <span aria-hidden="true">{secondaryIcon}</span> : null}{' '}
              {secondaryLabel}
            </Link>
            {showWhatsapp ? (
              <a
                href="https://wa.me/919115030555"
                className="btn btn-whatsapp"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp Us
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
