/* =====================================================================
   js/about.js — THE BELL, ITS POPUP, AND THE LIFT HINTS
   Words: data/about.js.   Looks: css/theme.css.
   The bell is inside the lift (top right). It appears once the lift doors have opened,
   and it glows softly (never a flash). Tapping it opens the About popup.
   In the words, **double stars** make bold text.
   ===================================================================== */
PLNS.about = (function () {
  const A = (typeof PLNS_ABOUT !== 'undefined') ? PLNS_ABOUT : null;
  const btn = document.getElementById('about-btn');
  if (!A || !btn) return {};
  btn.setAttribute('aria-label', A.buttonLabel || 'About this building');
  btn.title = A.buttonLabel || 'About this building';

  // text with **bold** parts, built safely (no HTML is ever inserted)
  function rich(node, text) {
    String(text).split('**').forEach((part, i) => {
      if (!part) return;
      if (i % 2) { const b = document.createElement('strong'); b.textContent = part; node.appendChild(b); }
      else node.appendChild(document.createTextNode(part));
    });
    return node;
  }

  function open() {
    const box = document.createElement('div'); box.className = 'about-body';
    A.sections.forEach(sec => {
      if (sec.heading) { const h = document.createElement('h3'); h.textContent = sec.heading; box.appendChild(h); }
      (sec.paragraphs || []).forEach(t => box.appendChild(rich(document.createElement('p'), t)));
      if (sec.list) { const ul = document.createElement('ul'); ul.className = 'pop-list'; sec.list.forEach(t => ul.appendChild(rich(document.createElement('li'), t))); box.appendChild(ul); }
      (sec.after || []).forEach(t => box.appendChild(rich(document.createElement('p'), t)));
    });
    PLNS.popup.open({ title: A.title, node: box });
  }
  btn.addEventListener('click', e => { e.stopPropagation(); open(); });

  // A quiet line that fades by itself. 'down' = after the first swipe that rises. 'top' = a swipe on the top floor.
  const shown = {};
  function hint(kind) {
    const text = kind === 'top' ? A.topFloorHint : A.goDownHint;
    if (shown[kind] || !text) return;
    shown[kind] = true;
    const host = document.querySelector('.lift-interior'); if (!host) return;
    const h = document.createElement('p'); h.className = 'lift-hint'; h.setAttribute('role', 'status');
    h.textContent = text; host.appendChild(h);
    requestAnimationFrame(() => h.classList.add('show'));
    setTimeout(() => { h.classList.remove('show'); setTimeout(() => h.remove(), 1600); }, 4800);
  }
  return { open, hint };
})();
