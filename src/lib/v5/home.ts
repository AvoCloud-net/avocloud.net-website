// @ts-nocheck
/* Homepage renderer (build time, English). The body markup lives in home.body.html; the six product scenes are
   generated from src/data/v5/home.ts so the copy lives in one place. Each scene names its light (see scripts/v6/light.js). */
import body from './home.body.html?raw';
import { HOME } from '@/data/v5/home';

const LOOKS = ['fan', 'reeds', 'warm', 'blob', 'strands', 'horizon'];
export function renderHome() {
  const T = HOME.T.en, P = HOME.P;
  const scenes = P.map((p, i) => `<article class="pscene" style="--c:${p.color};--i:${i};--len:${Math.max(...p.name.split(' ').map((w) => w.length))}">
    <div class="pbg look-${LOOKS[i % 6]}"></div>
    <div class="top pl"><span class="num">${p.n} / 06</span>${p.live ? '<span class="pill-label live"><i></i><span data-i="live">' + T.live + '</span></span>' : ''}</div>
    <div>
      <h3 class="pl${p.logo ? ' plockup' : ''}">${p.logo ? `<img src="${p.logo}" alt="${p.name}" width="756" height="172">` : p.name}</h3>
      <p class="pl" data-d="${p.key}">${T[p.key]}</p>
      <div class="chips pl">${p.chips.map((c) => `<span class="pill-label">${c}</span>`).join('')}</div>
      <div class="btnrow pl">${p.links.map((l) => `<a class="avo-btn ${l[2] || ''}" href="${l[1]}">${l[0]}</a>`).join('')}</div>
    </div>
  </article>`).join('');
  return body.replace('<div class="pview wrap" id="pview"></div>', `<div class="pview wrap" id="pview">${scenes}</div>`);
}
