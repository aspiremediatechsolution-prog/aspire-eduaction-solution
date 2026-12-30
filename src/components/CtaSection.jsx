import { Link } from 'react-router-dom';
import { AspireIcon } from './AspireIcon';

export function CtaSection({
  heading = 'Plan Your Medical Seat With Clarity',
  description = 'Book a free counselling conversation to map out realistic colleges, total fees, and round-by-round deadlines.',
  primaryLabel = 'Book Free Call',
  primaryIcon = 'clipboard',
  secondaryLabel = 'Talk to an Advisor',
  secondaryIcon = 'message',
  contactPath = '/#contact-section',
  showWhatsapp = true,
}) {
  return (
    <section className="cta-section">
      <div className="container">
        <div className="cta-content reveal-scale">
          <div className="cta-brand-emblem" aria-hidden="true">
            <img src="/images/aspire-logo.png" alt="" loading="lazy" />
          </div>
          <h2>{heading}</h2>
          <p>{description}</p>
          <div className="cta-buttons">
            <Link to={contactPath} className="btn btn-gold">
              {primaryIcon ? <AspireIcon name={primaryIcon} size={17} /> : null} {primaryLabel}
            </Link>
            <Link to={contactPath} className="btn btn-outline">
              {secondaryIcon ? <AspireIcon name={secondaryIcon} size={17} /> : null}{' '}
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
