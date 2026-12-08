import { useEffect } from 'react';

/**
 * Fades elements with the class "reveal" in as they scroll into view.
 * Only runs when the visitor has not asked for reduced motion; otherwise everything is shown at once.
 */
export function useReveal() {
  useEffect(() => {
    const root = document.documentElement;
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    const els = [...document.querySelectorAll('.reveal')];
    // Anything already on screen is shown immediately, without waiting for the observer.
    els.forEach((el) => { if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('in'); else io.observe(el); });
    root.classList.add('motion');
    return () => io.disconnect();
  }, []);
}
