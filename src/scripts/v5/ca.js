/* v5 Craftattack: live schedule and countdown, edition switch, photo mosaic and the scroll choreography.
   The page is rendered at build time (src/lib/v5/ca.ts) from community.ts; this script enhances it. Ported from the approved draft. */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initPx, photo, PH, reduce, snapTo, makeDots, navAway, smoothAnchors, softScroll } from './engine.js';

gsap.registerPlugin(ScrollTrigger); gsap.ticker.lagSmoothing(500, 33);
const $ = id => document.getElementById(id);
const C = JSON.parse($('v5-ca').textContent);
initPx();
const nav = $('dnav'); if (nav) navAway(nav);

/* address copy */
const cp = $('copy'); if (cp) cp.addEventListener('click', async () => { try { await navigator.clipboard.writeText(C.address); } catch (e) {} cp.textContent = C.copied; setTimeout(() => cp.textContent = C.copy, 1400); });

/* schedule: which stages are open and what comes next depends on the visitor's clock, so it is drawn here */
const sched = C.schedule.map(s => ({ ...s, at: new Date(s.at) }));
const nextIdx = () => sched.findIndex(s => s.at.getTime() > Date.now());
function renderStages() { const n = nextIdx();
  $('stages').innerHTML = sched.map((s, i) => { const open = s.at.getTime() <= Date.now(), isNext = i === n;
    return `<article class="stage ${isNext ? 'next' : ''}"><div class="top"><h3>${s.title}</h3>${open ? `<span class="tag ok"><i></i>${C.open}</span>` : `<span class="tag">${C.opens}</span>`}</div><p>${s.body}</p>${isNext ? `<div class="cd" data-cd="${s.at.getTime()}"><div><b>–</b><small>Tage</small></div><div><b>–</b><small>Std</small></div><div><b>–</b><small>Min</small></div><div><b>–</b><small>Sek</small></div></div>` : ''}<span class="when">${s.date}</span></article>`; }).join(''); }
function tickCd() { document.querySelectorAll('[data-cd]').forEach(el => { const ms = Math.max(0, +el.dataset.cd - Date.now()), s = Math.floor(ms / 1000), d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60), ss = s % 60; [...el.querySelectorAll('b')].forEach((b, k) => b.textContent = String([d, h, m, ss][k]).padStart(k ? 2 : 1, '0')); }); }
renderStages(); tickCd(); setInterval(tickCd, 1000);

/* edition switch for the join steps */
let ed = 0;
function renderEd() { $('ed').innerHTML = C.editions.map((e, i) => `<button aria-pressed="${i === ed}" data-e="${i}">${e.title}</button>`).join('') + `<small>${C.editions[ed].note}</small>`;
  $('steps').innerHTML = C.editions[ed].steps.map(s => `<article class="step"><h4>${s.title}</h4><p>${s.body}</p></article>`).join('');
  $('ed').querySelectorAll('button').forEach(b => b.addEventListener('click', () => { ed = +b.dataset.e; renderEd(); })); }
renderEd();

/* photos: every canvas[data-ph] is a photo drawn as mosaic cells that resolve */
document.querySelectorAll('canvas[data-ph]').forEach(c => photo(c, c.dataset.ph));
const hp = $('hp')._ph, fp = $('fp')._ph;
const WSC = [...document.querySelectorAll('.wscene')];

/* ---------- motion ---------- */
/* scroll scenes run on every screen size; phones get their own layout for them (css: max-width 900px) */
const mqPin = matchMedia('(prefers-reduced-motion: no-preference)');
if (mqPin.matches) { gsap.registerPlugin(ScrollTrigger); ScrollTrigger.config({ ignoreMobileResize: true }); }
const dots = makeDots($('pdots'));
/* a photo that is mosaic until it is looked at */
function resolveOnView(p, from) { p.setCell(from); new IntersectionObserver((e, io) => { if (!e[0].isIntersecting) return; io.disconnect(); const o = { c: from }; gsap.to(o, { c: 2, duration: 1.1, ease: 'power2.out', onUpdate: () => p.setCell(o.c) }); }, { threshold: .35 }).observe(p.c); }
if (!reduce) {
  gsap.registerPlugin(ScrollTrigger); gsap.ticker.lagSmoothing(500, 33);
  document.querySelectorAll('.tile').forEach(t => resolveOnView(t.querySelector('canvas')._ph, 22));
  gsap.utils.toArray('.fcard, .step, .rule, .stage, .box').forEach(el => gsap.from(el, { opacity: 0, y: 28, duration: .7, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'clamp(top 92%)', once: true } }));
  const fo = { c: 24 }; fp.setCell(24); gsap.to(fo, { c: 2, ease: 'none', onUpdate: () => fp.setCell(fo.c), scrollTrigger: { trigger: '#fin', start: 'top bottom', end: 'top 35%', scrub: true } });
}
if (mqPin.matches) {
  document.documentElement.classList.add('pin');
  smoothAnchors(); softScroll(() => ScrollTrigger.getAll());
  /* hero: the photo slowly pulls back, then breaks into mosaic as you leave it */
  const ho = { c: 2 }; gsap.fromTo(hp, { zoom: 1.12 }, { zoom: 1, duration: 2.2, ease: 'power2.out', onUpdate: () => hp.draw() });
  gsap.to(ho, { c: 20, ease: 'none', onUpdate: () => hp.setCell(ho.c), scrollTrigger: { trigger: '#hcard', start: 'top top', end: 'bottom top', scrub: .5 } });
  gsap.to('#hcard h1, #hcard .claim, #hcard .hrow, #hcard .live', { opacity: 0, y: -50, ease: 'none', scrollTrigger: { trigger: '#hcard', start: 'top top', end: 'bottom 40%', scrub: true } });
  /* world: three full-screen photo scenes; the pixels swell between them */
  {
    const sc = [...document.querySelectorAll('.wscene')], N = sc.length, ph = sc.map(s => s.querySelector('canvas')._ph), pl = sc.map(s => s.querySelectorAll('.pl'));
    const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '#wview', endTrigger: '#world', start: 'top top', end: 'bottom bottom', scrub: .6,
      snap: snapTo([0.5, 1.5, 2.5].map(t => t / N).concat([1])), onToggle: s => { if (!s.isActive) dots(0); }, onUpdate: s => { if (s.isActive) dots(N, Math.min(N - 1, Math.floor(s.progress * N))); } } });
    sc.forEach((s, i) => { const o = { c: i ? 22 : 2 };
      if (i) { tl.set(s, { visibility: 'visible' }, i - .5); tl.fromTo(s, { opacity: 0 }, { opacity: 1, duration: .4, ease: 'power1.out' }, i - .45); tl.fromTo(o, { c: 22 }, { c: 2, duration: .45, ease: 'sine.out', onUpdate: () => ph[i].setCell(o.c) }, i - .42);
        tl.fromTo(pl[i], { opacity: 0, y: 34 }, { opacity: 1, y: 0, ease: 'power2.out', stagger: .05, duration: .3 }, i - .22); } else { gsap.set(s, { visibility: 'visible', opacity: 1 }); }
      if (i < N - 1) { tl.to(pl[i], { opacity: 0, y: -30, ease: 'power1.in', stagger: .04, duration: .26 }, i + .5); tl.to(o, { c: 22, duration: .45, ease: 'sine.in', onUpdate: () => ph[i].setCell(o.c) }, i + .52); tl.set(s, { visibility: 'hidden' }, i + 1.0); } });
    tl.set({}, {}, N);
  }
} else {
  /* phones: world scenes are stacked cards whose photos resolve when seen */
  document.querySelectorAll('.wscene').forEach(sc => { const p = sc.querySelector('canvas')._ph; resolveOnView(p, 18); });
  if (!reduce) { const o = { c: 2 }; gsap.to(o, { c: 18, ease: 'none', onUpdate: () => hp.setCell(o.c), scrollTrigger: { trigger: '#hcard', start: 'center top', end: 'bottom top', scrub: true } }); }
}
/* live dissolve canvases follow the visible card */
