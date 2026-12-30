import { useEffect, useState } from 'react';
import { useEnquiryModal } from '../context/EnquiryModalContext';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { AspireIcon } from './AspireIcon';

export function QuickConnectFab() {
  const { openEnquiryModal } = useEnquiryModal();
  const [showTop, setShowTop] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <div className="quick-fab-dock" aria-label="Quick actions">
      <button
        type="button"
        className="quick-fab-pill quick-fab-counsel"
        onClick={() => openEnquiryModal()}
        aria-label="Open free admission counselling form"
      >
        <AspireIcon name="clipboard" size={16} />
        <span className="quick-fab-label">Book Counselling</span>
      </button>

      <a
        href="https://wa.me/919115030555"
        target="_blank"
        rel="noopener noreferrer"
        className="quick-fab-circle quick-fab-wa"
        aria-label="Chat with Aspire Education Solution on WhatsApp"
        title="WhatsApp Us"
      >
        <AspireIcon name="message" size={19} />
      </a>

      <button
        type="button"
        className={`quick-fab-circle quick-fab-top${showTop ? ' visible' : ''}`}
        aria-label="Back to Top"
        onClick={scrollToTop}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polyline points="18 15 12 9 6 15" />
        </svg>
      </button>
    </div>
  );
}
