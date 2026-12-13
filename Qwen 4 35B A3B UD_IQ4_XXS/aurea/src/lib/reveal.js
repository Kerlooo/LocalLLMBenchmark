/**
 * Azione Svelte `use:reveal` — aggiunge la classe `is-visible`
 * quando l'elemento entra nel viewport, per le animazioni di
 * comparsa allo scroll. Rispetta prefers-reduced-motion.
 */

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export function reveal(node, { threshold = 0.12, delay = 0 } = {}) {
  if (prefersReducedMotion()) return;

  node.classList.add('reveal');
  if (delay) node.style.transitionDelay = `${delay}ms`;

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          node.classList.add('is-visible');
          observer.unobserve(node);
        }
      }
    },
    { threshold, rootMargin: '0px 0px -8% 0px' },
  );

  observer.observe(node);

  return {
    destroy() {
      observer.disconnect();
    },
  };
}