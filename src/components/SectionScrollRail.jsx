import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const SECTION_LABELS = {
  home: 'Top',
  'programs-section': 'Programs',
  'predictor-section': 'Predictor',
  'featured-colleges-section': 'Colleges',
  'btech-mba-section': 'B.Tech/MBA',
  'services-section': 'Services',
  'about-section': 'About',
  'process-section': 'Roadmap',
  'why-section': 'Why Us',
  'testimonials-section': 'Reviews',
  'faq-section': 'FAQ',
  'contact-section': 'Contact',
  'quotas-section': 'Quotas',
  'deemed-universities-section': 'Deemed',
  'mbbs-process-section': 'Roadmap',
  'mbbs-eligibility-section': 'Eligibility',
  'pg-tracks-section': 'Tracks',
  'pg-branches-section': 'Branches',
  'pg-colleges-section': 'PG List',
  'pg-process-section': 'Roadmap',
  'pg-documents-section': 'Documents',
  'story-section': 'Our Story',
  'values-section': 'Mission',
  'trust-section': 'Trust',
};

function formatFallbackLabel(id) {
  return id
    .replace(/-section$/i, '')
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

/**
 * Returns the element's true layout top relative to the document,
 * ignoring scroll-driven CSS transforms (translate / scale).
 */
function getDocumentTop(el) {
  let top = 0;
  let node = el;
  while (node) {
    top += node.offsetTop;
    node = node.offsetParent;
  }
  return top;
}

export function SectionScrollRail() {
  const { pathname } = useLocation();
  const reducedMotion = usePrefersReducedMotion();
  const [sections, setSections] = useState([]);
  const [activeId, setActiveId] = useState('');
  const [visible, setVisible] = useState(false);
  const fillRef = useRef(null);

  useEffect(() => {
    const collect = () => {
      const nodes = Array.from(document.querySelectorAll('main > section[id]'));
      const list = nodes.map((node) => ({
        id: node.id,
        label: SECTION_LABELS[node.id] || formatFallbackLabel(node.id),
      }));
      setSections(list);
      setActiveId((prev) =>
        list.some((item) => item.id === prev) ? prev : list[0]?.id || ''
      );
    };

    const rafId = window.requestAnimationFrame(collect);
    const timer = window.setTimeout(collect, 150);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(timer);
    };
  }, [pathname]);

  useEffect(() => {
    if (!sections.length) return undefined;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      const vh = window.innerHeight || 1;
      const docHeight = document.documentElement.scrollHeight;
      const atBottom = scrollY + vh >= docHeight - 4;

      const nextVisible = scrollY > 180;
      setVisible((prev) => (prev === nextVisible ? prev : nextVisible));

      const positions = sections.map((sec) => {
        const el = document.getElementById(sec.id);
        return el ? getDocumentTop(el) : null;
      });

      const triggerY = scrollY + vh * 0.35;
      let activeIdx = 0;

      if (atBottom) {
        activeIdx = sections.length - 1;
      } else {
        for (let i = 0; i < sections.length; i += 1) {
          const top = positions[i];
          if (top !== null && top <= triggerY) {
            activeIdx = i;
          }
        }
      }

      const nextActiveId = sections[activeIdx].id;
      setActiveId((prev) => (prev === nextActiveId ? prev : nextActiveId));

      if (fillRef.current) {
        let ratio = 0;
        if (sections.length > 1) {
          if (atBottom || activeIdx === sections.length - 1) {
            ratio = 1;
          } else {
            const curTop = positions[activeIdx];
            const nextTop = positions[activeIdx + 1];
            const span =
              curTop !== null && nextTop !== null ? Math.max(1, nextTop - curTop) : 1;
            const segProgress =
              curTop !== null ? Math.min(1, Math.max(0, (triggerY - curTop) / span)) : 0;
            ratio = (activeIdx + segProgress) / (sections.length - 1);
          }
        }
        fillRef.current.style.transform = `scaleY(${Math.min(1, Math.max(0, ratio)).toFixed(4)})`;
      }
    };

    const schedule = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [sections]);

  if (sections.length < 3) return null;

  const jumpTo = (id) => {
    if (id === 'home') {
      window.scrollTo({
        top: 0,
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
      return;
    }

    const el = document.getElementById(id);
    if (!el) return;
    const nav = document.querySelector('.navbar');
    const currentNavH = nav ? nav.offsetHeight : 64;
    const rawTop = getDocumentTop(el);
    // Navbar shrinks to 64px once scrolled past 140px
    const navOffset = rawTop > 140 ? Math.min(currentNavH, 64) : currentNavH;
    const top = Math.max(0, rawTop - navOffset + 2);

    window.scrollTo({
      top,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <nav
      className={`section-scroll-rail${visible ? ' is-visible' : ''}`}
      aria-label="Page sections"
    >
      <div className="section-scroll-rail-track" aria-hidden="true">
        <div
          ref={fillRef}
          className="section-scroll-rail-fill"
          style={{ transform: 'scaleY(0)' }}
        />
      </div>
      <ul className="section-scroll-rail-list">
        {sections.map((sec) => {
          const isActive = sec.id === activeId;
          return (
            <li key={sec.id}>
              <button
                type="button"
                className={`section-scroll-dot${isActive ? ' is-active' : ''}`}
                aria-label={`Jump to ${sec.label}`}
                aria-current={isActive ? 'location' : undefined}
                onClick={() => jumpTo(sec.id)}
              >
                <span className="section-scroll-label">{sec.label}</span>
                <span className="section-scroll-pip" aria-hidden="true" />
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
