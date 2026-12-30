import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useEnquiryModal } from '../context/EnquiryModalContext';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname, hash } = useLocation();
  const { openEnquiryModal } = useEnquiryModal();
  const isLightPageTop =
    pathname === '/neet-pg' ||
    pathname === '/md-ms-admission' ||
    pathname === '/privacy-policy';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname, hash]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header>
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>

      <div
        className={`nav-overlay${menuOpen ? ' active' : ''}`}
        onClick={closeMenu}
        aria-hidden="true"
      />

      <nav
        className={`navbar navbar--floating has-transparent ${
          scrolled || isLightPageTop ? 'scrolled' : 'transparent'
        }`}
        aria-label="Primary"
      >
        <div className="container navbar-inner">
          <Link to="/" className="nav-brand" onClick={closeMenu}>
            <div className="nav-brand-icon">
              <img src="/images/aspire-logo.png" alt="Aspire Education Solution Logo" />
            </div>
            <div className="nav-brand-text">
              <span className="nav-brand-title">Aspire Education Solution</span>
              <span>Elegance in Education</span>
            </div>
          </Link>

          <div id="primary-nav" className={`nav-links${menuOpen ? ' open' : ''}`}>
            <div className="nav-links-tray">
              <NavLink
                to="/"
                end
                className={({ isActive }) => (isActive ? 'active' : undefined)}
                onClick={closeMenu}
              >
                Home
              </NavLink>
              <NavLink
                to="/mbbs"
                className={({ isActive }) => (isActive ? 'active' : undefined)}
                onClick={closeMenu}
              >
                MBBS
              </NavLink>
              <NavLink
                to="/neet-pg"
                className={({ isActive }) => (isActive ? 'active' : undefined)}
                onClick={closeMenu}
              >
                NEET PG
              </NavLink>
              <NavLink
                to="/md-ms-admission"
                className={({ isActive }) => (isActive ? 'active' : undefined)}
                onClick={closeMenu}
              >
                MD/MS
              </NavLink>
              <NavLink
                to="/about"
                className={({ isActive }) => (isActive ? 'active' : undefined)}
                onClick={closeMenu}
              >
                About
              </NavLink>
              <NavLink
                to="/privacy-policy"
                className={({ isActive }) => (isActive ? 'active' : undefined)}
                onClick={closeMenu}
              >
                Privacy
              </NavLink>
            </div>
            <div className="nav-cta">
              <button
                type="button"
                className="btn nav-cta-btn"
                onClick={() => {
                  closeMenu();
                  openEnquiryModal({
                    program:
                      pathname === '/neet-pg' || pathname === '/md-ms-admission'
                        ? 'NEET PG'
                        : 'MBBS',
                  });
                }}
              >
                <span>Apply Now</span>
                <span aria-hidden="true">&rarr;</span>
              </button>
            </div>
          </div>

          <button
            type="button"
            className={`nav-toggle${menuOpen ? ' active' : ''}`}
            aria-expanded={menuOpen}
            aria-controls="primary-nav"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>
        </div>
      </nav>
    </header>
  );
}
