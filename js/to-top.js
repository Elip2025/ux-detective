/* Back to top: appears after one screen of scrolling; the ring shows how far down the page you are. */
(() => {
  'use strict';
  const button = document.getElementById('toTop');
  const ring = button.querySelector('.ring');
  const update = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    const progress = max > 0 ? Math.min(100, (scrollY / max) * 100) : 0;
    button.hidden = scrollY < Math.min(600, innerHeight * 0.8);
    ring.style.strokeDashoffset = String(100 - progress);
  };
  addEventListener('scroll', update, { passive: true });
  update();
  button.addEventListener('click', () => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    document.querySelector('.brand').focus({ preventScroll: true });
  });
})();
