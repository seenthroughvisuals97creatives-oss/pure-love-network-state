/* =====================================================================
   js/still.js — THE STILLNESS NOTICE
   Words and timing: data/still.js.   Looks: css/theme.css.
   Used by js/entrance.js: it runs during the seal's breathing time, so it adds no waiting.
   It uses real time (PLNS.util.wait), so it is readable even when the device asks for less motion.
   ===================================================================== */
PLNS.still = (function () {
  const S = (typeof PLNS_STILL !== 'undefined') ? PLNS_STILL : null;
  const $ = id => document.getElementById(id);
  const total = ms => Math.max(ms, S ? (S.minShow || 0) : 0);

  async function run(ms) {
    const el = $('still'); if (!S || !el) return;
    const fade = S.fade || 700, U = PLNS.util;
    $('still-head').textContent = S.head || '';
    $('still-sub').textContent = S.sub || '';
    $('still-mark').hidden = S.mark === false;
    el.style.setProperty('--still-fade', fade + 'ms');
    el.hidden = false; el.setAttribute('aria-hidden', 'false');
    await U.wait(60);
    el.classList.add('show');
    await U.wait(Math.max(total(ms) - fade - 60, 600));
    el.classList.remove('show');
    await U.wait(fade);
    el.hidden = true; el.setAttribute('aria-hidden', 'true');
  }
  return { run, total };
})();
