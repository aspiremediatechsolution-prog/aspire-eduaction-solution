import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const routeTitles = {
  '/': 'Career Tripod | Your Trusted MBBS Admission Partner',
  '/mbbs': 'MBBS Admission in India | Career Tripod',
  '/neet-pg': 'NEET PG (MD/MS/DNB) Admission & Counselling | Career Tripod',
  '/md-ms-admission': 'NEET PG 2026 — MD & MS Admission Guide | Career Tripod',
  '/about': 'About Us | Career Tripod',
};

export function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (routeTitles[pathname]) {
      document.title = routeTitles[pathname];
    }
  }, [pathname]);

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
