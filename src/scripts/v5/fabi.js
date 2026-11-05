/* /fabi/ portfolio: the portrait resolves from pixel mosaic, the statement lights up, the journey is a pinned chapter,
   skill meters fill as they come into view, project tiles wake on hover. Built on the shared v5 engine. */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initPx, photo, reduce, navAway, smoothAnchors, softScroll } from './engine.js';

gsap.registerPlugin(ScrollTrigger); gsap.ticker.lagSmoothing(500, 33);
const $ = id => document.getElementById(id);
initPx();
const nav = $('dnav'); if (nav) navAway(nav);

/* portrait: mosaic -> sharp on load, back into mosaic as you scroll away */
const pp = photo($('portrait'), $('portrait').dataset.ph);
if (!reduce) {
  const o = { c: 30 }; pp.setCell(30);
  gsap.to(o, { c: 2, duration: 1.8, delay: .25, ease: 'power2.out', onUpdate: () => pp.setCell(o.c),
    onComplete: () => { const s = { c: 2 }; gsap.to(s, { c: 18, ease: 'none', onUpdate: () => pp.setCell(s.c), scrollTrigger: { trigger: '#hero', start: 'center top', end: 'bottom top', scrub: true } }); } });
  gsap.from('.htext > *', { opacity: 0, y: 28, duration: .7, stagger: .08, ease: 'power3.out', delay: .1 });
}

/* project tiles: static dither, alive while hovered or focused */
document.querySelectorAll('.pj').forEach(card => { const c = card.querySelector('canvas')._px; if (!c) return; const on = () => c.live = true, off = () => c.live = false;
  card.addEventListener('mouseenter', on); card.addEventListener('mouseleave', off); card.addEventListener('focusin', on); card.addEventListener('focusout', off); });

if (!reduce) {
  gsap.utils.toArray('.card, .jl li').forEach(el => gsap.from(el, { opacity: 0, y: 26, duration: .65, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'clamp(top 92%)', once: true } }));
  /* skill meters fill, cell by cell */
  document.querySelectorAll('.meter').forEach(m => { const f = m.querySelectorAll('i.f'); gsap.from(f, { scale: 0, duration: .35, stagger: .09, ease: 'back.out(2)', scrollTrigger: { trigger: m, start: 'clamp(top 92%)', once: true } }); });
}

/* scroll scenes run on every screen size; phones get their own layout for them (css: max-width 900px) */
const mqPin = matchMedia('(prefers-reduced-motion: no-preference)');
if (mqPin.matches) { gsap.registerPlugin(ScrollTrigger); ScrollTrigger.config({ ignoreMobileResize: true }); }
if (mqPin.matches) {
  document.documentElement.classList.add('pin'); smoothAnchors(); softScroll(() => ScrollTrigger.getAll());
  /* the statement lights up word by word */
  const words = document.querySelectorAll('#stmt .w');
  gsap.fromTo(words, { opacity: .18 }, { opacity: 1, stagger: .14, ease: 'none', scrollTrigger: { trigger: '#stmt', start: 'top 80%', end: 'bottom 45%', scrub: true } });
}
