/* =====================================================================
   js/lift-control.js — THE FLOOR CONTROL, MENU, CLOCK, MARQUEE AND TRAVELLING
   - The logo circle opens the floating panel: floor numbers on top, the five menu
     items below. Floors: data/floors.js.  Menu: data/popups.js.
   - The lift rises or descends one floor at a time; the indicator shows the
     current floor, direction, next floor and destination. The wings on either
     side change to that floor's wings when the lift arrives (js/wings.js).
   - The clock's hands wear the visitor's colour (css/lift-control.css).
   - The marquee flows left to right: data/announcements.js.
   - The looping single words: data/copy.js -> liftWords.
   ===================================================================== */
PLNS.liftControl = (function () {
  const C = PLNS_COPY, T = C.timings, L = C.lift, U = PLNS.util;
  const $ = id => document.getElementById(id);

  let floors = [], current = 0, busy = false, wallShift = 0, ready = false;

  // ---------- Build everything (called once, while the doors are still shut) ----------
  function init() {
    if (ready) return; ready = true;
    floors = PLNS_BUILDING.floors;
    const start = floors.findIndex(f => f.id === PLNS_BUILDING.startFloor);
    current = start >= 0 ? start : 0;

    $('lift-title').textContent = L.title;
    $('lift-subtitle').textContent = L.subtitle;
    buildClock();
    buildMarquee();
    buildLogoControl();
    buildPanel();
    renderIndicator();
    markCurrent();
    PLNS.wings.init(floors, current);

    // Swipe DOWN on the lift = the lift rises one floor (you pull the building down as you climb).
    // Swiping up does nothing. To come down, use the lift control (the round logo).
    const liftEl = $('lift'); let sx0 = 0, sy0 = null;
    liftEl.addEventListener('touchstart', e => {
      const off = e.touches.length !== 1 || !$('pop-root').hidden || e.target.closest('#floor-panel') || !liftEl.classList.contains('open');
      sy0 = off ? null : e.touches[0].clientY; sx0 = e.touches[0].clientX;
    }, { passive: true });
    liftEl.addEventListener('touchend', e => {
      if (sy0 === null) return;
      const t = e.changedTouches[0], dy = t.clientY - sy0, dx = t.clientX - sx0; sy0 = null;
      if (dy > 70 && Math.abs(dy) > Math.abs(dx) * 1.6 && !busy) {
        if (current < floors.length - 1) { travelTo(current + 1); if (PLNS.about && PLNS.about.hint) PLNS.about.hint('down'); }   // a quiet line says how to come down
        else if (PLNS.about && PLNS.about.hint) PLNS.about.hint('top');                                                        // already on the top floor
      }
    }, { passive: true });
  }

  // ---------- The clock ----------
  function buildClock() {
    const ticks = $('clock-ticks');
    for (let i = 0; i < 12; i++) {
      const major = i % 3 === 0;
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', 50); line.setAttribute('x2', 50);
      line.setAttribute('y1', major ? 9 : 10.5); line.setAttribute('y2', major ? 17 : 14.5);
      line.setAttribute('transform', 'rotate(' + (i * 30) + ' 50 50)');
      if (major) line.setAttribute('class', 'major');
      ticks.appendChild(line);
    }
    const tick = () => {
      const d = new Date(), s = d.getSeconds(), m = d.getMinutes() + s / 60, h = (d.getHours() % 12) + m / 60;
      $('hand-h').setAttribute('transform', 'rotate(' + (h * 30) + ' 50 50)');
      $('hand-m').setAttribute('transform', 'rotate(' + (m * 6) + ' 50 50)');
      $('hand-s').setAttribute('transform', 'rotate(' + (s * 6) + ' 50 50)');
    };
    tick(); setInterval(tick, 1000);
  }

  // ---------- The marquee (left to right) ----------
  function buildMarquee() {
    const track = $('marquee-track'), box = track.parentElement;
    track.style.setProperty('--marquee-seconds', T.marqueeSeconds + 's');
    const makeHalf = () => {
      const half = document.createDocumentFragment();
      PLNS_ANNOUNCEMENTS.forEach(a => {
        const el = document.createElement(a.link ? 'a' : 'span');
        el.className = 'marquee-item'; el.textContent = a.text;
        if (a.link) { el.href = a.link; el.target = '_blank'; el.rel = 'noopener'; }
        // floor: '2'  (or a floor id) makes the line take you to that floor when tapped (see data/announcements.js)
        else if (a.floor) { el.className += ' marquee-go'; el.dataset.floor = a.floor; el.setAttribute('role', 'button'); el.tabIndex = 0; }
        const sep = document.createElement('span'); sep.className = 'marquee-sep'; sep.textContent = '✦'; sep.setAttribute('aria-hidden', 'true');
        half.appendChild(el); half.appendChild(sep);
      });
      return half;
    };
    // Make one half at least as wide as the band, then double it so the loop has no gap.
    const first = document.createElement('div'); first.appendChild(makeHalf());
    track.appendChild(first);
    let guard = 0;
    while (first.scrollWidth < box.clientWidth * 1.2 && guard++ < 8) first.appendChild(makeHalf());
    const second = first.cloneNode(true); second.setAttribute('aria-hidden', 'true');
    track.appendChild(second);
    // one listener for the whole marquee (the doubled half is a copy, so clicks are caught here)
    const go = t => {
      const f = t.closest && t.closest('[data-floor]'); if (!f || busy) return;
      const idx = floors.findIndex(x => x.id === f.dataset.floor || String(x.label) === String(f.dataset.floor));
      if (idx >= 0 && idx !== current) travelTo(idx);
    };
    track.addEventListener('click', e => go(e.target));
    track.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(e.target); } });
  }

  // ---------- The logo circle = the floating-panel control ----------
  function buildLogoControl() {
    const btn = $('logo-control'), img = $('lift-logo');
    btn.setAttribute('aria-label', L.openControl);
    img.addEventListener('error', () => {
      btn.classList.add('broken');
      PLNS_warn('The community logo (lift circle) was not found at "' + C.logos.community + '". Check the path in data/copy.js.');
    });
    img.src = C.logos.community;
    btn.addEventListener('click', e => { e.stopPropagation(); togglePanel(); });
    document.addEventListener('click', e => {
      if (!$('floor-panel').hidden && !$('floor-panel').contains(e.target)) closePanel();
    });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closePanel(); });
  }

  // ---------- The floating panel: floor numbers + the five menu items ----------
  function buildPanel() {
    $('fp-heading').textContent = L.floorPanelHeading;

    // Floor numbers only. Each has its own light; yours is lit. The name shows in the indicator.
    const row = $('fp-floors');
    floors.forEach((f, i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'fp-floor'; b.dataset.index = i;
      b.textContent = f.label;
      b.setAttribute('aria-label', L.floor + ' ' + f.label + ', ' + f.name);
      b.addEventListener('click', () => { closePanel(); travelTo(i); });
      row.appendChild(b);
    });
    // The strip slides sideways when there are more floors than fit. Arrows and soft edges show which way.
    const wrap = $('fp-floors-wrap');
    const edges = () => {
      wrap.classList.toggle('can-prev', row.scrollLeft > 4);
      wrap.classList.toggle('can-next', row.scrollLeft + row.clientWidth < row.scrollWidth - 4);
    };
    row.addEventListener('scroll', edges, { passive: true });
    window.addEventListener('resize', edges);
    $('fp-prev').addEventListener('click', e => { e.stopPropagation(); row.scrollBy({ left: -row.clientWidth * 0.7, behavior: 'smooth' }); });
    $('fp-next').addEventListener('click', e => { e.stopPropagation(); row.scrollBy({ left:  row.clientWidth * 0.7, behavior: 'smooth' }); });
    wrap._edges = edges;

    // The five menu items (data/popups.js). They open floating popups and never change the floor.
    const menu = $('fp-menu');
    PLNS_MENU.forEach(item => {
      const li = document.createElement('li');
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'fp-menu-item'; b.textContent = item.label;
      b.addEventListener('click', () => { closePanel(); PLNS.menu.open(item); });
      li.appendChild(b); menu.appendChild(li);
    });
  }
  function togglePanel() { $('floor-panel').hidden ? openPanel() : closePanel(); }
  function openPanel() {
    const p = $('floor-panel'); p.hidden = false;
    $('lift').classList.add('panel-open');
    requestAnimationFrame(() => p.classList.add('show'));
    $('logo-control').setAttribute('aria-expanded', 'true');
    // bring the current floor into view in the sliding strip
    const row = $('fp-floors'), cur = row.querySelector('[aria-current="true"]');
    if (cur) row.scrollLeft = cur.offsetLeft - row.clientWidth / 2 + cur.offsetWidth / 2;
    $('fp-floors-wrap')._edges();
  }
  function closePanel() {
    const p = $('floor-panel'); if (p.hidden) return;
    p.classList.remove('show'); $('lift').classList.remove('panel-open');
    $('logo-control').setAttribute('aria-expanded', 'false');
    setTimeout(() => { if (!p.classList.contains('show')) p.hidden = true; }, 500);
  }
  function markCurrent() {
    document.querySelectorAll('.fp-floor').forEach(b => {
      if (Number(b.dataset.index) === current) b.setAttribute('aria-current', 'true');
      else b.removeAttribute('aria-current');
      b.disabled = busy;
    });
  }

  // ---------- The floor indicator ----------
  // state: null = resting; or { dir: 1|-1, next: index, dest: index }
  function renderIndicator(state, arrived) {
    const ind = $('floor-indicator');
    $('fi-current').textContent = floors[current].label;
    ind.classList.toggle('moving', !!state);
    if (state) {
      $('fi-dir').textContent = (state.dir > 0 ? '▲ ' + L.ascending : '▼ ' + L.descending);
      $('fi-trip').textContent = (state.next === state.dest)
        ? L.to + ' ' + floors[state.dest].label
        : L.next + ' ' + floors[state.next].label + ' · ' + L.to + ' ' + floors[state.dest].label;
    } else {
      $('fi-dir').textContent = arrived ? L.arrived : L.resting;
      $('fi-trip').textContent = floors[current].name;
    }
  }

  // ---------- Travelling: one floor at a time ----------
  async function travelTo(target) {
    if (busy || target === current) return;
    busy = true; markCurrent();
    PLNS.wings.closeAll();
    PLNS.wings.setMoving(true);
    const dir = target > current ? 1 : -1;
    while (current !== target) {
      const next = current + dir;
      renderIndicator({ dir, next, dest: target });
      // the floral wall drifts, so you feel the rise (or fall)
      wallShift += dir * 150;
      $('lift').style.setProperty('--wall-shift', wallShift + 'px');
      await U.sleep(T.floorTravel);
      current = next;
      renderIndicator({ dir, next: Math.min(Math.max(current + dir, 0), floors.length - 1), dest: target });
      markCurrent();
    }
    renderIndicator(null, true);
    PLNS.wings.show(current);                // the wings change to this floor's wings
    await U.sleep(T.arrivedHold);
    busy = false; markCurrent();
    renderIndicator(null, false);
  }

  // ---------- The looping single words under the indicator ----------
  async function wordsLoop() {
    const box = $('lift-words'), w = $('lw-word'), l = $('lw-line');
    let i = 0;
    while (true) {
      const item = C.liftWords[i % C.liftWords.length];
      w.textContent = item.word; l.textContent = item.line || '';
      box.classList.remove('dim');
      await U.wait(T.wordsHold);
      box.classList.add('dim');
      await U.wait(T.wordsFade);
      i++;
    }
  }

  function startLoops() { wordsLoop(); }

  return { init, startLoops, travelTo, isBusy: () => busy };
})();
