import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname, hash } = useLocation();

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

  const applyTarget =
    pathname === '/mbbs'
      ? '/mbbs#contact-section'
      : pathname === '/neet-pg'
        ? '/neet-pg#contact-section'
        : pathname === '/md-ms-admission'
          ? '/md-ms-admission#contact-section'
          : '/#contact-section';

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
        className={`navbar has-transparent ${scrolled ? 'scrolled' : 'transparent'}`}
        aria-label="Primary"
      >
        <div className="container">
          <Link to="/" className="nav-brand" onClick={closeMenu}>
            <div className="nav-brand-icon">
              <img src="/images/logo-removebg-preview.png" alt="Career Tripod Logo" />
            </div>
            <div className="nav-brand-text">
              <span className="nav-brand-title">Career Tripod</span>
              <span>Your Trusted Medical Partner</span>
            </div>
          </Link>

          <div id="primary-nav" className={`nav-links${menuOpen ? ' open' : ''}`}>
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
              MD/MS Admission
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
              Privacy Policy
            </NavLink>
            <div className="nav-cta">
              <Link to={applyTarget} className="btn btn-gold" onClick={closeMenu}>
                Apply Now
              </Link>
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
