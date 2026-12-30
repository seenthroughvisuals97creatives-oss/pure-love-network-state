/* =====================================================================
   js/about.js — THE BELL, ITS POPUP, AND THE "GO DOWN" HINT
   Words: data/about.js.   Looks: css/theme.css.
   The bell is inside the lift (top right). It appears once the lift doors have opened,
   and it breathes slowly (never a flash). Tapping it opens the About popup.
   ===================================================================== */
PLNS.about = (function () {
  const A = (typeof PLNS_ABOUT !== 'undefined') ? PLNS_ABOUT : null;
  const btn = document.getElementById('about-btn');
  if (!A || !btn) return {};
  btn.setAttribute('aria-label', A.buttonLabel || 'About this building');
  btn.title = A.buttonLabel || 'About this building';

  function open() {
    const box = document.createElement('div'); box.className = 'about-body';
    A.sections.forEach(sec => {
      if (sec.heading) { const h = document.createElement('h3'); h.textContent = sec.heading; box.appendChild(h); }
      (sec.paragraphs || []).forEach(t => { const p = document.createElement('p'); p.textContent = t; box.appendChild(p); });
    });
    PLNS.popup.open({ title: A.title, node: box });
  }
  btn.addEventListener('click', e => { e.stopPropagation(); open(); });

  // A quiet line after the first swipe up: "To go down, use the lift control". It fades by itself.
  let hinted = false, hintTimer = null;
  function hint() {
    if (hinted || !A.goDownHint) return;
    hinted = true;
    const host = document.querySelector('.lift-interior'); if (!host) return;
    const h = document.createElement('p'); h.className = 'lift-hint'; h.setAttribute('role', 'status');
    h.textContent = A.goDownHint; host.appendChild(h);
    requestAnimationFrame(() => h.classList.add('show'));
    hintTimer = setTimeout(() => { h.classList.remove('show'); setTimeout(() => h.remove(), 1600); }, 4800);
  }
  return { open, hint };
})();
