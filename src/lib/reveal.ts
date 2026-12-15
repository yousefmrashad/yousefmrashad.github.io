// Per-element scroll-reveal action: attach with `use:reveal`.
// Svelte calls it when the element mounts and `destroy()` when it
// unmounts, so no onMount/global-query setup is needed. Browser-only:
// the reduced-motion check stays inside the action (never at module
// top level, where SSR/prerender would crash on `window`).
export function reveal(node: HTMLElement) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return; // no 'reveal-on' gate, no observer → content simply shows
  }

  document.documentElement.classList.add('reveal-on');

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        node.classList.add('in');
        observer.unobserve(node);
      }
    },
    { threshold: 0.12 }
  );

  observer.observe(node);

  return {
    destroy() {
      observer.disconnect();
    }
  };
}
