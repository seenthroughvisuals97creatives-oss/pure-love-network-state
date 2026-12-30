/* =====================================================================
   js/theme.js — LIGHT OR DARK (the visitor's choice)
   Two places to choose: the sun / moon pair in the name-and-colour box, and the round
   sun / moon button in the lift (top left). The choice is remembered in the visitor's own browser.
   It changes the lift, wings, popups and footer. The entrance pictures (gate, door, corridor),
   the stillness notice and the name box stay as they are.
   Colours: css/theme.css (block "DARK").
   ===================================================================== */
PLNS.theme = (function () {
  const KEY = 'plns-theme';
  const root = document.documentElement;
  let mode = 'light';
  try { const s = localStorage.getItem(KEY); if (s === 'dark' || s === 'light') mode = s; } catch (e) {}
  const dots = [];

  function paint() {
    root.setAttribute('data-theme', mode);
    const b = document.getElementById('theme-btn');
    if (b) {
      b.setAttribute('aria-pressed', mode === 'dark' ? 'true' : 'false');
      b.setAttribute('aria-label', mode === 'dark' ? 'Switch to light' : 'Switch to dark');
      b.title = mode === 'dark' ? 'Switch to light' : 'Switch to dark';
    }
    dots.forEach(d => d.setAttribute('aria-checked', d.dataset.mode === mode ? 'true' : 'false'));
  }
  function set(m, save) {
    mode = m === 'dark' ? 'dark' : 'light';
    paint();
    if (save) { try { localStorage.setItem(KEY, mode); } catch (e) {} }
  }

  // The sun and moon choice that joins the colour swatches in the name box (adds no height).
  function mountCard(box) {
    if (!box || box.querySelector('.theme-pair')) return;
    const pair = document.createElement('span'); pair.className = 'theme-pair';
    pair.setAttribute('role', 'radiogroup'); pair.setAttribute('aria-label', 'Light or dark');
    [['light', 'Light'], ['dark', 'Dark']].forEach(([m, label]) => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'theme-dot theme-dot-' + m;
      b.dataset.mode = m; b.setAttribute('role', 'radio'); b.setAttribute('aria-label', label); b.title = label;
      b.addEventListener('click', () => set(m, true));
      dots.push(b); pair.appendChild(b);
    });
    box.appendChild(pair); paint();
  }

  // Long names shrink a little so they never touch the bell or the switch.
  function fitName() {
    const n = document.getElementById('lift-name'); if (!n) return;
    n.style.fontSize = '';
    let fs = parseFloat(getComputedStyle(n).fontSize), guard = 0;
    // shrink until the name sits on one line (smallest 18px); after that it may wrap onto a second line
    while (n.getBoundingClientRect().height > fs * 1.15 * 1.5 && fs > 18 && guard++ < 20) { fs -= 1.5; n.style.fontSize = fs + 'px'; }
  }
  function init() {
    const b = document.getElementById('theme-btn');
    if (b) b.addEventListener('click', e => { e.stopPropagation(); set(mode === 'dark' ? 'light' : 'dark', true); });
    const n = document.getElementById('lift-name');
    if (n && window.MutationObserver) new MutationObserver(fitName).observe(n, { childList: true, characterData: true, subtree: true });
    window.addEventListener('resize', fitName);
    paint();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  paint();
  return { set, mountCard, get: () => mode };
})();
