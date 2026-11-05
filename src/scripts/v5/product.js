/* v5 product pages: interactions and scroll motion. The markup is rendered at build time (src/lib/v5/product.ts);
   this script only enhances it. Ported from the approved draft (brand/docs/product-next.html). */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initPx, reduce, makeDots, navAway, smoothAnchors, snapTo, softScroll } from './engine.js';

const $ = id => document.getElementById(id);
initPx();
const nav = $('dnav'); if (nav) navAway(nav);

/* module search, click to expand */
const q = $('q');
if (q) { const mods = [...document.querySelectorAll('.mod')];
  q.addEventListener('input', () => { const v = q.value.trim().toLowerCase(); let n = 0; mods.forEach(m => { const ok = !v || m.dataset.s.includes(v); m.hidden = !ok; if (ok) n++; }); $('qn').textContent = n; $('none').hidden = n > 0; });
  mods.forEach(m => m.addEventListener('click', () => m.classList.toggle('open'))); }

/* comparison: filter chips and column highlight */
const cmp = $('cmp');
if (cmp) {
  document.querySelectorAll('.chipbar button').forEach(b => b.addEventListener('click', () => { document.querySelectorAll('.chipbar button').forEach(x => x.setAttribute('aria-pressed', x === b)); cmp.querySelectorAll('tbody tr').forEach(tr => { tr.hidden = b.dataset.f === 'only' && tr.dataset.r !== 'only'; }); }));
  cmp.querySelectorAll('td[data-c], th[data-c]').forEach(c => { c.addEventListener('mouseenter', () => cmp.querySelectorAll(`[data-c="${c.dataset.c}"]`).forEach(x => x.classList.add('hl'))); c.addEventListener('mouseleave', () => cmp.querySelectorAll('.hl').forEach(x => x.classList.remove('hl'))); });
}

/* audience tabs (EduGrade): the panel is server-rendered for the first reader */
const panel = $('panel'), audEl = $('v5-aud');
if (panel && audEl) { const who = JSON.parse(audEl.textContent);
  const show = i => { const w = who[i]; panel.innerHTML = `<h3>${w.h}</h3><div class="pts">${w.p.map(p => `<div><b>${p[0]}</b><p>${p[1]}</p></div>`).join('')}</div>`; if (!reduce) gsap.from(panel.children, { opacity: 0, y: 14, duration: .35, stagger: .05, ease: 'power2.out' }); };
  document.querySelectorAll('.tabs button').forEach(b => b.addEventListener('click', () => { document.querySelectorAll('.tabs button').forEach(x => x.setAttribute('aria-selected', x === b)); show(+b.dataset.w); })); }

/* motion */
/* scroll scenes run on every screen size; phones get their own layout for them (css: max-width 900px) */
const mqPin = matchMedia('(prefers-reduced-motion: no-preference)');
if (mqPin.matches) { gsap.registerPlugin(ScrollTrigger); ScrollTrigger.config({ ignoreMobileResize: true }); }
const dots = makeDots($('pdots'));
if (!reduce) {
  gsap.registerPlugin(ScrollTrigger); gsap.ticker.lagSmoothing(500, 33);
  document.querySelectorAll('[data-num]').forEach(el => { const n = +el.dataset.num; if (!n) return; const o = { v: 0 }; gsap.to(o, { v: n, duration: 1.4, ease: 'power2.out', delay: .3, onUpdate: () => el.textContent = Math.round(o.v) }); });
  gsap.utils.toArray('.card:not(.mod), .tstep, .node, .panel, .quote, .note, .tw, .faq details').forEach(el => gsap.from(el, { opacity: 0, y: 26, duration: .65, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'clamp(top 92%)', once: true } }));
  const mods = gsap.utils.toArray('.mod'); if (mods.length) ScrollTrigger.batch(mods, { start: 'clamp(top 94%)', once: true, onEnter: b => gsap.from(b, { opacity: 0, y: 24, duration: .55, stagger: .04, ease: 'power3.out' }) });
  document.querySelectorAll('.tl').forEach(tl => { const f = tl.querySelector('.fill'); gsap.to(f, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: tl, start: 'top 70%', end: 'bottom 60%', scrub: true } });
    tl.querySelectorAll('.tstep').forEach(st => ScrollTrigger.create({ trigger: st, start: 'top 68%', onEnter: () => st.classList.add('on'), onLeaveBack: () => st.classList.remove('on') })); });
  const fl = $('flow'); if (fl && matchMedia('(min-width: 900px)').matches) gsap.fromTo(fl.querySelector('.rail i'), { x: 0 }, { x: () => fl.querySelector('.rail').offsetWidth - 12, ease: 'none', scrollTrigger: { trigger: fl, start: 'top 75%', end: 'bottom 55%', scrub: true } });
}
if (mqPin.matches) {
  document.documentElement.classList.add('pin');
  smoothAnchors(); softScroll(() => ScrollTrigger.getAll());
  gsap.registerPlugin(ScrollTrigger);
  gsap.to('#hcard h1, #hcard .hrow', { opacity: 0, y: -40, ease: 'none', scrollTrigger: { trigger: '#hcard', start: 'top top', end: 'bottom 30%', scrub: true } });
  const chap = document.querySelector('.chapter');
  if (chap) {
    const steps = [...chap.querySelectorAll('.step')], N = steps.length, orb = chap.querySelector('canvas.orb')._px, o = { c: 3 };
    const pts = steps.map((_, i) => (i + .5) / N).concat([1]);
    const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: chap, start: 'top top', end: 'bottom bottom', scrub: .6, snap: snapTo(pts),
      onToggle: s => { if (!s.isActive) dots(0); }, onUpdate: s => { if (s.isActive) dots(N, Math.min(N - 1, Math.floor(s.progress * N))); } } });
    steps.forEach((s, i) => { const n = s.querySelector('.n'), h = s.querySelector('h3'), pp = s.querySelector('p'), rest = [n].concat(pp ? [pp] : []);
      tl.fromTo(h, { opacity: 0, filter: 'blur(10px)', y: 34 }, { opacity: 1, filter: 'blur(0px)', y: 0, ease: 'power2.out', duration: .32 }, i + (i ? .02 : 0));
      tl.fromTo(rest, { opacity: 0, y: 22 }, { opacity: 1, y: 0, ease: 'power2.out', stagger: .04, duration: .28 }, i + (i ? .06 : .02));
      if (i < N - 1) { tl.to(h, { opacity: 0, filter: 'blur(10px)', y: -34, ease: 'power1.in', duration: .3 }, i + .68); tl.to(rest, { opacity: 0, y: -22, ease: 'power1.in', stagger: .03, duration: .26 }, i + .7); }
      if (i) { tl.fromTo(o, { c: 12 }, { c: 3, duration: .3, ease: 'sine.out', onUpdate: () => orb.setCell(o.c) }, i); tl.to(o, { c: 12, duration: .28, ease: 'sine.in', onUpdate: () => orb.setCell(o.c) }, i - .3); } });
    tl.set({}, {}, N);
  }
}
