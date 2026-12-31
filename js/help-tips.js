/* help-tips.js: "?" toggletips shared by Lab apps (same behaviour as Override's).
   Markup: <span class="tipw"><button type="button" class="qm" aria-expanded="false" aria-controls="ID">
   <span aria-hidden="true">?</span><span class="vh">What is …?</span></button>
   <span class="bubble" id="ID" role="note" hidden>Text</span></span>
   Bubbles are position:fixed, so no frame or card can clip them. Override has its own copy: do not load both. */
(() => {
  const all = () => document.querySelectorAll('.qm[aria-expanded="true"]');
  const bubbleOf = q => document.getElementById(q.getAttribute('aria-controls'));
  const close = except => all().forEach(q => { if (q !== except) { q.setAttribute('aria-expanded', 'false'); const b = bubbleOf(q); if (b) b.hidden = true; } });
  function place(q) {
    const b = bubbleOf(q), r = q.getBoundingClientRect(), m = 12;
    b.style.left = '0px'; b.style.top = '0px';
    const w = b.offsetWidth, h = b.offsetHeight;
    let left = r.left + r.width / 2 - 22; left = Math.max(m, Math.min(left, innerWidth - m - w));
    const below = r.bottom + 10, above = r.top - 10 - h, up = below + h > innerHeight - m && above > 70;
    b.style.left = left + 'px'; b.style.top = (up ? above : below) + 'px';
    b.classList.toggle('up', up);
    b.style.setProperty('--ax', Math.max(10, Math.min(w - 20, r.left + r.width / 2 - left - 5)) + 'px');
  }
  document.addEventListener('click', e => {
    const q = e.target.closest('.qm');
    if (!q) { close(); return; }
    e.preventDefault();
    const open = q.getAttribute('aria-expanded') !== 'true';
    close(q); q.setAttribute('aria-expanded', String(open)); bubbleOf(q).hidden = !open;
    if (open) place(q);
  });
  addEventListener('scroll', () => { const q = document.querySelector('.qm[aria-expanded="true"]'); if (!q) return; const r = q.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) close(); else place(q); }, { passive: true });
  addEventListener('resize', () => close());
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { const q = document.querySelector('.qm[aria-expanded="true"]'); if (q) { close(); q.focus(); } } });
})();
