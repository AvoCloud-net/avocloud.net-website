/* v6 homepage. Restraint over effects: light is the only image, type stays still.
   - smooth scroll (Lenis), no snapping, only the product stage is pinned
   - one WebGL engine for every light; the hero and closing lights pour out of their own lines of type
   - reveals come out of blur, nothing tilts, scrambles or follows the cursor */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { Light, startLights, reduce } from './light.js';

gsap.registerPlugin(ScrollTrigger);
const HOME = JSON.parse(document.getElementById('v5-home').textContent);
const T = HOME.T;
const $ = id => document.getElementById(id);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const html = document.documentElement;
const narrow = () => innerWidth <= 900;
let lang = 'en';
try { if (new URLSearchParams(location.search).get('lang') === 'de') lang = 'de'; } catch (e) {}

/* ============================ lights ============================ */
const LOOK = {
  fan:     { mode: 0, colors: ['#2457e6', '#ff8a3c', '#ffe2b8'] },
  reeds:   { mode: 1, colors: ['#0b3a9a', '#29d3e6', '#ff6b4a'] },
  warm:    { mode: 2, colors: ['#b3260a', '#ff6a1f', '#ffd08a'] },
  blob:    { mode: 3, colors: ['#ff3a1c', '#5a0c38', '#ffa45a'] },
  strands: { mode: 5, colors: ['#29d3e6', '#ff6b4a', '#f2f8ff'] },
  horizon: { mode: 6, colors: ['#1fc8a0', '#ffb15a', '#fff4e0'] },
};
const glOn = startLights();
const mk = (parent, cls, o) => { const c = document.createElement('canvas'); c.className = 'gl ' + cls; c.setAttribute('aria-hidden', 'true'); parent.prepend(c); return new Light(c, o); };
let heroL, closeL, supL; const sceneL = [];
if (glOn) {
  heroL = mk($('hero'), 'gl-hero', { mode: 7, colors: ['#6a4bff', '#ff6b4a', '#fff2e6'], grow: reduce ? 1 : 0, scale: .55 });
  closeL = mk($('contact'), 'gl-close', { mode: 7, colors: ['#2457e6', '#ff8a3c', '#ffe9cc'], warm: -5, grow: reduce ? 1 : 0, scale: .5 });
  $$('.pscene').forEach((sc, i) => {
    const bg = sc.querySelector('.pbg'); const key = (bg.className.match(/look-(\w+)/) || [])[1] || 'fan';
    const L = LOOK[key] || LOOK.fan;
    sceneL[i] = mk(bg, 'gl-scene', { mode: L.mode, colors: L.colors, ax: narrow() ? .5 : .68, top: .02, scale: L.mode === 3 ? .65 : .5 });
  });
  const sup = document.querySelector('.support'); if (sup) supL = mk(sup, 'gl-sup', { mode: 2, colors: ['#b3260a', '#ff6a1f', '#ffd08a'], ax: narrow() ? .7 : .8, scale: .45 });
}
/* a drip light starts exactly under its line of type and is exactly as wide */
function fitDrip(L, el, warmEl) {
  if (!L || !el) return;
  const c = L.c.getBoundingClientRect(), r = el.getBoundingClientRect(); if (!c.height || !r.width) return;
  L.ax = (r.left + r.width / 2 - c.left) / c.width;
  const fs = parseFloat(getComputedStyle(el).fontSize) || 16;
  L.top = (r.bottom - fs * .16 - c.top) / c.height;
  L.w0 = (r.width / 2) / c.height;
  if (warmEl) { const w = warmEl.getBoundingClientRect(); L.warm = (w.left - (r.left + r.width / 2)) / (r.width / 2); }
}
const fitAll = () => { fitDrip(heroL, $('wm'), document.querySelector('#wm > span')); fitDrip(closeL, $('cl-lines')); };
addEventListener('resize', fitAll); document.fonts && document.fonts.ready.then(fitAll); fitAll();

/* ============================ text ============================ */
function splitWords(el) {
  const txt = el.textContent.trim(); if (el.dataset.split === txt) return;
  el.dataset.split = txt; el.setAttribute('aria-label', txt);
  el.innerHTML = txt.split(/\s+/).map(w => `<span class="wd" aria-hidden="true"><span class="wi">${w}</span></span>`).join(' ');
  if (el.dataset.shown || reduce) gsap.set(el.querySelectorAll('.wi'), { y: 0, opacity: 1, filter: 'blur(0px)' });
}
const SPLIT = '.ed-lead, .support h2';
function revealWords() {
  $$(SPLIT).forEach(el => {
    splitWords(el); if (reduce || el.dataset.st) return; el.dataset.st = 1;
    gsap.set(el.querySelectorAll('.wi'), { y: '.25em', opacity: 0, filter: 'blur(14px)' });
    ScrollTrigger.create({ trigger: el, start: 'top 85%', once: true, onEnter: () => { el.dataset.shown = 1;
      gsap.to(el.querySelectorAll('.wi'), { y: 0, opacity: 1, filter: 'blur(0px)', duration: 1.6, ease: 'power3.out', stagger: .025 }); } });
  });
}
function applyLang() {
  html.lang = lang;
  $$('[data-i]').forEach(e => { const v = T[lang][e.dataset.i]; if (v) e.textContent = v; });
  $$('[data-d]').forEach(e => { const v = T[lang][e.dataset.d]; if (v) e.textContent = v; });
  $$('.langbtn, .langlabel').forEach(e => e.textContent = lang === 'en' ? 'DE' : 'EN');
  $$(SPLIT).forEach(splitWords); fitAll();
}
$$('[data-lang-toggle]').forEach(b => b.addEventListener('click', () => { lang = lang === 'en' ? 'de' : 'en'; applyLang(); ScrollTrigger.refresh(); }));

/* ============================ hero ============================ */
function intro() {
  const wm = $('wm'), parts = $$('.h-meta span, .h-credits > *');
  if (reduce) { html.classList.remove('intro'); return; }
  gsap.set(wm, { opacity: 0, filter: 'blur(24px)' }); gsap.set(parts, { opacity: 0, y: 12 });
  html.classList.remove('intro');
  const tl = gsap.timeline({ delay: .25 });
  tl.to(wm, { opacity: 1, filter: 'blur(0px)', duration: 2, ease: 'power2.out' }, 0);
  if (heroL) tl.fromTo(heroL, { grow: 0, amp: .35 }, { grow: 1, amp: 1, duration: 3.6, ease: 'power2.inOut' }, .7);
  tl.to(parts, { opacity: 1, y: 0, duration: 1.4, ease: 'power3.out', stagger: .09 }, 1.7);
}

/* ============================ reveals ============================ */
function reveals() {
  if (reduce) return;
  const up = (els, o = {}) => els.forEach(el => gsap.from(el, { y: 24, opacity: 0, filter: 'blur(10px)', duration: 1.5, ease: 'power3.out', ...o, scrollTrigger: { trigger: el, start: 'top 90%', once: true } }));
  up($$('.ed-label'));
  $$('.pr').forEach((p, i) => {
    gsap.set(p, { '--ln': 0 });
    ScrollTrigger.create({ trigger: p, start: 'top 90%', once: true, onEnter: () => {
      gsap.to(p, { '--ln': 1, duration: 1.6, ease: 'expo.out', delay: i * .12 });
      gsap.from(p.children, { y: 20, opacity: 0, filter: 'blur(8px)', duration: 1.4, ease: 'power3.out', stagger: .08, delay: .15 + i * .12 }); } });
  });
  $$('.row').forEach(r => {
    gsap.set(r, { '--ln': 0 });
    ScrollTrigger.create({ trigger: r, start: 'top 88%', once: true, onEnter: () => {
      gsap.to(r, { '--ln': 1, duration: 1.8, ease: 'expo.out' });
      gsap.from(r.children, { y: 22, opacity: 0, filter: 'blur(8px)', duration: 1.4, ease: 'power3.out', stagger: .08, delay: .1 }); } });
  });
  up($$('.support p, .support .avo-btn'));
  if (supL) ScrollTrigger.create({ trigger: '.support', start: 'top 85%', once: true, onEnter: () => gsap.fromTo(supL, { amp: 0 }, { amp: 1, duration: 2.4, ease: 'power2.out' }) });
  /* closing: the three lines arrive, then the light falls out of them */
  const lines = $$('#cl-lines span');
  gsap.set(lines, { opacity: 0, y: 30, filter: 'blur(16px)' });
  ScrollTrigger.create({ trigger: '#cl-lines', start: 'top 75%', once: true, onEnter: () => {
    gsap.to(lines, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.6, ease: 'power3.out', stagger: .18, onComplete: fitAll });
    if (closeL) gsap.fromTo(closeL, { grow: 0, amp: .3 }, { grow: 1, amp: 1, duration: 3.4, ease: 'power2.inOut', delay: .6 });
  } });
  up($$('.cl-credits .cr'), { stagger: .08 });
}

/* ============================ nav ============================ */
function navAway(nav) {
  let y = scrollY;
  addEventListener('scroll', () => { const d = scrollY - y; y = scrollY;
    if (scrollY < innerHeight * .8 || d < -4) nav.classList.remove('away'); else if (d > 4) nav.classList.add('away'); }, { passive: true });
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

/* ============================ product stage (the one pinned part) ============================ */
const scenes = $$('.pscene');
const pd = $('pdots');
function dots(n, active) {
  if (!n) { pd.classList.remove('on'); return; }
  pd.classList.add('on'); if (pd.children.length !== n) pd.innerHTML = '<i></i>'.repeat(n);
  [...pd.children].forEach((d, k) => d.classList.toggle('on', k === active));
}
function stage() {
  html.classList.add('pin');
  const N = scenes.length, bgs = scenes.map(sc => sc.querySelector('.pbg'));
  let vis = false; new IntersectionObserver(e => { vis = e[0].isIntersecting; }, { rootMargin: '60px' }).observe($('pwrap'));
  sceneL.forEach((l, j) => { if (l) l.gate = () => vis && +gsap.getProperty(bgs[j], 'opacity') > .03; });
  const tl = gsap.timeline({ defaults: { ease: 'none' },
    scrollTrigger: { trigger: '#pwrap', start: 'top top', end: 'bottom bottom', scrub: 1,
      onToggle: s => { if (!s.isActive) dots(0); },
      onUpdate: s => { if (s.isActive) dots(N, Math.min(N - 1, Math.floor(s.progress * N + .2))); } } });
  scenes.forEach((sc, i) => {
    const L = sceneL[i], cv = sc.querySelector('canvas.gl'), bg = bgs[i], big = sc.querySelector('h3');
    const rest = [sc.querySelector('.top'), sc.querySelector('p'), sc.querySelector('.chips'), sc.querySelector('.btnrow')], o = { c: i ? 1 : 0 };
    const set = () => { if (L) L.amp = 1 - o.c * .8; if (cv) gsap.set(cv, { scale: 1 + o.c * .12 }); };
    if (i) {
      tl.set(sc, { visibility: 'visible' }, i - .5);
      tl.fromTo(bg, { opacity: 0 }, { opacity: 1, duration: .4, ease: 'power1.out' }, i - .45);
      tl.fromTo(o, { c: 1 }, { c: 0, duration: .45, ease: 'sine.out', onUpdate: set }, i - .45);
      tl.fromTo(big, { opacity: 0, filter: 'blur(16px)', y: 40 }, { opacity: 1, filter: 'blur(0px)', y: 0, ease: 'power3.out', duration: .32 }, i - .34);
      tl.fromTo(rest, { opacity: 0, y: 20, filter: 'blur(8px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', ease: 'power2.out', stagger: .03, duration: .28 }, i - .3);
    } else { gsap.set(sc, { visibility: 'visible' }); gsap.set(bg, { opacity: 1 }); }
    if (i < N - 1) {
      tl.to(big, { opacity: 0, filter: 'blur(16px)', y: -40, ease: 'power1.in', duration: .26 }, i + .5);
      tl.to(rest, { opacity: 0, y: -20, filter: 'blur(8px)', ease: 'power1.in', stagger: .02, duration: .22 }, i + .5);
      tl.to(o, { c: 1, duration: .45, ease: 'sine.in', onUpdate: set }, i + .5);
      tl.to(bg, { opacity: 0, duration: .4, ease: 'power1.in' }, i + .55);
      tl.set(sc, { visibility: 'hidden' }, i + 1.0);
    }
  });
  tl.set({}, {}, N);
}

/* ============================ boot ============================ */
let lenis = null;
if (!reduce) {
  lenis = new Lenis({ lerp: .09, smoothWheel: true, wheelMultiplier: .9 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
}
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  const id = a.getAttribute('href'); const t = id === '#top' ? 0 : document.querySelector(id); if (t == null) return;
  e.preventDefault(); if (lenis) lenis.scrollTo(t, { duration: 1.8 }); else (t === 0 ? scrollTo({ top: 0, behavior: 'smooth' }) : t.scrollIntoView({ behavior: 'smooth' }));
}));
const navEl = $('dnav'); if (navEl) navAway(navEl);
applyLang();
intro();
if (!reduce) {
  ScrollTrigger.config({ ignoreMobileResize: true });
  stage();
  gsap.to(['.h-mark', '.h-credits', '.h-meta'], { opacity: 0, ease: 'none', scrollTrigger: { trigger: '#hero', start: 'top top', end: '65% top', scrub: true } });
  if (heroL) gsap.to('.gl-hero', { opacity: .1, ease: 'none', scrollTrigger: { trigger: '#hero', start: '10% top', end: 'bottom top', scrub: true } });
}
revealWords(); reveals(); navMarker();
addEventListener('load', () => { fitAll(); ScrollTrigger.refresh(); });
matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', () => location.reload());
