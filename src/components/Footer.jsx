import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-brand-lockup">
              <div className="footer-brand-logo">
                <img
                  src="/images/aspire-logo.png"
                  alt="Aspire Education Solution Logo"
                  loading="lazy"
                />
              </div>
              <h2>
                Aspire <span>Education Solution</span>
              </h2>
            </div>
            <p>
              Independent medical admission advisory helping aspiring doctors shortlist the right
              MBBS and NEET PG institutions with clear fee breakdowns, honest seat strategy, and
              calm end-to-end support.
            </p>
          </div>

          <div className="footer-col">
            <h3>Explore</h3>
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
            <h3>Admission Tracks</h3>
            <ul>
              <li>
                <Link to="/mbbs">&#8250; MBBS Advisory</Link>
              </li>
              <li>
                <Link to="/neet-pg">&#8250; NEET PG Strategy</Link>
              </li>
              <li>
                <Link to="/mbbs#quotas-section">&#8250; NRI Seat Support</Link>
              </li>
              <li>
                <Link to="/mbbs#quotas-section">&#8250; Management Quota</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col footer-offices">
            <h3>Our Offices</h3>
            <div className="footer-office-list">
              <div className="footer-office footer-office-head">
                <div className="footer-office-badge">HEAD OFFICE</div>
                <div className="footer-office-name">
                  <span aria-hidden="true">&#128205;</span> Delhi Office (Head Office)
                </div>
                <p>
                  Gate No-5, Metro Station, A- 1504, 15th Floor Statesman House Barakhamba Road,
                  Connaught place, Barakhamba, New Delhi, Delhi 110001
                </p>
              </div>

              <div className="footer-office">
                <div className="footer-office-badge footer-office-badge-branch">BRANCH OFFICE</div>
                <div className="footer-office-name">
                  <span aria-hidden="true">&#128205;</span> Lucknow Office
                </div>
                <p>
                  2nd Floor, 203 A, Felix Sq Rd, Sushant Golf City, Muzaffar Nagar Ghusval,
                  Lucknow, Uttar Pradesh 226030
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            &copy; 2026 Aspire Education Solution. All Rights Reserved. |{' '}
            <Link to="/privacy-policy">Privacy Policy</Link> |{' '}
            <Link to="/#contact-section">Terms</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
