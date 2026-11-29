// @ts-nocheck
/* v5 homepage renderer (build time, English). The body markup is the approved draft; the statement and the six product scenes
   are generated from src/data/v5/home.ts so the copy lives in one place. */
import body from './home.body.html?raw';
import { HOME } from '@/data/v5/home';

const LOOKS = ['fan', 'reeds', 'warm', 'blob', 'flare', 'fan2'];
const HUES = [0, 0, 0, 0, 0, 150];
export function renderHome() {
  const T = HOME.T.en, P = HOME.P;
  const stmt = T.stmt.map((w, i) => `<span class="w${T['stmt.hl'].includes(i) ? ' hl' : ''}">${w}</span>`).join('');
  const scenes = P.map((p, i) => `<article class="pscene" style="--c:${p.color};--i:${i};--len:${Math.max(...p.name.split(' ').map((w) => w.length))}">
    <div class="pbg look-${LOOKS[i % 6]}" style="--hue:${HUES[i % 6]}deg"><canvas data-px="${p.shape}" data-color="${p.color}" data-manual aria-hidden="true"></canvas></div>
    <div class="top pl"><span class="num">${p.n} / 06</span>${p.live ? '<span class="pill-label live"><i></i><span data-i="live">' + T.live + '</span></span>' : ''}</div>
    <div>
      <h3 class="pl${p.logo ? ' plockup' : ''}">${p.logo ? `<img src="${p.logo}" alt="${p.name}" width="756" height="172">` : p.name}</h3>
      <p class="pl" data-d="${p.key}">${T[p.key]}</p>
      <div class="chips pl">${p.chips.map((c) => `<span class="pill-label">${c}</span>`).join('')}</div>
      <div class="btnrow pl">${p.links.map((l) => `<a class="avo-btn ${l[2] || ''}" href="${l[1]}">${l[0]}</a>`).join('')}</div>
    </div>
  </article>`).join('');
  const names = P.map((p) => p.name);
  const tags = [...new Set(P.flatMap((p) => p.chips))];
  const mq = `<section class="marquee" id="marquee" aria-hidden="true">
    <div class="mq-row big"><div class="mq-in">${names.map((n) => `<span>${n}</span><i>✦</i>`).join('')}</div></div>
    <div class="mq-row sm"><div class="mq-in">${tags.map((c) => `<span>${c}</span><i>/</i>`).join('')}</div></div>
  </section>`;
  return body
    .replace('<section class="marquee" id="marquee" aria-hidden="true"></section>', mq)
    .replace(/<p id="stmt"[^>]*><\/p>/, `<p id="stmt" aria-label="Software that just runs. Built and maintained in Austria.">${stmt}</p>`)
    .replace('<div class="pview wrap" id="pview"></div>', `<div class="pview wrap" id="pview">${scenes}</div>`);
}
