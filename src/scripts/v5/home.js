/* v5 homepage: language toggle, statement words, pixel scenes and the scroll choreography.
   The markup is rendered at build time (src/lib/v5/home.ts, English); this script enhances it. Ported from the approved draft. */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initPx, PX, reduce, snapTo, navAway, softScroll } from './engine.js';

const HOME = JSON.parse(document.getElementById('v5-home').textContent);
const T = HOME.T;
const $ = id => document.getElementById(id);
gsap.registerPlugin(ScrollTrigger);
let lang = 'en', stmtTween = null;
try { if (new URLSearchParams(location.search).get('lang') === 'de') lang = 'de'; } catch (e) {}

function buildStatement() {
  const el = $('stmt'); el.innerHTML = '';
  T[lang].stmt.forEach((w, i) => { const s = document.createElement('span'); s.className = 'w' + (T[lang]['stmt.hl'].includes(i) ? ' hl' : ''); s.textContent = w; el.append(s); });
  if (document.documentElement.classList.contains('pin')) {
    if (stmtTween) { stmtTween.scrollTrigger && stmtTween.scrollTrigger.kill(); stmtTween.kill(); }
    stmtTween = gsap.fromTo(el.querySelectorAll('.w'), { opacity: .16 }, { opacity: 1, stagger: .12, ease: 'none', scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 42%', scrub: true } });
  }
}
function applyLang() {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i]').forEach(e => { const v = T[lang][e.dataset.i]; if (v) e.textContent = v; });
  document.querySelectorAll('[data-d]').forEach(e => { const v = T[lang][e.dataset.d]; if (v) e.textContent = v; });
  document.querySelectorAll('.langbtn, .langlabel').forEach(e => e.textContent = lang === 'en' ? 'DE' : 'EN');
  buildStatement();
}
document.querySelectorAll('[data-lang-toggle]').forEach(b => b.addEventListener('click', () => { lang = lang === 'en' ? 'de' : 'en'; applyLang(); }));

initPx();
addEventListener('DOMContentLoaded', () => {});
/* count-up for the two numbers in the facts row */
document.querySelectorAll('[data-count]').forEach(el => {
  const end = +el.dataset.count, from = end > 100 ? end - 40 : 0; let done = false;
  new IntersectionObserver(([e]) => { if (!e.isIntersecting || done || reduce) return; done = true; const o = { v: from };
    gsap.to(o, { v: end, duration: 1.2, ease: 'power2.out', onUpdate: () => el.textContent = Math.round(o.v) }); }, { threshold: .6 }).observe(el);
});
const navEl = $('dnav'); if (navEl) navAway(navEl);

/* ============================ scroll choreography ============================ */
/* scroll scenes run on every screen size; phones get their own layout for them (css: max-width 900px) */
const mqPin = matchMedia('(prefers-reduced-motion: no-preference)');
if (mqPin.matches) { gsap.registerPlugin(ScrollTrigger); ScrollTrigger.config({ ignoreMobileResize: true }); }
const BLUR = 'blur(12px)', SHARP = 'blur(0px)';
const scenes = [...document.querySelectorAll('.pscene')];

const pd = document.getElementById('pdots'); let pdN = 0, pdOwner = null;
function dotsFor(owner, n, active) {
  if (!n) { if (pdOwner === owner) { pd.classList.remove('on'); pdOwner = null; } return; }
  pdOwner = owner; pd.classList.add('on');
  if (pdN !== n || pd.children.length !== n) { pd.innerHTML = '<i></i>'.repeat(n); pdN = n; }
  [...pd.children].forEach((d, k) => d.classList.toggle('on', k === active));
}

function setupPinned() {
  document.documentElement.classList.add('pin');
  document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const t = document.querySelector(a.getAttribute('href')); if (!t) return; e.preventDefault(); scrollTo({ top: t.getBoundingClientRect().top + scrollY - (t.id === 'top' ? 0 : 0), behavior: 'smooth' }); }));
  gsap.registerPlugin(ScrollTrigger);
  gsap.ticker.lagSmoothing(500, 33);
  const SCRUB = .6;

  /* hero leaves as you scroll */
  gsap.to('.hero .wrap', { opacity: 0, y: -60, ease: 'none', scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom 35%', scrub: true } });

  /* ---------- the chapter: four statements over a pixel orb that swells between them ---------- */
  {
    const steps = [...document.querySelectorAll('.step')], orb = document.querySelector('.orb')._px, o = { c: 3 };
    const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '#chapter', start: 'top top', end: 'bottom bottom', scrub: SCRUB,
      snap: snapTo([.125, .375, .625, .875, 1]),
      onToggle: s => { if (!s.isActive) dotsFor('ch', 0); },
      onUpdate: s => { if (s.isActive) dotsFor('ch', 4, Math.min(3, Math.floor(s.progress * 4))); } } });
    steps.forEach((s, i) => {
      const n = s.querySelector('.n'), h3 = s.querySelector('h3'), pp = s.querySelector('p');
      tl.fromTo(h3, { opacity: 0, filter: 'blur(10px)', y: 34 }, { opacity: 1, filter: 'blur(0px)', y: 0, ease: 'power2.out', duration: .32 }, i + (i ? .02 : 0));
      tl.fromTo([n, pp], { opacity: 0, y: 24 }, { opacity: 1, y: 0, ease: 'power2.out', stagger: .04, duration: .3 }, i + (i ? .06 : .02));
      if (i < 3) {
        tl.to(h3, { opacity: 0, filter: 'blur(10px)', y: -34, ease: 'power1.in', duration: .3 }, i + .68);
        tl.to([n, pp], { opacity: 0, y: -24, ease: 'power1.in', duration: .26 }, i + .7);
      }
      if (i) { tl.fromTo(o, { c: 12 }, { c: 3, duration: .3, ease: 'sine.out', onUpdate: () => orb.setCell(o.c) }, i);
               tl.to(o, { c: 12, duration: .28, ease: 'sine.in', onUpdate: () => orb.setCell(o.c) }, i - .3); }
    });
    tl.set({}, {}, 4);
  }

  /* ---------- the products: full-screen scenes, a rack focus between them ----------
     One surface carries the whole view. A scene is only its pixel field (+ scrim) and its text, so a change
     is two crossfades on top of a constant card: the pixels swell and morph, the text swaps. Nothing opaque
     ever covers the outgoing text, and nothing is hidden by a container fade, so scrubbing back is symmetric. */
  {
    const N = scenes.length, cvs = scenes.map(sc => sc.querySelector('canvas')), bgs = scenes.map(sc => sc.querySelector('.pbg'));
    let pvVis = false; new IntersectionObserver(e => { pvVis = e[0].isIntersecting; }, { rootMargin: '60px' }).observe(document.getElementById('pwrap'));
    cvs.forEach((c, j) => { c._px.gate = () => pvVis && +gsap.getProperty(bgs[j], 'opacity') > .04; });   /* a visible scene always moves, a hidden one costs nothing */
    const tl = gsap.timeline({ defaults: { ease: 'none' },
      scrollTrigger: { trigger: '#pwrap', start: 'top top', end: 'bottom bottom', scrub: SCRUB,
        snap: snapTo([.22, 1.25, 2.25, 3.25, 4.25, 5.4, 6].map(t => t / N)),
        onToggle: s => { if (!s.isActive) dotsFor('pw', 0); },
        onUpdate: s => { if (s.isActive) dotsFor('pw', N, Math.min(N - 1, Math.floor(s.progress * N + .2))); } } });
    scenes.forEach((sc, i) => {
      const px = cvs[i]._px, bg = bgs[i], big = sc.querySelector('h3'), rest = [sc.querySelector('.top'), sc.querySelector('p'), sc.querySelector('.chips'), sc.querySelector('.btnrow')], o = { c: i ? 14 : 3 };
      if (i) {
        tl.set(sc, { visibility: 'visible' }, i - .5);
        tl.fromTo(bg, { opacity: 0 }, { opacity: 1, duration: .4, ease: 'power1.out' }, i - .45);
        tl.fromTo(o, { c: 14 }, { c: 3, duration: .42, ease: 'sine.out', onUpdate: () => px.setCell(o.c) }, i - .42);
        tl.fromTo(big, { opacity: 0, filter: 'blur(10px)', y: 36 }, { opacity: 1, filter: 'blur(0px)', y: 0, ease: 'power2.out', duration: .28 }, i - .34);
        tl.fromTo(rest, { opacity: 0, y: 24 }, { opacity: 1, y: 0, ease: 'power2.out', stagger: .03, duration: .26 }, i - .3);
      } else { gsap.set(sc, { visibility: 'visible' }); gsap.set(bg, { opacity: 1 }); }
      if (i < N - 1) {
        tl.to(big, { opacity: 0, filter: 'blur(10px)', y: -36, ease: 'power1.in', duration: .26 }, i + .48);
        tl.to(rest, { opacity: 0, y: -24, ease: 'power1.in', stagger: .025, duration: .22 }, i + .48);
        tl.to(o, { c: 14, duration: .42, ease: 'sine.in', onUpdate: () => px.setCell(o.c) }, i + .5);
        tl.to(bg, { opacity: 0, duration: .4, ease: 'power1.in' }, i + .5);
        tl.set(sc, { visibility: 'hidden' }, i + 1.0);
      }
    });
    tl.set({}, {}, N);
  }

  /* ---------- the finale: three sentences, then the name, set like a credit ---------- */
  {
    const lines = [...document.querySelectorAll('.finale .lines span')], name = document.querySelector('.finale .name'), bg = document.querySelector('.fbg')._px, o = { c: 3 };
    const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '#finale', start: 'top top', end: 'bottom bottom', scrub: SCRUB + .3,
      snap: snapTo([.16, .40, .64, .97]),
      onToggle: s => { if (!s.isActive) dotsFor('fi', 0); },
      onUpdate: s => { if (s.isActive) dotsFor('fi', 4, Math.min(3, Math.floor(Math.max(0, s.progress - .04) / .24))); } } });
    lines.forEach((l, i) => {
      const a = .04 + i * .24, b = a + .24, third = .08;
      tl.fromTo(l, { opacity: 0, filter: 'blur(10px)', y: 26, letterSpacing: '0.2em' }, { opacity: 1, filter: 'blur(0px)', y: 0, letterSpacing: '-0.02em', ease: 'power2.out', duration: third }, a)
        .to(l, { opacity: 0, filter: 'blur(10px)', y: -26, ease: 'power1.in', duration: third }, b - third);
      tl.fromTo(o, { c: 3 }, { c: 9, duration: .06, ease: 'sine.in', onUpdate: () => bg.setCell(o.c) }, a - .03).to(o, { c: 3, duration: .08, ease: 'sine.out', onUpdate: () => bg.setCell(o.c) }, a + .03);
    });
    tl.fromTo(name, { opacity: 0, filter: 'blur(10px)', y: 30 }, { opacity: 1, filter: 'blur(0px)', y: 0, ease: 'power2.out', duration: .12 }, .78)
      .fromTo(name.querySelector('b'), { letterSpacing: '.3em' }, { letterSpacing: '-0.015em', ease: 'power3.out', duration: .16 }, .78);
  }
}

/* phones, reduced motion or no GSAP: plain flow; the covered sticky card shrinks and dims */
function setupFlow() {
  const sc = scenes;
  const fx = () => sc.forEach((s, i) => { const nx = sc[i + 1]; if (!nx) return; const gap = nx.getBoundingClientRect().top - s.getBoundingClientRect().top;
    const t = Math.max(0, Math.min(1, 1 - (gap - 10) / (s.offsetHeight * .8))); s.style.transform = `scale(${1 - .06 * t})`; s.style.opacity = String(1 - .35 * t); });
  if (!reduce) { addEventListener('scroll', fx, { passive: true }); fx(); }
  sc.forEach(s => { const c = s.querySelector('canvas'); new IntersectionObserver(e => { c._px.live = e[0].isIntersecting; }, { rootMargin: '60px' }).observe(c); });
}


if (lang !== 'en') applyLang();
if (mqPin.matches) { setupPinned(); applyLang(); softScroll(() => ScrollTrigger.getAll()); } else { setupFlow(); }
mqPin.addEventListener('change', () => location.reload());
