/* v6 homepage. Same scroll choreography as v5 (pinned chapter, product scenes, finale, snap + soft scroll), driven by
   the WebGL light engine instead of the pixel canvases, plus the finishing layer: intro, split reveals, marquee,
   cursor, magnetic buttons, spotlight cards, progress line and an active-section marker in the nav. */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { snapTo, navAway, softScroll } from '../v5/engine.js';
import { Light, startLights, reduce } from './light.js';

gsap.registerPlugin(ScrollTrigger);
const HOME = JSON.parse(document.getElementById('v5-home').textContent);
const T = HOME.T;
const $ = id => document.getElementById(id);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const html = document.documentElement;
const fine = matchMedia('(pointer: fine)').matches;
const narrow = () => innerWidth <= 900;
let lang = 'en', stmtTween = null;
try { if (new URLSearchParams(location.search).get('lang') === 'de') lang = 'de'; } catch (e) {}

/* ============================ lights ============================ */
const LOOK = {
  fan:   { mode: 0, colors: ['#2457e6', '#ff8a3c', '#ffe2b8'] },
  reeds: { mode: 1, colors: ['#0b3a9a', '#29d3e6', '#ff6b4a'] },
  warm:  { mode: 2, colors: ['#b3260a', '#ff6a1f', '#ffd08a'] },
  blob:  { mode: 3, colors: ['#ff3a1c', '#5a0c38', '#ffa45a'] },
  flare: { mode: 4, colors: ['#8a1a0a', '#ff7a30', '#fff0d0'] },
  fan2:  { mode: 0, colors: ['#11a08a', '#ff6b2a', '#eaffd6'] },
};
const glOn = startLights();
const mk = (parent, cls, o) => { const c = document.createElement('canvas'); c.className = 'gl ' + cls; c.setAttribute('aria-hidden', 'true'); parent.prepend(c); return new Light(c, o); };
let heroL, chapL, finL, supL; const sceneL = [];
if (glOn) {
  heroL = mk($('hero'), 'gl-hero', { mode: 0, colors: ['#3346ff', '#ff7a3a', '#fff0d8'], top: .3, amp: reduce ? 1 : 0, scale: .5 });
  const stage = document.querySelector('.chapter .stage');
  if (stage) chapL = mk(stage, 'gl-chap', { mode: 0, colors: ['#5a3dff', '#ff6b4a', '#ffd9c0'], ax: narrow() ? .5 : .74, top: narrow() ? 0 : .08, scale: .45 });
  $$('.pscene').forEach((sc, i) => {
    const bg = sc.querySelector('.pbg'); const key = (bg.className.match(/look-(\w+)/) || [])[1] || 'fan';
    const L = LOOK[key] || LOOK.fan;
    sceneL[i] = mk(bg, 'gl-scene', { mode: L.mode, colors: L.colors, ax: narrow() ? .5 : (L.mode === 4 ? .44 : .68), top: .02, scale: L.mode === 3 ? .65 : .5 });
  });
  const sup = document.querySelector('.support'); if (sup) supL = mk(sup, 'gl-sup', { mode: 2, colors: ['#b3260a', '#ff6a1f', '#ffd08a'], ax: narrow() ? .7 : .8, scale: .45 });
  const fs = document.querySelector('.finale .fstage'); if (fs) finL = mk(fs, 'gl-fin', { mode: 1, colors: ['#0b3a9a', '#29d3e6', '#ff6b4a'], ax: .5, scale: .6 });
}

/* ============================ text helpers ============================ */
const GLYPH = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/·—';
function scramble(el, dur = .9) {
  if (reduce || !el) return; const final = el.dataset.final ?? (el.dataset.final = el.textContent); const o = { p: 0 };
  gsap.to(o, { p: 1, duration: dur, ease: 'power2.out', onUpdate: () => {
    el.textContent = [...final].map((ch, i) => (ch === ' ' || ch === '\n' || i / final.length < o.p) ? ch : GLYPH[(Math.random() * GLYPH.length) | 0]).join('');
  }, onComplete: () => { el.textContent = final; } });
}
/* split a heading into words that rise out of a mask; idempotent, runs again after a language switch */
function splitWords(el) {
  const txt = el.textContent.trim(); if (el.dataset.split === txt) return;
  el.dataset.split = txt; el.setAttribute('aria-label', txt);
  el.innerHTML = txt.split(/\s+/).map(w => `<span class="wd" aria-hidden="true"><span class="wi">${w}</span></span>`).join(' ');
  if (el.dataset.shown) gsap.set(el.querySelectorAll('.wi'), { y: 0, opacity: 1, filter: 'blur(0px)' });
}
const SPLIT = '.sec-head .display, .band h2, .support h2';
function revealHeads() {
  $$(SPLIT).forEach(el => {
    splitWords(el); if (reduce || el.dataset.st) return; el.dataset.st = 1;
    gsap.set(el.querySelectorAll('.wi'), { y: '.32em', opacity: 0, filter: 'blur(18px)' });
    ScrollTrigger.create({ trigger: el, start: 'top 88%', once: true, onEnter: () => { el.dataset.shown = 1;
      gsap.to(el.querySelectorAll('.wi'), { y: 0, opacity: 1, filter: 'blur(0px)', duration: 1.8, ease: 'power3.out', stagger: .1 }); } });
  });
}

/* ============================ language ============================ */
function buildStatement() {
  const el = $('stmt'); el.innerHTML = '';
  T[lang].stmt.forEach((w, i) => { const s = document.createElement('span'); s.className = 'w' + (T[lang]['stmt.hl'].includes(i) ? ' hl' : ''); s.textContent = w; el.append(s); });
  if (stmtTween) { stmtTween.scrollTrigger && stmtTween.scrollTrigger.kill(); stmtTween.kill(); }
  if (!reduce) stmtTween = gsap.fromTo(el.querySelectorAll('.w'), { opacity: .12, filter: 'blur(6px)' }, { opacity: 1, filter: 'blur(0px)', stagger: .12, ease: 'none', scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 45%', scrub: true } });
}
function applyLang() {
  html.lang = lang;
  $$('[data-i]').forEach(e => { const v = T[lang][e.dataset.i]; if (v) { e.textContent = v; delete e.dataset.final; } });
  $$('[data-d]').forEach(e => { const v = T[lang][e.dataset.d]; if (v) e.textContent = v; });
  $$('.langbtn, .langlabel').forEach(e => e.textContent = lang === 'en' ? 'DE' : 'EN');
  buildStatement(); $$(SPLIT).forEach(splitWords);
}
$$('[data-lang-toggle]').forEach(b => b.addEventListener('click', () => { lang = lang === 'en' ? 'de' : 'en'; applyLang(); ScrollTrigger.refresh(); }));

/* ============================ hero intro ============================ */
function splitChars(el) {
  const walk = n => { [...n.childNodes].forEach(c => {
    if (c.nodeType === 3) { const f = document.createDocumentFragment(); [...c.textContent].forEach(ch => { const s = document.createElement('span'); s.className = 'ch'; s.textContent = ch; f.append(s); }); c.replaceWith(f); }
    else if (c.nodeType === 1) walk(c);
  }); };
  el.setAttribute('aria-label', el.textContent); walk(el); return $$('.ch', el);
}
function intro() {
  const wm = document.querySelector('.wordmark'), chars = splitChars(wm);
  const pieces = $$('.hero .wrap > *:not(.wordmark)');
  if (reduce) { html.classList.remove('intro'); return; }
  gsap.set(chars, { yPercent: 70, opacity: 0, filter: 'blur(14px)', rotateX: -75 });
  gsap.set(pieces, { y: 26, opacity: 0 });
  gsap.set('.metaTop span', { opacity: 0 });
  html.classList.remove('intro');
  const tl = gsap.timeline({ delay: .15 });
  if (heroL) tl.fromTo(heroL, { amp: 0, top: .62 }, { amp: 1, top: .3, duration: 2.4, ease: 'power3.out' }, 0);
  tl.to(chars, { yPercent: 0, opacity: 1, filter: 'blur(0px)', rotateX: 0, duration: 1.3, ease: 'expo.out', stagger: .05 }, .25)
    .to(pieces, { y: 0, opacity: 1, duration: 1, ease: 'expo.out', stagger: .08 }, .9)
    .to('.metaTop span', { opacity: 1, duration: .3, stagger: .1, onStart() { $$('.metaTop span').forEach(s => scramble(s, 1.1)); } }, 1.1)
    .add(() => $$('.stat b').forEach(b => scramble(b, 1)), 1.3);
  /* the wordmark leans toward the pointer */
  if (fine) {
    const rx = gsap.quickTo(wm, 'rotationX', { duration: .9, ease: 'power3' }), ry = gsap.quickTo(wm, 'rotationY', { duration: .9, ease: 'power3' });
    addEventListener('pointermove', e => { if (scrollY > innerHeight) return; ry((e.clientX / innerWidth - .5) * 14); rx(-(e.clientY / innerHeight - .5) * 10); }, { passive: true });
  }
}

/* ============================ finishing layer ============================ */
function cursor() {
  if (!fine || reduce) return;
  const dot = document.createElement('div'), ring = document.createElement('div'); dot.className = 'cur'; ring.className = 'cur-ring';
  document.body.append(dot, ring); html.classList.add('has-cur');
  const dx = gsap.quickTo(dot, 'x', { duration: .08 }), dy = gsap.quickTo(dot, 'y', { duration: .08 });
  const rx = gsap.quickTo(ring, 'x', { duration: .45, ease: 'power3' }), ry = gsap.quickTo(ring, 'y', { duration: .45, ease: 'power3' });
  addEventListener('pointermove', e => { dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY); html.classList.add('cur-on'); }, { passive: true });
  document.addEventListener('pointerleave', () => html.classList.remove('cur-on'));
  addEventListener('pointerdown', () => ring.classList.add('down')); addEventListener('pointerup', () => ring.classList.remove('down'));
  document.addEventListener('pointerover', e => { const a = e.target.closest('a, button, [role=tab], summary'); ring.classList.toggle('hov', !!a); dot.classList.toggle('hov', !!a); });
}
function magnets() {
  if (!fine || reduce) return;
  $$('.avo-btn, .langbtn').forEach(b => {
    const x = gsap.quickTo(b, 'x', { duration: .5, ease: 'power3' }), y = gsap.quickTo(b, 'y', { duration: .5, ease: 'power3' });
    b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); x((e.clientX - r.left - r.width / 2) * .32); y((e.clientY - r.top - r.height / 2) * .42); });
    b.addEventListener('pointerleave', () => { gsap.to(b, { x: 0, y: 0, duration: .9, ease: 'elastic.out(1, .35)' }); });
  });
}
function spotlights() {
  $$('.ccol, .ccard, .fact').forEach(c => {
    c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); c.style.setProperty('--mx', `${e.clientX - r.left}px`); c.style.setProperty('--my', `${e.clientY - r.top}px`); });
  });
  if (!fine || reduce) return;
  $$('.ccol').forEach(c => {
    const rx = gsap.quickTo(c, 'rotationX', { duration: .6, ease: 'power3' }), ry = gsap.quickTo(c, 'rotationY', { duration: .6, ease: 'power3' });
    c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); ry(((e.clientX - r.left) / r.width - .5) * 8); rx(-((e.clientY - r.top) / r.height - .5) * 8); });
    c.addEventListener('pointerleave', () => { rx(0); ry(0); });
  });
}
function progressLine() {
  const bar = document.createElement('div'); bar.className = 'sprog'; document.body.append(bar);
  gsap.to(bar, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: .3 } });
}
function navMarker() {
  const nav = $('dnav'); if (!nav) return;
  const ind = document.createElement('span'); ind.className = 'ind'; nav.prepend(ind);
  const links = $$('a.l', nav).map(a => ({ a, t: document.querySelector(a.getAttribute('href')) })).filter(x => x.t);
  let cur = null;
  const upd = () => {
    let act = null; links.forEach(x => { if (x.t.getBoundingClientRect().top <= innerHeight * .4) act = x; });
    if (act === cur) return; cur = act; links.forEach(x => x.a.classList.toggle('on', x === act));
    if (!act) { ind.style.opacity = 0; return; }
    const nr = nav.getBoundingClientRect(), r = act.a.getBoundingClientRect();
    ind.style.opacity = 1; ind.style.width = r.width + 'px'; ind.style.transform = `translateX(${r.left - nr.left}px)`;
  };
  addEventListener('scroll', upd, { passive: true }); addEventListener('resize', () => { cur = null; upd(); }); upd();
}
function marquee() {
  $$('.mq-row').forEach((row, k) => {
    const inner = row.querySelector('.mq-in'); if (!inner) return;
    while (inner.scrollWidth < innerWidth * 2.2) inner.innerHTML += inner.innerHTML;   /* enough copies to loop */
    inner.innerHTML += inner.innerHTML;
    if (reduce) return;
    const dir = k % 2 ? 1 : -1; let x = 0, vel = 0, last = scrollY;
    const half = () => inner.scrollWidth / 2;
    gsap.ticker.add((t, dt) => {
      const d = scrollY - last; last = scrollY; vel += (Math.min(60, Math.abs(d)) - vel) * .1;
      x += dir * (0.045 + vel * .02) * dt; const hw = half(); if (x <= -hw) x += hw; if (x > 0) x -= hw;
      inner.style.transform = `translate3d(${x}px,0,0) skewX(${(-dir * Math.min(vel, 40) * .18).toFixed(2)}deg)`;
    });
  });
}
function facts() {
  $$('.fact').forEach((f, i) => {
    if (reduce) return; gsap.set(f, { '--ln': 0 });
    ScrollTrigger.create({ trigger: f, start: 'top 90%', once: true, onEnter: () => gsap.to(f, { '--ln': 1, duration: 1.4, ease: 'expo.out', delay: i * .1 }) });
  });
  $$('[data-count]').forEach(el => {
    const end = +el.dataset.count, from = end > 100 ? end - 40 : 0;
    if (reduce) return; el.textContent = from;
    ScrollTrigger.create({ trigger: el, start: 'top 88%', once: true, onEnter: () => { const o = { v: from }; gsap.to(o, { v: end, duration: 1.6, ease: 'power3.out', onUpdate: () => el.textContent = Math.round(o.v) }); } });
  });
}
function film() {
  const v = document.createElement('div'); v.className = 'vig'; v.setAttribute('aria-hidden', 'true'); document.body.append(v);
  if (reduce) return;
  /* a slow camera drift: section heads and slabs move a little slower than the page */
  $$('.sec-head, .band, .support').forEach(h => gsap.fromTo(h, { y: 60 }, { y: -40, ease: 'none', scrollTrigger: { trigger: h, start: 'top bottom', end: 'bottom top', scrub: 1.2 } }));
}
function fades() {
  if (reduce) return;
  $$('.sec-head .lead, .band > p, .support p, .support .avo-btn, .divider, .ccol, .ccard').forEach(el => {
    gsap.from(el, { y: 30, opacity: 0, filter: 'blur(10px)', duration: 1.6, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 92%', once: true } });
  });
  const beam = document.querySelector('.stmt');
  if (beam) gsap.fromTo(beam, { '--beam': 0 }, { '--beam': 1, ease: 'none', scrollTrigger: { trigger: beam, start: 'top 90%', end: 'bottom 30%', scrub: true } });
  if (supL) ScrollTrigger.create({ trigger: '.support', start: 'top 85%', once: true, onEnter: () => gsap.fromTo(supL, { amp: 0 }, { amp: 1, duration: 2, ease: 'power3.out' }) });
}

/* ============================ scroll choreography ============================ */
const scenes = $$('.pscene');
const pd = $('pdots'); let pdN = 0, pdOwner = null;
function dotsFor(owner, n, active) {
  if (!n) { if (pdOwner === owner) { pd.classList.remove('on'); pdOwner = null; } return; }
  pdOwner = owner; pd.classList.add('on');
  if (pdN !== n || pd.children.length !== n) { pd.innerHTML = '<i></i>'.repeat(n); pdN = n; }
  [...pd.children].forEach((d, k) => d.classList.toggle('on', k === active));
}
const ampOf = (c, lo, hi) => 1 - (c - lo) / (hi - lo) * .8;

function setupPinned() {
  html.classList.add('pin');
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const t = document.querySelector(a.getAttribute('href')); if (!t) return; e.preventDefault(); scrollTo({ top: t.getBoundingClientRect().top + scrollY, behavior: 'smooth' }); }));
  gsap.ticker.lagSmoothing(500, 33);
  const SCRUB = .6;

  /* hero: content drifts up and blurs, the light opens further */
  gsap.to('.hero .wrap', { opacity: 0, y: -90, filter: 'blur(8px)', ease: 'none', scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom 30%', scrub: true } });
  gsap.to('.metaTop', { opacity: 0, y: -30, ease: 'none', scrollTrigger: { trigger: '#hero', start: 'top top', end: '40% top', scrub: true } });
  if (heroL) gsap.to('.gl-hero', { scale: 1.12, opacity: .35, ease: 'none', scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true } });

  /* chapter: four statements, the light breathes between them */
  {
    const steps = $$('.step'), o = { c: 3 };
    const set = () => { if (chapL) chapL.amp = ampOf(o.c, 3, 12); };
    const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '#chapter', start: 'top top', end: 'bottom bottom', scrub: SCRUB,
      snap: snapTo([.125, .375, .625, .875, 1]),
      onToggle: s => { if (!s.isActive) dotsFor('ch', 0); },
      onUpdate: s => { if (s.isActive) dotsFor('ch', 4, Math.min(3, Math.floor(s.progress * 4))); } } });
    steps.forEach((s, i) => {
      const n = s.querySelector('.n'), h3 = s.querySelector('h3'), pp = s.querySelector('p');
      tl.fromTo(h3, { opacity: 0, filter: 'blur(14px)', y: 50, letterSpacing: '.06em' }, { opacity: 1, filter: 'blur(0px)', y: 0, letterSpacing: '-0.035em', ease: 'power3.out', duration: .34 }, i + (i ? .02 : 0));
      tl.fromTo([n, pp], { opacity: 0, y: 24 }, { opacity: 1, y: 0, ease: 'power2.out', stagger: .04, duration: .3 }, i + (i ? .06 : .02));
      tl.call(() => scramble(n, .6), null, i + .05);
      if (i < 3) {
        tl.to(h3, { opacity: 0, filter: 'blur(14px)', y: -50, ease: 'power1.in', duration: .3 }, i + .68);
        tl.to([n, pp], { opacity: 0, y: -24, ease: 'power1.in', duration: .26 }, i + .7);
      }
      if (i) { tl.fromTo(o, { c: 12 }, { c: 3, duration: .3, ease: 'sine.out', onUpdate: set }, i);
               tl.to(o, { c: 12, duration: .28, ease: 'sine.in', onUpdate: set }, i - .3); }
    });
    tl.set({}, {}, 4);
  }

  /* products: full-screen scenes; between two, the light collapses and re-ignites (rack focus) */
  {
    const N = scenes.length, bgs = scenes.map(sc => sc.querySelector('.pbg'));
    let pvVis = false; new IntersectionObserver(e => { pvVis = e[0].isIntersecting; }, { rootMargin: '60px' }).observe($('pwrap'));
    sceneL.forEach((l, j) => { if (l) l.gate = () => pvVis && +gsap.getProperty(bgs[j], 'opacity') > .03; });
    const tl = gsap.timeline({ defaults: { ease: 'none' },
      scrollTrigger: { trigger: '#pwrap', start: 'top top', end: 'bottom bottom', scrub: SCRUB,
        snap: snapTo([.22, 1.25, 2.25, 3.25, 4.25, 5.4, 6].map(t => t / N)),
        onToggle: s => { if (!s.isActive) dotsFor('pw', 0); },
        onUpdate: s => { if (s.isActive) dotsFor('pw', N, Math.min(N - 1, Math.floor(s.progress * N + .2))); } } });
    scenes.forEach((sc, i) => {
      const L = sceneL[i], cv = sc.querySelector('canvas.gl'), bg = bgs[i], big = sc.querySelector('h3'), num = sc.querySelector('.num');
      const rest = [sc.querySelector('.top'), sc.querySelector('p'), sc.querySelector('.chips'), sc.querySelector('.btnrow')], o = { c: i ? 14 : 3 };
      const set = () => { if (L) L.amp = ampOf(o.c, 3, 14); if (cv) gsap.set(cv, { scale: 1 + (o.c - 3) / 11 * .18 }); };
      if (i) {
        tl.set(sc, { visibility: 'visible' }, i - .5);
        tl.fromTo(bg, { opacity: 0 }, { opacity: 1, duration: .4, ease: 'power1.out' }, i - .45);
        tl.fromTo(o, { c: 14 }, { c: 3, duration: .42, ease: 'sine.out', onUpdate: set }, i - .42);
        tl.fromTo(big, { opacity: 0, filter: 'blur(14px)', y: 50, letterSpacing: '.08em' }, { opacity: 1, filter: 'blur(0px)', y: 0, letterSpacing: '-0.035em', ease: 'power3.out', duration: .3 }, i - .34);
        tl.fromTo(rest, { opacity: 0, y: 26 }, { opacity: 1, y: 0, ease: 'power2.out', stagger: .03, duration: .26 }, i - .3);
        tl.call(() => scramble(num, .5), null, i - .3);
      } else { gsap.set(sc, { visibility: 'visible' }); gsap.set(bg, { opacity: 1 }); }
      if (i < N - 1) {
        tl.to(big, { opacity: 0, filter: 'blur(14px)', y: -50, ease: 'power1.in', duration: .26 }, i + .48);
        tl.to(rest, { opacity: 0, y: -24, ease: 'power1.in', stagger: .025, duration: .22 }, i + .48);
        tl.to(o, { c: 14, duration: .42, ease: 'sine.in', onUpdate: set }, i + .5);
        tl.to(bg, { opacity: 0, duration: .4, ease: 'power1.in' }, i + .5);
        tl.set(sc, { visibility: 'hidden' }, i + 1.0);
      }
    });
    tl.set({}, {}, N);
  }

  /* finale: three sentences, then the name */
  {
    const lines = $$('.finale .lines span'), name = document.querySelector('.finale .name'), o = { c: 3 };
    const set = () => { if (finL) finL.amp = ampOf(o.c, 3, 9) + .2; };
    const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '#finale', start: 'top top', end: 'bottom bottom', scrub: SCRUB + .3,
      snap: snapTo([.16, .40, .64, .97]),
      onToggle: s => { if (!s.isActive) dotsFor('fi', 0); },
      onUpdate: s => { if (s.isActive) dotsFor('fi', 4, Math.min(3, Math.floor(Math.max(0, s.progress - .04) / .24))); } } });
    lines.forEach((l, i) => {
      const a = .04 + i * .24, b = a + .24, third = .08;
      tl.fromTo(l, { opacity: 0, filter: 'blur(14px)', y: 30, letterSpacing: '0.2em' }, { opacity: 1, filter: 'blur(0px)', y: 0, letterSpacing: '-0.035em', ease: 'power2.out', duration: third }, a)
        .to(l, { opacity: 0, filter: 'blur(14px)', y: -30, ease: 'power1.in', duration: third }, b - third);
      tl.fromTo(o, { c: 3 }, { c: 9, duration: .06, ease: 'sine.in', onUpdate: set }, a - .03).to(o, { c: 3, duration: .08, ease: 'sine.out', onUpdate: set }, a + .03);
    });
    tl.fromTo(name, { opacity: 0, filter: 'blur(14px)', y: 30 }, { opacity: 1, filter: 'blur(0px)', y: 0, ease: 'power2.out', duration: .12 }, .78)
      .fromTo(name.querySelector('b'), { letterSpacing: '.3em' }, { letterSpacing: '-0.015em', ease: 'power3.out', duration: .16 }, .78);
  }
}

function setupFlow() {
  const sc = scenes;
  const fx = () => sc.forEach((s, i) => { const nx = sc[i + 1]; if (!nx) return; const gap = nx.getBoundingClientRect().top - s.getBoundingClientRect().top;
    const t = Math.max(0, Math.min(1, 1 - (gap - 10) / (s.offsetHeight * .8))); s.style.transform = `scale(${1 - .06 * t})`; s.style.opacity = String(1 - .35 * t); });
  if (!reduce) { addEventListener('scroll', fx, { passive: true }); fx(); }
}

/* ============================ boot ============================ */
const navEl = $('dnav'); if (navEl) navAway(navEl);
intro();
if (!reduce) { ScrollTrigger.config({ ignoreMobileResize: true }); setupPinned(); } else setupFlow();
applyLang();
revealHeads(); facts(); fades(); film(); marquee(); cursor(); magnets(); spotlights(); progressLine(); navMarker();
if (!reduce) softScroll(() => ScrollTrigger.getAll());
matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', () => location.reload());
