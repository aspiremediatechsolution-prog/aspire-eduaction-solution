import { useEffect } from 'react';
import { usePrefersReducedMotion } from './usePrefersReducedMotion';

const REVEAL_SELECTOR = '.reveal, .reveal-left, .reveal-right, .reveal-scale, .reveal-up-tilt';

/**
 * Observes `.reveal*` elements (including dynamically added ones via MutationObserver)
 * and marks them `.revealed` as they enter the viewport. Also sets a subtle
 * stagger index CSS custom property (`--stagger-idx`) on children of `.stagger`.
 */
export function useScrollReveal(triggerKey) {
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const applyStaggerIndexes = (root = document) => {
      root.querySelectorAll('.stagger').forEach((group) => {
        Array.from(group.children).forEach((child, index) => {
          if (child instanceof HTMLElement && !child.style.getPropertyValue('--stagger-idx')) {
            child.style.setProperty('--stagger-idx', String(index));
          }
        });
      });
    };

    const revealImmediately = (els) => {
      els.forEach((el) => el.classList.add('revealed'));
    };

    applyStaggerIndexes();

    const initialElements = Array.from(document.querySelectorAll(REVEAL_SELECTOR));
    if (!initialElements.length && typeof MutationObserver === 'undefined') {
      return undefined;
    }

    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
      revealImmediately(initialElements);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -36px 0px' }
    );

    const observeElement = (el) => {
      if (!(el instanceof Element) || el.classList.contains('revealed')) return;
      // Immediately reveal anything already visible above or inside the viewport
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.94 && rect.bottom > 0) {
        el.classList.add('revealed');
        return;
      }
      observer.observe(el);
    };

    initialElements.forEach(observeElement);

    // Watch for newly mounted elements (tabs, search results, filters)
    const mutationObserver = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (!(node instanceof Element)) return;
          if (node.matches('.stagger')) applyStaggerIndexes(node.parentElement || document);
          if (node.matches(REVEAL_SELECTOR)) {
            observeElement(node);
          }
          node.querySelectorAll?.(REVEAL_SELECTOR).forEach(observeElement);
        });
      });
    });

    const mainEl = document.getElementById('main-content') || document.body;
    mutationObserver.observe(mainEl, { childList: true, subtree: true });

    // Safety fallback: ensure elements skipped by fast programmatic jumps still reveal
    const handleScrollFallback = () => {
      document.querySelectorAll(REVEAL_SELECTOR).forEach((el) => {
        if (el.classList.contains('revealed')) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 1.02) {
          el.classList.add('revealed');
          observer.unobserve(el);
        }
      });
    };

    let scrollTimer = 0;
    const onScroll = () => {
      if (scrollTimer) return;
      scrollTimer = window.setTimeout(() => {
        scrollTimer = 0;
        handleScrollFallback();
      }, 160);
    };

    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
      window.removeEventListener('scroll', onScroll);
      if (scrollTimer) window.clearTimeout(scrollTimer);
    };
  }, [triggerKey, reducedMotion]);
}
