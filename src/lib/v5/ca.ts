// @ts-nocheck
/* v5 Craftattack renderer (build time). Every word comes from community.ts (de), unchanged. The schedule, countdown and edition
   switch depend on the visitor, so they are drawn by src/scripts/v5/ca.js; everything else is static HTML. */
import { copy, facts, shots } from '@/data/community';

const IMG = (n: string | number) => `/assets/images/craftattack/ca-${n}.webp`;
const photoBox = (src: string, alt: string) => `<img class="ph-fallback" src="${src}" alt="${alt}" loading="lazy" decoding="async">`;

export function renderCA() {
  const C = copy.de;
  const F = facts;
  const WPH = [3, 1, 4];
  const gal = shots.map((s) => `<figure class="tile" style="margin:0">${photoBox(IMG('world-' + s.n), s.alt)}<canvas data-ph="${IMG('world-' + s.n)}" aria-hidden="true"></canvas><span>${s.cap}</span></figure>`).join('');
  const world = C.world.rows.map((r, i) => `<article class="wscene">${photoBox(IMG('world-' + WPH[i]), '')}<canvas class="photo" data-ph="${IMG('world-' + WPH[i])}" aria-hidden="true"></canvas><div class="scrim"></div><div class="n pl">0${i + 1} / 03</div><h3 class="pl">${r.title}</h3><p class="pl">${r.body}</p></article>`).join('');
  const sched = F.schedule.map((s, i) => `<article class="stage"><div class="top"><h3>${C.schedule.items[i].title}</h3><span class="tag">${C.schedule.opens}</span></div><p>${C.schedule.items[i].body}</p><span class="when">${s.date}</span></article>`).join('');
  const groups = C.features.groups.map((g) => `<div class="fgroup"><h3>${g.title}</h3><div class="fgrid">${g.cards.map((c) => `<article class="fcard"><svg viewBox="0 0 24 24">${c.icon}</svg><h4>${c.title}</h4><p>${c.body}</p></article>`).join('')}</div></div>`).join('');
  const J = C.joinPage, R = C.rulesPage;
  const steps = J.editions[0].steps.map((s) => `<article class="step"><h4>${s.title}</h4><p>${s.body}</p></article>`).join('');
  const ed = J.editions.map((e, i) => `<button aria-pressed="${i === 0}" data-e="${i}">${e.title}</button>`).join('') + `<small>${J.editions[0].note}</small>`;
  const html = `
<header class="mtop"><a class="brand" href="/"><img src="/assets/images/avocloud-mark-dark.svg" alt="" width="22" height="22">AVOCLOUD<i>.NET</i></a></header>
<nav class="dnav" id="dnav" aria-label="Hauptnavigation">
  <a class="brand" href="/"><img src="/assets/images/avocloud-mark-dark.svg" alt="" width="22" height="22">AVOCLOUD<i>.NET</i></a><span class="sep"></span><span class="cur">Craftattack</span>
  <a class="l" href="#about">Über</a><a class="l" href="#world">Welt</a><a class="l" href="#features">Features</a><a class="l" href="#start" data-opt>Mitspielen</a><a class="l" href="#rules" data-opt>Regeln</a><a class="l" href="#faq" data-opt>FAQ</a>
  <a class="avo-btn primary" href="#start">${C.hero.join}</a>
</nav>
<nav class="pdots" id="pdots" aria-hidden="true"></nav>
<main id="top">
  <section class="hero"><div class="hcard" id="hcard">
    ${photoBox(IMG('hero'), C.meta.ogImageAlt)}<canvas class="photo" id="hp" data-ph="${IMG('hero')}" aria-hidden="true"></canvas><canvas class="dis" data-px="dissolve" data-manual data-color="#111215" aria-hidden="true"></canvas><div class="scrim"></div>
    <div class="live"><i></i><span>Server online</span></div>
    <h1>Craftattack</h1>
    <p class="claim">${C.hero.claim}</p>
    <div class="hrow">
      <div style="display:flex;flex-direction:column;gap:14px;align-items:flex-start">
        <div class="addr"><span>${F.address}</span><button id="copy" type="button">${J.copy}</button></div>
        <div class="btnrow"><a class="avo-btn primary" href="#start">${C.hero.join}</a><a class="avo-btn" href="/discord/">${C.hero.discord}</a></div>
      </div>
      <div class="stats3">${C.hero.stats.map((s) => `<div class="st"><b>${s.n}</b><small>${s.l}</small></div>`).join('')}</div>
    </div>
  </div></section>

  <section class="section" id="schedule"><div class="wrap"><h2 class="display">${C.schedule.headline}</h2><div class="stages" id="stages">${sched}</div></div></section>

  <section class="section" id="about" style="padding-top:0"><div class="wrap">
    <h2 class="display" style="margin-bottom:28px">${C.about.headline}</h2>
    <div class="about"><div>${C.about.body.map((p) => `<p>${p}</p>`).join('')}</div><aside class="glance"><h3>${C.about.glanceLabel}</h3>${C.about.glance.map((r) => `<div class="row"><span>${r.title}</span><b>${r.body}</b></div>`).join('')}</aside></div>
  </div></section>

  <section class="world" id="world" aria-label="Die Welt">
    <div class="wrap whead"><h2 class="display">${C.world.title}</h2><p class="lead">${C.world.body}</p></div>
    <div class="wview" id="wview">${world}</div>
  </section>

  <section class="section" id="gallery" style="padding-bottom:0"><div class="wrap"><h2 class="display">${C.gallery.label}</h2><p class="lead">Wische oder scrolle durch die Welt.</p></div><div class="gal">${gal}</div></section>

  <section class="section" id="features"><div class="wrap"><h2 class="display">${C.features.headline}</h2>${groups}</div></section>

  <section class="section" id="start" style="padding-top:0"><div class="wrap">
    <h2 class="display">${J.headline}</h2><p class="lead">${J.intro}</p>
    <div class="ed" id="ed">${ed}</div>
    <div class="steps" id="steps">${steps}</div>
    <div class="side"><div class="box"><h4>${J.voice.title}</h4><p>${J.voice.body}</p></div><div class="box"><h4>${J.help.title}</h4><p>${J.help.body}</p><a class="avo-btn" href="/discord/">${J.discord}</a></div></div>
  </div></section>

  <section class="section" id="rules" style="padding-top:0"><div class="wrap">
    <h2 class="display">${R.headline}</h2><p class="lead">${R.intro}</p>
    <div class="rules">${R.items.map((r) => `<article class="rule"><h4>${r.title}</h4><p>${r.body}</p></article>`).join('')}</div>
    <div class="side"><div class="box"><h4>${R.help.title}</h4><p>${R.help.body}</p></div><div class="box"><p style="margin:0">${R.note}</p></div></div>
  </div></section>

  <section class="section" id="faq" style="padding-top:0"><div class="wrap"><h2 class="display">${C.faq.headline}</h2><div class="faq">${C.faq.items.map((q) => `<details><summary>${q.q}</summary><p>${q.a}</p></details>`).join('')}</div></div></section>

  <section class="fin"><div class="fcard2" id="fin">
    ${photoBox(IMG('world-4'), '')}<canvas class="photo" id="fp" data-ph="${IMG('world-4')}" aria-hidden="true"></canvas><canvas class="dis" data-px="dissolve" data-manual data-color="#111215" aria-hidden="true"></canvas><div class="scrim"></div>
    <h2>Wir sehen uns.</h2><p>${C.finale.sub}</p>
    <div class="btnrow" style="justify-content:center"><a class="avo-btn primary" href="#start">${C.finale.join}</a><a class="avo-btn" href="/discord/">${C.finale.discord}</a></div>
  </div></section>
</main>
<footer class="wrap"><div class="foot"><span>© 2026 avocloud.net · Craftattack</span><nav><a href="/">avocloud.net</a><a href="/discord/">Discord</a><a href="/impressum/">Impressum</a><a href="/regulations/">Regelwerk</a></nav></div></footer>
<nav class="avo-tabbar" aria-label="Hauptnavigation">
  <a class="avo-tab" href="#world"><svg viewBox="0 0 24 24"><path d="m8 3 4 8 5-5 5 15H2L8 3z"/></svg><span>Welt</span></a>
  <a class="avo-tab" href="#features"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="9" rx="2"/><rect x="14" y="3" width="7" height="5" rx="2"/><rect x="14" y="12" width="7" height="9" rx="2"/><rect x="3" y="16" width="7" height="5" rx="2"/></svg><span>Features</span></a>
  <a class="avo-fab" href="#start" aria-label="${C.hero.join}"><svg viewBox="0 0 24 24"><polygon points="6 3 20 12 6 21 6 3"/></svg></a>
  <a class="avo-tab" href="#rules"><svg viewBox="0 0 24 24"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/></svg><span>Regeln</span></a>
  <a class="avo-tab" href="#faq"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/></svg><span>FAQ</span></a>
</nav>`;
  const clientData = {
    address: F.address, copy: J.copy, copied: J.copied,
    schedule: F.schedule.map((s, i) => ({ at: s.at, date: s.date, title: C.schedule.items[i].title, body: C.schedule.items[i].body })),
    open: C.schedule.open, opens: C.schedule.opens, editions: J.editions,
  };
  return { html, clientData, C };
}
