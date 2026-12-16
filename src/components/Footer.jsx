import { Link } from 'react-router-dom';
import { gmbProfileUrl, presenceCities } from '../data/siteData';

const HEAD_OFFICE_MAP_EMBED_URL =
  'https://maps.google.com/maps?q=The+Great+Eastern+Galleria,+Sector+4,+Nerul,+Navi+Mumbai,+Maharashtra+400706&t=&z=16&ie=UTF8&iwloc=&output=embed';

function GmbLogo({ size = 22 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="gmb-svg-logo"
    >
      {/* Google Business Profile storefront + Google G emblem */}
      <path
        d="M3 9.5L4.4 4.5H19.6L21 9.5C21 11.1 19.7 12.4 18.1 12.4C16.7 12.4 15.6 11.4 15.3 10.1C15 11.4 13.8 12.4 12.4 12.4C11 12.4 9.8 11.4 9.5 10.1C9.2 11.4 8 12.4 6.6 12.4C4.7 12.4 3 11.1 3 9.5Z"
        fill="#4285F4"
      />
      <path
        d="M4.5 11.8V19.5H19.5V11.8"
        stroke="#4285F4"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="rgba(66,133,244,0.14)"
      />
      <path
        d="M15.8 15.6C15.8 15.3 15.77 15.05 15.72 14.8H12.2V16.35H14.23C14.14 16.82 13.87 17.22 13.46 17.48V18.49H14.68C15.4 17.83 15.8 16.82 15.8 15.6Z"
        fill="#4285F4"
      />
      <path
        d="M12.2 19.2C13.21 19.2 14.06 18.87 14.68 18.3L13.46 17.35C13.12 17.58 12.7 17.71 12.2 17.71C11.22 17.71 10.39 17.05 10.09 16.16H8.83V17.14C9.45 18.36 10.72 19.2 12.2 19.2Z"
        fill="#34A853"
      />
      <path
        d="M10.09 16.16C10.01 15.93 9.97 15.69 9.97 15.45C9.97 15.2 10.01 14.96 10.09 14.74V13.76H8.83C8.57 14.27 8.42 14.84 8.42 15.45C8.42 16.05 8.57 16.63 8.83 17.14L10.09 16.16Z"
        fill="#FBBC05"
      />
      <path
        d="M12.2 13.18C12.75 13.18 13.24 13.37 13.63 13.74L14.71 12.66C14.06 12.05 13.21 11.68 12.2 11.68C10.72 11.68 9.45 12.52 8.83 13.75L10.09 14.73C10.39 13.84 11.22 13.18 12.2 13.18Z"
        fill="#EA4335"
      />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h2>
              Career <span>Tripod</span>
            </h2>
            <p>
              Your Trusted MBBS &amp; NEET PG Admission Partner. Guiding students to their medical
              education dreams for over a decade with transparency, trust, and excellence.
            </p>

            <a
              href={gmbProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-gmb-badge"
            >
              <span className="footer-gmb-logo-wrap" aria-hidden="true">
                <GmbLogo size={24} />
              </span>
              <span className="footer-gmb-badge-text">
                <strong>Google Business Profile</strong>
                <span>4.9 &#9733; Verified Reviews &amp; Maps &#8599;</span>
              </span>
            </a>
          </div>

          <div className="footer-col">
            <h3>Quick Links</h3>
            <ul>
              <li>
                <Link to="/">&#8250; Home</Link>
              </li>
              <li>
                <Link to="/mbbs">&#8250; MBBS Admission</Link>
              </li>
              <li>
                <Link to="/neet-pg">&#8250; NEET PG Admission</Link>
              </li>
              <li>
                <Link to="/md-ms-admission">&#8250; MD/MS Admission</Link>
              </li>
              <li>
                <Link to="/about">&#8250; About Us</Link>
              </li>
              <li>
                <Link to="/privacy-policy">&#8250; Privacy Policy</Link>
              </li>
              <li>
                <Link to="/#contact-section">&#8250; Contact</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>Our Services</h3>
            <ul>
              <li>
                <Link to="/mbbs">&#8250; MBBS Guidance</Link>
              </li>
              <li>
                <Link to="/neet-pg">&#8250; NEET PG Counselling</Link>
              </li>
              <li>
                <Link to="/mbbs#quotas-section">&#8250; NRI Quota</Link>
              </li>
              <li>
                <Link to="/mbbs#quotas-section">&#8250; Management Quota</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col footer-offices">
            <h3>Our Offices</h3>
            <div className="footer-office footer-office-head">
              <div className="footer-office-badge">HEAD OFFICE</div>
              <div className="footer-office-name">
                <span aria-hidden="true">&#128205;</span> Mumbai (Head Office)
              </div>
              <p>Unit No. 30, The Great Eastern Galleria, Sector 4, Nerul, Navi Mumbai &ndash; 400706</p>
            </div>

            <div className="footer-presence">
              <h4>
                <span aria-hidden="true">&#127758;</span> Our Presence
              </h4>
              <div className="footer-presence-tags">
                {presenceCities.map((city) => (
                  <span key={city} className="presence-tag">
                    {city}
                  </span>
                ))}
              </div>
              <p className="footer-presence-text">
                We are expanding our presence across India to serve students better. Wherever you
                are, our expert team is just a call away.
              </p>
            </div>

            <div className="footer-contact-item">
              <span aria-hidden="true">&#128222;</span>
              <p>+91 91150 30555</p>
            </div>
            <div className="footer-contact-item">
              <span aria-hidden="true">&#9993;</span>
              <p>info@careertripod.in</p>
            </div>
          </div>
        </div>

        {/* Exact Google Map Location + GMB Card inside Footer */}
        <div className="footer-location-box">
          <div className="footer-location-header">
            <div className="footer-location-title-group">
              <span className="footer-gmb-logo-wrap" aria-hidden="true">
                <GmbLogo size={26} />
              </span>
              <div>
                <h3>Career Tripod &ndash; Exact Office Location</h3>
                <p>
                  Unit No. 30, The Great Eastern Galleria, Sector 4, Nerul, Navi Mumbai, Maharashtra
                  400706
                </p>
              </div>
            </div>
            <a
              href={gmbProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-gmb-link"
            >
              <GmbLogo size={18} />
              <span>Open Google Business Profile &amp; Directions &#8599;</span>
            </a>
          </div>

          <div className="footer-map-frame-wrap">
            <iframe
              title="Career Tripod Head Office Location on Google Maps"
              src={HEAD_OFFICE_MAP_EMBED_URL}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            &copy; 2024 Career Tripod. All Rights Reserved. |{' '}
            <Link to="/privacy-policy">Privacy Policy</Link> |{' '}
            <Link to="/#contact-section">Terms</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
