export const reducedMotion = !!(typeof window !== 'undefined' && window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);

export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

export const EASE_OUT = 'cubic-bezier(.16,1,.3,1)';
export const EASE_IO = 'cubic-bezier(.65,0,.35,1)';

// Shared Lenis instance (smooth scrolling). Set by App, read by anything that needs to lock or jump scroll.
export const smooth = { lenis: null };

export function scrollToTop() {
  if (smooth.lenis) smooth.lenis.scrollTo(0, { immediate: true, force: true });
  window.scrollTo(0, 0);
}

// Fade-and-rise for [data-reveal] elements that start below the fold.
export function setupReveals() {
  if (reducedMotion || !window.IntersectionObserver) return () => {};
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    io.unobserve(el);
    el.style.opacity = '';
    el.animate && el.animate(
      [{ opacity: 0, transform: 'translateY(32px)' }, { opacity: 1, transform: 'none' }],
      { duration: 950, easing: EASE_OUT, delay: (+el.dataset.order || 0) * 80, fill: 'backwards' }
    );
  }), { rootMargin: '0px 0px -8% 0px' });

  let i = 0, lastParent = null;
  document.querySelectorAll('[data-reveal]').forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;
    i = el.parentElement === lastParent ? i + 1 : 0;
    lastParent = el.parentElement;
    el.dataset.order = Math.min(i, 4);
    el.style.opacity = '0';
    io.observe(el);
  });
  return () => io.disconnect();
}
