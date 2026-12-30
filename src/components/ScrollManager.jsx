import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const routeTitles = {
  '/': 'Aspire Education Solution | Your Trusted MBBS Admission Partner',
  '/mbbs': 'MBBS Admission in India | Aspire Education Solution',
  '/neet-pg': 'NEET PG (MD/MS/DNB) Admission & Counselling | Aspire Education Solution',
  '/md-ms-admission': 'NEET PG 2026 — MD & MS Admission Guide | Aspire Education Solution',
  '/about': 'About Us | Aspire Education Solution',
  '/privacy-policy': 'Privacy Policy | Aspire Education Solution',
};

export function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  const reducedMotion = usePrefersReducedMotion();
  const prevPathRef = useRef(pathname);

  useEffect(() => {
    if (routeTitles[pathname]) {
      document.title = routeTitles[pathname];
    }
  }, [pathname]);

  useEffect(() => {
    const prevPath = prevPathRef.current;
    prevPathRef.current = pathname;

    // Show a crisp, fast loader transition when switching pages
    if (prevPath !== pathname && !reducedMotion && typeof window.AspireLoader?.flash === 'function') {
      window.AspireLoader.flash(650);
    }
  }, [pathname, reducedMotion]);

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      const timer = window.setTimeout(() => {
        const target = document.getElementById(targetId);
        if (target) {
          const navbar = document.querySelector('.navbar');
          const navHeight = navbar ? navbar.offsetHeight : 0;
          const top = target.getBoundingClientRect().top + window.scrollY - navHeight;
          window.scrollTo({
            top,
            behavior: reducedMotion ? 'auto' : 'smooth',
          });
        }
      }, 40);
      return () => window.clearTimeout(timer);
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
    return undefined;
  }, [pathname, hash, key, reducedMotion]);

  return null;
}
