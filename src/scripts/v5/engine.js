/* avocloud pixel engine (BRANDING.md §7) — Bayer 4x4 on a low-resolution canvas, plus the photo mosaic used on Craftattack.
   Ported unchanged from the approved drafts in brand/docs. */
/* ============================ the pixel field ============================
   Bayer 4x4 on a low-resolution canvas, written straight into an ImageData buffer. Everything that does not
   change per frame (distances, angles, masks) is computed once per size; per frame only the time-dependent
   part runs, and row/column trig is hoisted out of the per-cell loop. Cell size is 4 css px on big canvases. */
const B16 = [0,8,2,10, 12,4,14,6, 3,11,1,9, 15,7,13,5].map(v => (v + .5) / 16);
export const rgba = hex => { const n = parseInt(hex.slice(1), 16); return ((255 << 24) | ((n & 255) << 16) | (((n >> 8) & 255) << 8) | ((n >> 16) & 255)) >>> 0; };
function prep(shape, w, h) {
  const n = w * h, m = Math.min(w, h), P = { cx: new Float32Array(w), cy: new Float32Array(h), cx2: new Float32Array(w) };
  const dist = (ox, oy, k) => { const D = new Float32Array(n); for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) D[i] = Math.hypot(x - ox, y - oy) / k; return D; };
  if (shape === 'sphere') P.D = dist(w * .5, h * .5, m * .5);
  else if (shape === 'ripple') P.D = dist(w * .8, h * .34, m * .9);
  else if (shape === 'dots') P.D = dist(w * .8, h * .34, m * .85);
  else if (shape === 'simplex') P.D = dist(w * .78, h * .4, m * .9);
  else if (shape === 'swirl') { P.D = dist(w * .8, h * .34, m * .9); P.A = new Float32Array(n); for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) P.A[i] = Math.atan2(y - h * .34, x - w * .8); }
  else if (shape === 'warp') { P.E = new Float32Array(n); for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) { const d = Math.hypot((x / w - .5) * 1.1, (y / h - .5) * 1.5) * 1.5; P.E[i] = Math.min(1, Math.max(0, (d - .4) / .7)); } }
  return P;
}
function render(p) {
  const { w, h, t, pre: P, u32, col, shape } = p, sin = Math.sin, cos = Math.cos; u32.fill(0);
  if (shape === 'wave') {
    const k = 300 / w + .4; for (let x = 0; x < w; x++) P.cx[x] = .5 + sin(x * .045 * k + t) * .18 + sin(x * .11 * k - t * .7) * .06;
    for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) { const v = Math.max(0, 1 - Math.abs(y / h - P.cx[x]) * 4.5) * .9; if (v > B16[(y & 3) * 4 + (x & 3)]) u32[i] = col; }
  } else if (shape === 'sphere') {
    for (let x = 0; x < w; x++) P.cx[x] = sin(x * .12 + t); for (let y = 0; y < h; y++) P.cy[y] = sin(y * .16 - t * .8);
    for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) { let v = 1 - P.D[i]; if (v <= 0) continue; v += (P.cx[x] + P.cy[y]) * .05 * Math.min(1, v * 4); if (v > B16[(y & 3) * 4 + (x & 3)]) u32[i] = col; }
  } else if (shape === 'ripple') {
    for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) { const f = 1 - P.D[i]; if (f <= 0) continue; if (f * (.55 + .45 * sin(P.D[i] * 22 - t * 2)) > B16[(y & 3) * 4 + (x & 3)]) u32[i] = col; }
  } else if (shape === 'swirl') {
    for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) { const f = 1 - P.D[i]; if (f <= 0) continue; if (f * (.5 + .5 * sin(P.A[i] * 3 + P.D[i] * 9 - t * 1.2)) > B16[(y & 3) * 4 + (x & 3)]) u32[i] = col; }
  } else if (shape === 'dots') {
    const br = .92 + .08 * sin(t * 1.4); for (let x = 0; x < w; x++) P.cx[x] = cos(x * .42 + t * 1.1); for (let y = 0; y < h; y++) P.cy[y] = cos(y * .42 - t * .8);
    for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) { const f = Math.max(0, 1 - P.D[i]) * br; if (f > 0 && P.cx[x] * P.cy[y] > .15 && f * 1.1 > B16[(y & 3) * 4 + (x & 3)]) u32[i] = col; }
  } else if (shape === 'simplex') {
    for (let y = 0; y < h; y++) P.cy[y] = sin(y * .06 + t);
    for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) { const f = 1 - P.D[i]; if (f <= 0) continue; const nn = sin(x * .07 + P.cy[y]) + sin(y * .09 - x * .03 + t * .6); if (f * (.5 + .28 * nn) > B16[(y & 3) * 4 + (x & 3)]) u32[i] = col; }
  } else if (shape === 'dissolve') {
    for (let y = 0, i = 0; y < h; y++) { const t0 = Math.min(1, Math.max(0, (y / h - .38) / .62)); const v = t0 * t0 * 1.05; for (let x = 0; x < w; x++, i++) if (v > B16[(y & 3) * 4 + (x & 3)]) u32[i] = col; }
  } else if (shape === 'warp') {
    for (let y = 0; y < h; y++) P.cy[y] = sin((y / h) * 5 + t) * 2.2; for (let x = 0; x < w; x++) P.cx[x] = cos((x / w) * 4 - t * .8) * 2;
    for (let y = 0, i = 0; y < h; y++) { const ny = y / h; for (let x = 0; x < w; x++, i++) { const E = P.E[i]; if (E <= 0) continue; const a = sin((x / w) * 7 + P.cy[y]) + sin(ny * 9 + P.cx[x]); if ((.5 + .25 * a) * E * .62 > B16[(y & 3) * 4 + (x & 3)]) u32[i] = col; } }
  }
}
export const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const PX = [];
export class Px {
  constructor(c) { this.c = c; this.g = c.getContext('2d'); this.shape = c.dataset.px; this.col = rgba(c.dataset.color); this.mult = 3; this.t = Math.random() * 5; this.live = false; this.manual = c.hasAttribute('data-manual'); this.measure(); this.size(); this.draw(); }
  measure() { this.cw = this.c.clientWidth || 300; this.ch = this.c.clientHeight || 300; this.base = this.cw > 900 ? 4 / 3 : 1; }
  size() { this.cell = Math.max(3, Math.round(this.mult * this.base)); this.w = Math.max(1, Math.ceil(this.cw / this.cell)); this.h = Math.max(1, Math.ceil(this.ch / this.cell));
           this.c.width = this.w; this.c.height = this.h; this.img = this.g.createImageData(this.w, this.h); this.u32 = new Uint32Array(this.img.data.buffer); this.pre = prep(this.shape, this.w, this.h); }
  draw() { render(this); this.g.putImageData(this.img, 0, 0); }
  /* the dither fields keep their fine cells; scrolling speeds the animation up instead (see tick) */
  setCell() {}
}
export function initPx(root = document) {
  root.querySelectorAll('canvas[data-px]').forEach(c => {
    if (c._px) return;
    const p = new Px(c); PX.push(p); c._px = p;
    /* the canvas is laid out after init (html.pin, fonts, the sticky stage): re-measure whenever its box changes so cells stay square */
    if (typeof ResizeObserver !== 'undefined') new ResizeObserver(() => { if (c.clientWidth !== p.cw || c.clientHeight !== p.ch) { p.measure(); p.size(); p.draw(); } }).observe(c);
    if (!p.manual) new IntersectionObserver(e => { p.live = e[0].isIntersecting; }, { rootMargin: '120px' }).observe(c);
  });
}
let rzT; addEventListener('resize', () => { clearTimeout(rzT); rzT = setTimeout(() => PX.forEach(p => { p.measure(); p.size(); p.draw(); }), 150); });
/* scroll speed drives the pixel animation: calm when you stop, quicker the faster you scroll */
let last = 0, sy = scrollY, st = performance.now(), boost = 0;
addEventListener('scroll', () => { const now = performance.now(), v = Math.abs(scrollY - sy) / Math.max(8, now - st); sy = scrollY; st = now; boost = Math.max(boost, Math.min(7, v * 1.6)); }, { passive: true });
(function tick(now) {
  boost *= .94; if (boost < .02) boost = 0;
  if (!reduce && !document.hidden && now - last > (boost > .3 ? 45 : 110)) { last = now; const step = .07 * (1 + boost * 1.6);
    for (const p of PX) { if (p.gate ? p.gate() : p.live) { p.t += step; p.draw(); } } }
  requestAnimationFrame(tick); })(0);


/* ---------- the photo as pixel material: mosaic cells swell and resolve, never a CSS blur ---------- */
const imgCache = {};
const loadImg = src => imgCache[src] || (imgCache[src] = new Promise(r => { const i = new Image(); i.onload = () => r(i); i.src = src; }));
export class Photo {
  constructor(c, src) { this.c = c; this.g = c.getContext('2d'); this.cell = 2; this.zoom = 1; this.off = document.createElement('canvas'); this.og = this.off.getContext('2d'); this.img = null; this.measure(); loadImg(src).then(i => { this.img = i; this.draw(); }); }
  measure() { this.cw = this.c.clientWidth || 300; this.ch = this.c.clientHeight || 300; this.c.width = this.cw; this.c.height = this.ch; }
  draw() { const im = this.img; if (!im) return; const { cw, ch, g } = this, s = Math.max(cw / im.width, ch / im.height) * this.zoom, sw = cw / s, sh = ch / s, sx = (im.width - sw) / 2, sy = (im.height - sh) / 2;
    if (this.cell <= 2) { g.imageSmoothingEnabled = true; g.drawImage(im, sx, sy, sw, sh, 0, 0, cw, ch); return; }
    const w = Math.ceil(cw / this.cell), h = Math.ceil(ch / this.cell); this.off.width = w; this.off.height = h; this.og.imageSmoothingEnabled = true; this.og.drawImage(im, sx, sy, sw, sh, 0, 0, w, h);
    g.imageSmoothingEnabled = false; g.drawImage(this.off, 0, 0, w, h, 0, 0, w * this.cell, h * this.cell); }
  setCell(v) { v = Math.max(2, Math.round(v)); if (v === this.cell) return; this.cell = v; this.draw(); }
  setZoom(z) { this.zoom = z; this.draw(); }
}
export const PH = [];
export const photo = (c, src) => { const p = new Photo(c, src); PH.push(p); c._ph = p; return p; };
addEventListener('resize', () => { clearTimeout(window.__rz); window.__rz = setTimeout(() => { PH.forEach(p => { p.measure(); p.draw(); });  }, 150); });


/* ---- shared page helpers ---- */
/* Rest points of a pinned scene. Touch keeps GSAP's settle-snap; on a mouse or trackpad the soft scroll below takes over
   (the stops are read from `pts`, GSAP's own snap becomes a no-op). */
const fine = typeof matchMedia !== 'undefined' && (matchMedia('(pointer: fine)').matches || location.search.includes('soft'));   /* ?soft forces it for testing */
export const snapTo = pts => {
  if (typeof location !== 'undefined' && location.search.includes('nosnap')) return false;
  if (fine && !reduce) return { snapTo: p => p, duration: .01, delay: 9, pts };
  return { snapTo: p => pts.reduce((a, b) => Math.abs(b - p) < Math.abs(a - p) ? b : a), duration: { min: .25, max: .7 }, delay: .14, ease: 'power2.inOut', directional: false, inertia: false, pts };
};

/* ---------- soft scroll: smooth, bounded, with stops that only hold when you are not pushing ----------
   - a swipe moves the page a limited distance ahead of itself, so one flick cannot throw you through a whole scene,
     but keep pushing and it flows on without stopping;
   - inside a pinned scene the push is damped a little, so each scene is actually seen;
   - at rest points: slow down near one and it catches you; push through at speed and it lets go;
   - when you stop, it settles on the nearest rest point. */
export function softScroll(getTriggers) {
  if (!fine || reduce || softScroll.on) return; softScroll.on = true;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), maxY = () => document.documentElement.scrollHeight - innerHeight;
  let cur = scrollY, target = scrollY, raf = 0, idle = 0, caught = null, gStart = scrollY, idleOn = false;
  const stops = () => { const out = []; getTriggers().forEach(st => { const pts = st.vars.snap && st.vars.snap.pts; if (!pts) return; pts.forEach(q => out.push(st.start + q * (st.end - st.start))); }); return out; };
  const pinned = () => getTriggers().some(st => st.isActive && st.vars.snap && st.vars.snap.pts);
  const nearest = (y, within) => { let best = null, bd = within; stops().forEach(v => { const d = Math.abs(v - y); if (d < bd) { bd = d; best = v; } }); return best; };
  let lastSet = scrollY;
  function loop() {
    if (Math.abs(scrollY - lastSet) > 3) { cur = target = scrollY; raf = 0; caught = null; return; }   /* something else scrolled the page (anchor, script): let go */
    const dist = target - cur, v = Math.abs(dist);
    cur += dist * .12; if (Math.abs(target - cur) < .4) cur = target;
    scrollTo({ top: cur, behavior: 'instant' }); lastSet = scrollY;
    /* a stop catches you only while you are coasting slowly toward it */
    if (!caught && v < 14 && v > .5) { const st = nearest(target, innerHeight * .16); if (st != null) { caught = st; target = st; } }
    if (cur === target) { raf = 0; return; }
    raf = requestAnimationFrame(loop);
  }
  /* settling is direction-aware: a swipe that went somewhere carries on to the next stop in its direction instead of falling back */
  function settle() {
    if (!pinned()) return;
    if (!raf && Math.abs(scrollY - target) > 3) { cur = target = scrollY; return; }
    const dir = Math.sign(target - gStart), moved = Math.abs(target - gStart); let st = null;
    if (dir && moved > innerHeight * .08) { let bd = Infinity; stops().forEach(v => { if ((v - gStart) * dir > 8 && (v - target) * dir > -innerHeight * .25 && Math.abs(v - target) < bd) { bd = Math.abs(v - target); st = v; } }); if (st != null && Math.abs(st - target) > innerHeight * .9) st = null; }
    if (st == null) { st = nearest(target, innerHeight * .6); if (st != null && dir && (st - target) * dir < -innerHeight * .25) st = null; }   /* never fall back against the swipe */
    if (st != null) { caught = st; target = st; if (!raf) raf = requestAnimationFrame(loop); }
  }
  addEventListener('wheel', e => {
    if (e.ctrlKey || e.defaultPrevented || e.target.closest && e.target.closest('dialog, [data-native-scroll], textarea, select')) return;
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    e.preventDefault();
    if (!raf) { cur = target = scrollY; lastSet = scrollY; if (!idleOn) gStart = cur; }
    idleOn = true;
    let d = e.deltaY * (e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? innerHeight : 1);
    d = clamp(d, -120, 120) * (pinned() ? .7 : .9);
    if (caught != null && Math.abs(d) > 40) caught = null;           /* real pressure: let go of the stop */
    if (caught != null && Math.sign(d) !== Math.sign(target - cur) && Math.abs(target - cur) > 4) { /* pushing back against the catch */ caught = null; }
    target = clamp(target + d, 0, maxY());
    const lead = innerHeight * 1.05; target = clamp(target, cur - lead, cur + lead);
    if (Math.abs(d) > 4) caught = null;
    clearTimeout(idle); idle = setTimeout(() => { idleOn = false; settle(); }, 130);
    if (!raf) raf = requestAnimationFrame(loop);
  }, { passive: false });
  addEventListener('keydown', () => { if (!raf) { cur = target = scrollY; lastSet = scrollY; } }, { passive: true });
}
export function makeDots(pd) { return (n, a) => { if (!n) { pd.classList.remove('on'); return; } pd.classList.add('on'); if (pd.children.length !== n) pd.innerHTML = '<i></i>'.repeat(n); [...pd.children].forEach((d, k) => d.classList.toggle('on', k === a)); }; }
/* The nav hides when you scroll down. It comes back only when the user asks for it: scrolling up themselves
   (wheel, touch, keys, scrollbar) or moving the pointer to the top edge. Automatic scrolling (snap, soft-scroll settle,
   anchor jumps) never brings it back. */
export function navAway(nav) {
  let y = scrollY, upAt = -1e9, hover = false;
  const up = () => { upAt = performance.now(); };
  addEventListener('wheel', e => { if (e.deltaY < 0) up(); }, { passive: true });
  addEventListener('keydown', e => { if (['ArrowUp', 'PageUp', 'Home'].includes(e.key) || (e.key === ' ' && e.shiftKey)) up(); }, { passive: true });
  let ty = 0; addEventListener('touchstart', e => { ty = e.touches[0].clientY; }, { passive: true });
  addEventListener('touchmove', e => { if (e.touches[0].clientY - ty > 4) up(); ty = e.touches[0].clientY; }, { passive: true });
  addEventListener('pointerdown', e => { if (e.clientX >= document.documentElement.clientWidth) up(); else if (e.pointerType === 'touch') ty = e.clientY; }, { passive: true });   /* scrollbar drag */
  addEventListener('pointermove', e => { if (e.pointerType === 'touch') return; const near = e.clientY < 56 && scrollY > innerHeight * .8; if (near) nav.classList.remove('away'); hover = near; }, { passive: true });
  nav.addEventListener('pointerenter', () => { hover = true; }); nav.addEventListener('pointerleave', () => { hover = false; });
  addEventListener('scroll', () => {
    const d = scrollY - y; y = scrollY;
    if (scrollY < innerHeight * .8) nav.classList.remove('away');
    else if (d > 6 && !hover) nav.classList.add('away');
    else if (d < -6 && performance.now() - upAt < 350) nav.classList.remove('away');
  }, { passive: true });
}
export function smoothAnchors() { document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const h = a.getAttribute('href'); if (h.length < 2) return; const t = document.querySelector(h); if (!t) return; e.preventDefault(); scrollTo({ top: t.getBoundingClientRect().top + scrollY, behavior: 'smooth' }); })); }
