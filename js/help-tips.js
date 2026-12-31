/* "?" help bubbles (toggletips).
   Markup: a .tipw wrapper with a button.qm (aria-expanded, aria-controls="ID") and a span.bubble#ID (hidden).
   Bubbles are position:fixed and placed from the button, so no frame, card or sticky bar can clip them. */
(() => {
  'use strict';
  const EDGE = 12; // minimum distance to the window edge
  const openButton = () => document.querySelector('.qm[aria-expanded="true"]');
  const bubbleOf = button => document.getElementById(button.getAttribute('aria-controls'));

  function setOpen(button, open) {
    button.setAttribute('aria-expanded', String(open));
    bubbleOf(button).hidden = !open;
  }
  function close() {
    const button = openButton();
    if (button) setOpen(button, false);
  }
  function place(button) {
    const bubble = bubbleOf(button);
    const box = button.getBoundingClientRect();
    const center = box.left + box.width / 2;
    bubble.style.left = '0px';
    bubble.style.top = '0px';
    const { offsetWidth: width, offsetHeight: height } = bubble;
    const left = Math.max(EDGE, Math.min(center - 22, innerWidth - EDGE - width));
    const below = box.bottom + 10;
    const above = box.top - 10 - height;
    const up = below + height > innerHeight - EDGE && above > 70;
    bubble.style.left = `${left}px`;
    bubble.style.top = `${up ? above : below}px`;
    bubble.classList.toggle('up', up);
    bubble.style.setProperty('--ax', `${Math.max(10, Math.min(width - 20, center - left - 5))}px`);
  }

  document.addEventListener('click', e => {
    const button = e.target.closest('.qm');
    const opening = button && button !== openButton();
    close(); // a click anywhere else, including on a bubble, closes it
    if (!opening) return;
    setOpen(button, true);
    place(button);
  });
  addEventListener(
    'scroll',
    () => {
      const button = openButton();
      if (!button) return;
      const box = button.getBoundingClientRect();
      if (box.bottom < 0 || box.top > innerHeight) close();
      else place(button);
    },
    { passive: true },
  );
  addEventListener('resize', close);
  document.addEventListener('keydown', e => {
    const button = e.key === 'Escape' && openButton();
    if (!button) return;
    close();
    button.focus();
  });
})();
