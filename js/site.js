/* Ihyth Ananthapalli · portfolio
   Everything here enhances a page that already reads without it:
   trust boundaries, flow wires, the scroll-drawn spine, the VRIA walk-through,
   balloon callouts, the sheet strip and 1–6 keyboard jumps. */
(() => {
  const SVGNS = 'http://www.w3.org/2000/svg';
  const motionQuery = matchMedia('(prefers-reduced-motion: reduce)');
  let reduced = motionQuery.matches;
  motionQuery.addEventListener?.('change', (e) => { reduced = e.matches; });

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const sleep = (ms) => new Promise((r) => setTimeout(r, reduced ? 0 : ms));
  const el = (name, attrs = {}) => {
    const node = document.createElementNS(SVGNS, name);
    for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
    return node;
  };
  // Fires once the target's top edge has climbed past a line `line` of the way down
  // the viewport (or it is already above it). Independent of the target's height.
  let lastScrollY = scrollY, lastScrollT = 0, scrollSpeed = 0;
  addEventListener('scroll', () => {
    const t = performance.now();
    scrollSpeed = Math.abs(scrollY - lastScrollY) / Math.max(1, t - lastScrollT);
    lastScrollY = scrollY; lastScrollT = t;
  }, { passive: true });
  // A jump (keys 1-6, an in-page link) is one flight: nothing it passes counts as seen
  // until it lands. Otherwise: reading pace, or stopped.
  let flightUntil = 0;
  const takeOff = () => { flightUntil = performance.now() + 1800; };
  addEventListener('scrollend', () => { flightUntil = 0; });
  document.addEventListener('click', (e) => { if (e.target.closest?.('a[href^="#"]')) takeOff(); });
  const settled = () => performance.now() > flightUntil && (performance.now() - lastScrollT > 120 || scrollSpeed < 1.2);
  const onceVisible = (target, fn, threshold = 0.3, line = 0.75) => {
    if (!('IntersectionObserver' in window)) return fn();
    let inView = false, timer = 0, calm = 0;
    const check = () => {
      timer = 0;
      if (!inView) return;
      calm = settled() ? calm + 1 : 0;
      if (calm >= 2) { io.disconnect(); fn(); return; }
      timer = setTimeout(check, 90);
    };
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        inView = e.isIntersecting;
        if (inView && !timer) { calm = 0; timer = setTimeout(check, 90); }
      }
    }, { rootMargin: `0px 0px -${Math.round((1 - line) * 100)}% 0px`, threshold: 0 });
    io.observe(target);
  };

  // Arrowheads are SVG markers and ignore stroke-dash drawing: hold each one back
  // until its line has finished drawing, so no arrow floats ahead of its wire.
  const deferMarker = (path) => {
    const m = path.getAttribute('marker-end');
    if (!m || reduced) return;
    path.dataset.marker = m;
    path.removeAttribute('marker-end');
    // Watch the drawn length rather than trusting transitionend, which a cancelled
    // or restarted transition never delivers.
    let raf = 0;
    const offset = () => parseFloat(getComputedStyle(path).strokeDashoffset);
    const watch = () => {
      raf = 0;
      const t = path.getAnimations().find((a) => a.transitionProperty === 'stroke-dashoffset');
      if (t) {
        const kf = t.effect.getKeyframes();
        if (parseFloat(kf[kf.length - 1]?.strokeDashoffset) > 0.04) { path.removeAttribute('marker-end'); return; }
        if (offset() <= 0.04) { path.setAttribute('marker-end', m); return; }
        raf = requestAnimationFrame(watch);
        return;
      }
      if (offset() <= 0.04) path.setAttribute('marker-end', m); else path.removeAttribute('marker-end');
    };
    path.addEventListener('transitionrun', () => { if (!raf) raf = requestAnimationFrame(watch); });
    path.addEventListener('transitioncancel', () => { if (!raf) raf = requestAnimationFrame(watch); });
  };

  /* ---------- Trust boundaries: a hand-drawn red dashed line around an element ---------- */
  let trustSeed = 0;
  function wobble(seed) {
    let s = seed * 9301 + 49297;
    return () => { s = (s * 9301 + 49297) % 233280; return s / 233280 * 2 - 1; };
  }
  function trustPath(w, h, seed) {
    const r = Math.max(18, Math.min(56, Math.min(w, h) * 0.14));
    const amp = Math.min(7, 2.5 + w * 0.004);
    const n = wobble(seed);
    const j = () => (n() * amp).toFixed(1) * 1;
    const e1 = j();
    return [
      `M ${r} ${e1}`,
      `Q ${w / 2} ${j()} ${w - r} ${j()}`,
      `Q ${w + j()} ${j()} ${w + j()} ${r}`,
      `Q ${w + j()} ${h / 2} ${w + j()} ${h - r}`,
      `Q ${w + j()} ${h + j()} ${w - r} ${h + j()}`,
      `Q ${w / 2} ${h + j()} ${r} ${h + j()}`,
      `Q ${j()} ${h + j()} ${j()} ${h - r}`,
      `Q ${j()} ${h / 2} ${j()} ${r}`,
      `Q ${j()} ${j()} ${r} ${e1} Z`,
    ].join(' ');
  }
  function initTrust(box) {
    const seed = ++trustSeed * 7;
    const id = `tb-mask-${seed}`;
    const svg = el('svg', { class: 'trust-svg', 'aria-hidden': 'true' });
    const mask = el('mask', { id, maskUnits: 'userSpaceOnUse' });
    const maskPath = el('path', { class: 'tb-mask', pathLength: '1' });
    const path = el('path', { class: 'tb-path', mask: `url(#${id})` });
    mask.append(maskPath); svg.append(mask, path);
    box.prepend(svg);
    if (box.dataset.label) {
      const label = document.createElement('span');
      label.className = 'trust-label'; label.setAttribute('aria-hidden', 'true');
      label.textContent = box.dataset.label;
      box.append(label);
    }
    const draw = () => {
      const w = box.offsetWidth, h = box.offsetHeight;
      if (!w || !h) return;
      svg.setAttribute('width', w + 24); svg.setAttribute('height', h + 24);
      svg.setAttribute('viewBox', `-12 -12 ${w + 24} ${h + 24}`);
      svg.style.left = '-12px'; svg.style.top = '-12px';
      mask.setAttribute('x', -40); mask.setAttribute('y', -40);
      mask.setAttribute('width', w + 80); mask.setAttribute('height', h + 80);
      const d = trustPath(w, h, seed);
      path.setAttribute('d', d); maskPath.setAttribute('d', d);
    };
    draw();
    new ResizeObserver(draw).observe(box);
    return box;
  }
  const trusts = $$('.trust').map(initTrust);
  const markDrawn = (box) => box.classList.add('is-drawn');
  const heroTrust = $('.hero-trust');
  // The hero entrance is CSS keyframes. Schedule the JS parts on that same timeline,
  // so a slow first paint cannot put the packet on a wire that is not drawn yet.
  const heroEl = $('.hero');
  const heroAnims = heroEl.getAnimations ? heroEl.getAnimations({ subtree: true }) : [];
  const atHeroTime = (ms, fn) => {
    const a = heroAnims[0];
    if (reduced || !a) return fn();
    a.ready.then(() => {
      const elapsed = document.timeline && a.startTime != null ? document.timeline.currentTime - a.startTime : 0;
      setTimeout(fn, Math.max(0, ms - elapsed));
    }).catch(fn);
  };
  const heroDrawn = Promise.all(heroAnims.filter((a) => /^draw-in/.test(a.animationName)).map((a) => a.finished.catch(() => {})));
  trusts.forEach((box) => {
    if (box === heroTrust) atHeroTime(750, () => markDrawn(box));
    else if (!box.closest('.vria')) onceVisible(box, () => markDrawn(box), 0.25);
  });

  /* ---------- Data flow wires between HTML nodes ---------- */
  // Orthogonal routing between two boxes. Sides come from geometry, so the same
  // drawing reflows from a lane layout on desktop to a single chain on phones.
  function route(a, b) {
    const ar = a.left + a.width, ab = a.top + a.height, br = b.left + b.width, bb = b.top + b.height;
    const acx = a.left + a.width / 2, acy = a.top + a.height / 2, bcx = b.left + b.width / 2, bcy = b.top + b.height / 2;
    const vOverlap = (bcy > a.top && bcy < ab) || (acy > b.top && acy < bb);
    const hOverlap = (bcx > a.left && bcx < ar) || (acx > b.left && acx < br);
    const hLine = (sx, sy, ex, ey) => Math.abs(sy - ey) < 3
      ? { d: `M ${sx} ${ey} H ${ex}`, kind: 'h', lx: (sx + ex) / 2, ly: ey }
      : { d: `M ${sx} ${sy} H ${(sx + ex) / 2} V ${ey} H ${ex}`, kind: 'h', lx: (sx + ex) / 2, ly: Math.min(sy, ey) };
    const vLine = (sx, sy, ex, ey) => Math.abs(sx - ex) < 3
      ? { d: `M ${ex} ${sy} V ${ey}`, kind: 'v', lx: ex, ly: (sy + ey) / 2 }
      : { d: `M ${sx} ${sy} V ${(sy + ey) / 2} H ${ex} V ${ey}`, kind: 'v', lx: ex, ly: (sy + ey) / 2 };
    if (b.left >= ar - 1 && vOverlap) return hLine(ar, acy, b.left, bcy);
    if (br <= a.left + 1 && vOverlap) return hLine(a.left, acy, br, bcy);
    if (b.top >= ab - 1 && hOverlap) return vLine(acx, ab, bcx, b.top);
    if (bb <= a.top + 1 && hOverlap) return vLine(acx, a.top, bcx, bb);
    if (b.top >= ab - 1) { // below and to one side: leave sideways, drop into the top
      const sx = bcx > acx ? ar : a.left;
      return { d: `M ${sx} ${acy} H ${bcx} V ${b.top}`, kind: 'h', lx: (sx + bcx) / 2, ly: acy };
    }
    return hLine(b.left >= acx ? ar : a.left, acy, b.left >= acx ? b.left : br, bcy);
  }
  const hostOf = (node) => node.closest('.trust') || node.closest('.process, .store-box, .entity-box') || node;
  function initDfd(dfd) {
    const svg = $('.wires', dfd);
    const wires = dfd.dataset.wires.split(';').map((w) => w.trim()).filter(Boolean).map((w) => {
      const [pair, label] = w.split(':');
      const [from, to] = pair.split('>').map((s) => s.trim());
      return { from, to, label: label?.trim() };
    });
    const paths = wires.map((w, i) => {
      const p = el('path', { 'marker-end': 'url(#arr)', pathLength: '1', 'data-from': w.from, 'data-to': w.to });
      p.style.setProperty('--i', i);
      svg.append(p);
      const t = w.label ? el('text', {}) : null;
      if (t) { t.textContent = w.label; svg.append(t); }
      return { ...w, p, t };
    });
    const layout = () => {
      const box = dfd.getBoundingClientRect();
      const rel = (node) => { const r = node.getBoundingClientRect(); return { left: r.left - box.left, top: r.top - box.top, width: r.width, height: r.height }; };
      for (const w of paths) {
        const a = dfd.querySelector('#' + w.from), b = dfd.querySelector('#' + w.to);
        if (!a || !b) continue;
        const r = route(rel(a), rel(b));
        if (w.p.getAttribute('d') !== r.d) w.p.setAttribute('d', r.d);
        if (!w.t) continue;
        if (r.kind === 'h') {
          w.t.setAttribute('x', r.lx); w.t.setAttribute('y', r.ly - 9); w.t.setAttribute('text-anchor', 'middle');
        } else {
          // Vertical flows: label sits beside the line, in the clear gap between the two nodes.
          const ha = rel(hostOf(a)), hb = rel(hostOf(b));
          const gapTop = ha.top + ha.height, gapBottom = hb.top;
          const y = gapBottom - gapTop > 18 ? (gapTop + gapBottom) / 2 : r.ly;
          w.t.setAttribute('x', r.lx + 10); w.t.setAttribute('y', y + 5); w.t.setAttribute('text-anchor', 'start');
        }
      }
    };
    layout();
    new ResizeObserver(layout).observe(dfd);
    document.fonts?.ready.then(layout);

    if (!reduced) {
      paths.forEach(({ p, t }, i) => {
        deferMarker(p);
        p.style.strokeDasharray = '1'; p.style.strokeDashoffset = '1';
        p.style.transition = `stroke-dashoffset 700ms cubic-bezier(0.16,1,0.3,1) ${200 + i * 260}ms`;
        if (t) { t.style.opacity = '0'; t.style.transition = `opacity 260ms cubic-bezier(0.16,1,0.3,1) ${200 + i * 260 + 380}ms`; }
      });
      onceVisible(dfd, () => paths.forEach(({ p, t }) => { p.style.strokeDashoffset = '0'; if (t) t.style.opacity = '1'; }), 0.2);
    }
    // Hovering a node highlights the flows that touch it.
    $$('[id]', dfd).forEach((node) => {
      const host = node.closest('.process, .store-box, .entity-box') || node;
      const hot = (on) => paths.forEach(({ p, from, to }) => p.classList.toggle('is-hot', on && (from === node.id || to === node.id)));
      host.addEventListener('pointerenter', () => hot(true));
      host.addEventListener('pointerleave', () => hot(false));
    });
  }
  $$('.dfd[data-wires]').forEach(initDfd);

  /* ---------- Hero: a packet travels the flow and stops at the boundary ---------- */
  const hero = $('.hero');
  const routes = [
    { svg: $('.flow-tall'), d: 'M125 84 V184 A78 78 0 0 1 203 262 H254' },
    { svg: $('.flow-wide'), d: 'M94 56 H158 A48 48 0 0 1 254 56 H300 V204' },
  ].map((r) => {
    const path = el('path', { d: r.d, fill: 'none', stroke: 'none' });
    r.svg.append(path);
    return { ...r, path, dot: $('.packet', r.svg), len: path.getTotalLength() };
  });
  let heroVisible = true, packetRaf = 0, packetStart = 0, packetArmed = false;
  const TRAVEL = 2300, HOLD = 2600, FADE = 350, GAP = 700, CYCLE = TRAVEL + HOLD + FADE + GAP;
  const ease = (t) => 1 - Math.pow(1 - t, 3);
  function placePacket(r, t, opacity) {
    const pt = r.path.getPointAtLength(r.len * t);
    r.dot.setAttribute('cx', pt.x); r.dot.setAttribute('cy', pt.y);
    r.dot.style.opacity = opacity;
  }
  function tickPacket(now) {
    if (!packetStart) packetStart = now;
    const t = (now - packetStart) % CYCLE;
    const r = routes.find((x) => getComputedStyle(x.svg).display !== 'none');
    if (r) {
      if (t < TRAVEL) placePacket(r, ease(t / TRAVEL), 1);
      else if (t < TRAVEL + HOLD) placePacket(r, 1, 1);
      else if (t < TRAVEL + HOLD + FADE) placePacket(r, 1, 1 - (t - TRAVEL - HOLD) / FADE);
      else placePacket(r, 0, 0);
      heroTrust.classList.toggle('is-hit', t >= TRAVEL && t < TRAVEL + 420);
    }
    packetRaf = requestAnimationFrame(tickPacket);
  }
  function startPacket() {
    if (packetRaf || !packetArmed) return;
    if (reduced) { routes.forEach((r) => placePacket(r, 1, 1)); return; }
    packetRaf = requestAnimationFrame(tickPacket);
  }
  function stopPacket() { cancelAnimationFrame(packetRaf); packetRaf = 0; }
  routes.forEach((r) => r.dot.classList.add('is-live'));
  heroDrawn.then(() => setTimeout(() => { packetArmed = true; if (heroVisible && !document.hidden) startPacket(); }, reduced ? 0 : 200));
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => {
      heroVisible = e.isIntersecting;
      $('.strip').classList.toggle('is-on', !e.isIntersecting && e.boundingClientRect.top < 0);
      if (heroVisible && !document.hidden) startPacket(); else stopPacket();
    }, { threshold: 0 }).observe(hero);
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden) stopPacket(); else if (heroVisible) startPacket(); });

  /* ---------- The spine: one flow line through every sheet, drawn by scroll ---------- */
  const main = $('.sheets');
  const spine = $('.spine-svg'), base = $('.spine-base'), ink = $('.spine-ink'), packet = $('.spine-packet');
  const nodes = $$('.rail .node', main);
  let geo = null;
  // Wide screens: the spine leaves sheet 1 through its trust boundary, past the
  // "a person decides" label, so the hero's flow carries on into 2.0.
  const wideSpine = matchMedia('(min-width: 901px)');
  const spineLabel = el('text', { class: 't-flow spine-label' });
  spineLabel.textContent = 'decision';
  spine.append(spineLabel);
  function measureSpine() {
    const m = main.getBoundingClientRect();
    if (!nodes.length) return;
    const c = (n) => { const r = n.getBoundingClientRect(); return { x: r.left - m.left + r.width / 2, y: r.top - m.top + r.height / 2 }; };
    const first = c(nodes[0]), last = c(nodes[nodes.length - 1]);
    spine.setAttribute('width', m.width); spine.setAttribute('height', main.scrollHeight);
    let d, y0 = first.y, turnY = first.y, a = 0, b = 0;
    const tLabel = $('.trust-label', heroTrust);
    if (wideSpine.matches && tLabel) {
      const t = heroTrust.getBoundingClientRect(), l = tLabel.getBoundingClientRect();
      const x0 = l.right - m.left + 28;
      y0 = t.bottom - m.top + 4;
      turnY = Math.round(y0 + Math.min(150, Math.max(60, (m.top - t.bottom) * 0.55)));
      a = turnY - y0; b = Math.max(0, x0 - first.x);
      d = `M ${x0} ${y0} V ${turnY} H ${first.x} V ${last.y}`;
      spineLabel.setAttribute('x', x0 + 10); spineLabel.setAttribute('y', y0 + a / 2 + 5);
      spineLabel.style.display = '';
    } else {
      d = `M ${first.x} ${first.y} V ${last.y}`;
      spineLabel.style.display = 'none';
    }
    base.setAttribute('d', d); ink.setAttribute('d', d);
    const total = Math.max(1, ink.getTotalLength());
    ink.style.strokeDasharray = `${total} ${total}`;
    // The horizontal run fills over this much scroll, so it is drawn, not flashed on.
    geo = { y0, turnY, a, b, s: b ? 180 : 0, total, ys: nodes.map((n) => c(n).y) };
    paintSpine();
  }
  function paintSpine() {
    if (!geo) return;
    const head = innerHeight * 0.55 - main.getBoundingClientRect().top;
    const { y0, turnY, a, b, s, total } = geo;
    let L;
    if (head <= y0) L = 0;
    else if (head <= turnY) L = head - y0;
    else if (head <= turnY + s) L = a + b * ((head - turnY) / s);
    else L = a + b + (head - s - turnY);
    L = Math.min(total, Math.max(0, L));
    const pt = ink.getPointAtLength(L);
    ink.style.strokeDashoffset = total - L;
    packet.style.transform = `translate(${pt.x}px, ${pt.y}px)`;
    packet.style.opacity = reduced || L <= 0 ? 0 : 1;
    nodes.forEach((n, i) => n.classList.toggle('is-on', L > a + b && geo.ys[i] <= pt.y + 1));
  }
  let spineQueued = false;
  addEventListener('scroll', () => {
    if (spineQueued) return;
    spineQueued = true;
    requestAnimationFrame(() => { spineQueued = false; paintSpine(); });
  }, { passive: true });
  new ResizeObserver(measureSpine).observe(main);
  wideSpine.addEventListener?.('change', measureSpine);
  atHeroTime(1800, () => spine.classList.add('is-ready'));
  document.fonts?.ready.then(measureSpine);
  measureSpine();

  /* ---------- Current sheet: title strip and keyboard 1–6 ---------- */
  const sheets = $$('[data-sheet]');
  const strip = $('.strip'), stripNum = $('.strip-num'), stripTitle = $('.strip-title');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        // The footer is part of the last sheet
        const sheet = e.target.dataset.sheet ? e.target : sheets.at(-1);
        const n = sheet.dataset.sheet;
        strip.classList.toggle('at-hero', n === '1');
        if (stripNum.textContent === n) continue;
        stripNum.textContent = n; stripTitle.textContent = sheet.dataset.title;
        stripNum.classList.remove('is-rolling'); void stripNum.offsetWidth; stripNum.classList.add('is-rolling');
      }
    }, { rootMargin: '-45% 0px -50% 0px' });
    [...sheets, $('.colophon')].forEach((s) => io.observe(s));
  }
  document.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey || e.defaultPrevented) return;
    const t = e.target;
    if (t.closest?.('input, textarea, select, [contenteditable="true"]')) return;
    if (!/^[1-6]$/.test(e.key)) return;
    const sheet = $(`[data-sheet="${e.key}"]`);
    if (!sheet) return;
    e.preventDefault();
    if (!reduced) takeOff();
    sheet.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    const h = $('h1, h2', sheet);
    if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
  });

  /* ---------- VRIA walk-through: read, draw, flag, then wait for a person ---------- */
  const vria = $('#vria');
  if (vria) {
    const steps = $$('.vria-steps li', vria);
    const docs = $$('.vria-docs li', vria);
    const order = [['.v-b1', '.v-n1'], ['.v-w1', '.v-l1'], ['.v-b2', '.v-n2'], ['.v-w2', '.v-n3'], ['.v-b3', '.v-w3', '.v-l3'], ['.v-n4']];
    const flags = $$('.v-flag', vria);
    const findings = $$('.vria-findings li', vria);
    const draft = $('.vria-draft', vria);
    const decide = $('.vria-decide', vria);
    const wait = $('.vria-wait', vria);
    const buttons = $$('[data-decision]', vria);
    const outcomes = $$('.vria-outcome', vria);
    const replay = $('.vria-replay', vria);
    let run = 0;

    const setStep = (n) => steps.forEach((s, i) => {
      s.classList.toggle('is-done', i + 1 < n);
      s.classList.toggle('is-now', i + 1 === n);
    });
    function reset() {
      run++;
      setStep(0);
      docs.forEach((d) => d.classList.remove('is-read'));
      $$('.vria-diagram .on', vria).forEach((n) => n.classList.remove('on'));
      flags.forEach((f) => f.classList.remove('on'));
      findings.forEach((f) => f.classList.remove('on'));
      draft.classList.remove('on');
      decide.classList.remove('on', 'is-drawn');
      $$('.vria-diagram [data-marker]', vria).forEach((p) => p.removeAttribute('marker-end'));
      wait.hidden = false;
      outcomes.forEach((o) => { o.hidden = true; });
      buttons.forEach((b) => { b.disabled = true; });
      replay.hidden = true;
    }
    async function play() {
      reset();
      const me = run;
      const live = () => me === run;
      setStep(1);
      for (const d of docs) { await sleep(280); if (!live()) return; d.classList.add('is-read'); }
      await sleep(320); if (!live()) return;
      setStep(2);
      for (const group of order) {
        group.forEach((sel) => $$(`.vria-diagram ${sel}`, vria).forEach((n) => n.classList.add('on')));
        await sleep(300); if (!live()) return;
      }
      await sleep(260); if (!live()) return;
      setStep(3);
      for (let i = 0; i < findings.length; i++) {
        $$(`.v-f${i + 1}`, vria).forEach((f) => f.classList.add('on')); findings[i]?.classList.add('on');
        await sleep(520); if (!live()) return;
      }
      draft.classList.add('on');
      await sleep(500); if (!live()) return;
      setStep(4);
      decide.classList.add('on');
      markDrawn(decide);
      if (!reduced) { await sleep(620); if (!live()) return; }
      buttons.forEach((b) => { b.disabled = false; });
    }
    buttons.forEach((b) => b.addEventListener('click', () => {
      const choice = b.dataset.decision;
      const before = decide.offsetHeight;
      wait.hidden = true;
      const out = $(`.vria-outcome[data-outcome="${choice}"]`, vria);
      out.hidden = false;
      replay.hidden = false;
      out.classList.remove('is-new'); void out.offsetWidth; out.classList.add('is-new');
      const after = decide.offsetHeight;
      if (!reduced && after !== before) {
        decide.animate([{ height: `${before}px` }, { height: `${after}px` }], { duration: 380, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' });
      }
      const r = decide.getBoundingClientRect();
      const over = r.top + after + 96 - innerHeight;
      if (over > 0) scrollBy({ top: Math.min(over, Math.max(0, r.top - 24)), behavior: reduced ? 'auto' : 'smooth' });
      const stamp = $('.stamp', out);
      stamp.classList.remove('is-landing'); void stamp.offsetWidth; stamp.classList.add('is-landing');
      stamp.setAttribute('tabindex', '-1'); stamp.focus({ preventScroll: true });
      steps.forEach((s) => { s.classList.add('is-done'); s.classList.remove('is-now'); });
      replay.hidden = false;
    }));
    replay.addEventListener('click', () => { play(); steps[0]?.closest('.vria-sheet')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'nearest' }); });

    $$('.vria-diagram [marker-end]', vria).forEach(deferMarker);
    vria.classList.add('is-ready');
    reset();
    onceVisible($('.vria-sheet', vria), play, 0, 0.6);
  }

  /* ---------- Agent sheet: balloons pop in order and pair with their notes ---------- */
  const agent = $('.agent');
  if (agent) {
    const balloons = $$('.balloon', agent);
    const notes = $$('.balloon-notes li', agent);
    balloons.forEach((b) => b.style.setProperty('--i', b.dataset.balloon - 1));
    $$('.a-draw[marker-end]', agent).forEach(deferMarker);
    onceVisible(agent, () => agent.classList.add('is-drawn'), 0.3);
    const link = (n, on) => {
      balloons.forEach((b) => b.classList.toggle('is-on', on && b.dataset.balloon === n));
      notes.forEach((l) => l.classList.toggle('is-on', on && l.dataset.balloon === n));
    };
    [...balloons, ...notes].forEach((item) => {
      const n = item.dataset.balloon;
      item.addEventListener('pointerenter', () => link(n, true));
      item.addEventListener('pointerleave', () => link(n, false));
    });
    notes.forEach((l) => {
      l.tabIndex = 0;
      l.addEventListener('focus', () => link(l.dataset.balloon, true));
      l.addEventListener('blur', () => link(l.dataset.balloon, false));
    });
  }

  /* ---------- Copy email ---------- */
  const copy = $('.copy');
  if (copy && navigator.clipboard && window.isSecureContext) {
    copy.hidden = false;
    const status = document.createElement('span');
    status.className = 'sr-only'; status.setAttribute('role', 'status');
    copy.after(status);
    copy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(copy.dataset.copy);
        copy.textContent = 'Copied'; status.textContent = 'Email address copied';
      } catch {
        copy.textContent = 'Copy failed'; status.textContent = 'Could not copy. Select the address instead.';
      }
      setTimeout(() => { copy.textContent = 'Copy'; status.textContent = ''; }, 2200);
    });
  }

  /* ---------- Ask AI: Gemini takes no question from a link, so copy it on the way out ---------- */
  const askGemini = $('[data-ask-copy]');
  if (askGemini && navigator.clipboard && window.isSecureContext) {
    const note = $('#ask-note'), askStatus = $('#ask-status');
    note.textContent = 'Gemini opens with an empty box, so its button copies the question for you to paste.';
    // The link still opens by itself; the copy starts before the new tab takes focus.
    askGemini.addEventListener('click', () => {
      navigator.clipboard.writeText($('#ask-prompt').textContent).then(
        () => { askStatus.textContent = 'Question copied. Paste it into Gemini.'; },
        () => { note.textContent = askStatus.textContent = 'The question could not be copied. Copy it from above and paste it into Gemini.'; },
      );
    });
  }
})();
