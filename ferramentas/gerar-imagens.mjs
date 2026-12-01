// Gera logos, camisetas e banners da Litoral em SVG + PNG.
// Uso: cd ferramentas && npm i && npm run gerar
import { Resvg } from '@resvg/resvg-js';
import { writeFileSync, mkdirSync, rmSync, copyFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', 'assets-marca');

// ---------- Paleta ----------
export const C = {
  off: '#F7F3EC', sand: '#E6D5B8', drift: '#C9B08A', sea: '#1E4D5C',
  sky: '#8EC3DB', green: '#3E5A3A', ink: '#141414', foam: '#FFFFFF',
};
const FONT = "TeX Gyre Adventor, Montserrat, DejaVu Sans, sans-serif";
const SCRIPT = "TeX Gyre Chorus, Allura, cursive";

// ---------- Grafismos da marca (cada um em sua própria caixa) ----------
// Todos recebem a cor `c` e retornam <g> desenhado num viewBox conhecido.

// Onda (03) — caixa 200x110
const wave = (c, sw = 7) => `
<g fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">
  <path d="M6 92 C 40 92, 62 80, 84 56 C 108 28, 140 12, 168 20 C 192 27, 198 52, 182 62 C 170 70, 154 62, 160 50"/>
  <path d="M112 92 C 98 74, 104 48, 130 40 C 146 35, 160 42, 164 50"/>
  <path d="M112 92 C 140 98, 170 96, 196 88"/>
</g>`;

// Três linhas onduladas (logo principal) — caixa 200x40
const squiggle = (c, sw = 3.2, n = 3) => {
  let out = `<g fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round">`;
  for (let i = 0; i < n; i++) {
    const y = 8 + i * 11;
    let d = `M4 ${y}`;
    for (let x = 4; x < 196; x += 24) d += ` q 6 -6 12 0 t 12 0`;
    out += `<path d="${d}"/>`;
  }
  return out + '</g>';
};

// Palmeira (05) — caixa 200x240
const palm = (c) => {
  const cx = 110, cy = 70;
  const leaf = (ang, len, droop, w) => {
    const a = (ang * Math.PI) / 180;
    const tx = cx + Math.cos(a) * len, ty = cy + Math.sin(a) * len + droop;
    const mx = cx + Math.cos(a) * len * 0.55, my = cy + Math.sin(a) * len * 0.55 - droop * 0.15;
    const px = -Math.sin(a) * w, py = Math.cos(a) * w;
    return `<path d="M${cx} ${cy} Q ${mx + px} ${my + py - w * 0.6} ${tx} ${ty} Q ${mx - px} ${my - py - w * 0.6} ${cx} ${cy} Z"/>`;
  };
  return `<g fill="${c}">
    <path d="M104 72 C 98 120, 92 170, 74 226 L 90 228 C 104 172, 114 122, 116 72 Z"/>
    ${leaf(-170, 92, 38, 16)}${leaf(-140, 84, 22, 15)}${leaf(-105, 62, 6, 12)}
    ${leaf(-60, 70, 10, 13)}${leaf(-25, 90, 30, 15)}${leaf(5, 92, 46, 15)}${leaf(160, 80, 52, 14)}
    <circle cx="106" cy="80" r="6"/><circle cx="116" cy="82" r="6"/><circle cx="110" cy="90" r="5.5"/>
    <path d="M40 230 q 30 -8 60 -2 q 30 -6 70 2 l 0 4 l -130 0 z"/>
  </g>`;
};

// Sol nascendo (02) — caixa 240x140
const sun = (c, sw = 5) => {
  let rays = '';
  for (let i = 0; i <= 10; i++) {
    const a = Math.PI + (i * Math.PI) / 10;
    const r1 = 58, r2 = i % 2 ? 84 : 98;
    rays += `<line x1="${120 + Math.cos(a) * r1}" y1="${96 + Math.sin(a) * r1}" x2="${120 + Math.cos(a) * r2}" y2="${96 + Math.sin(a) * r2}"/>`;
  }
  return `<g fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round">
    ${rays}<path d="M78 96 A 42 42 0 0 1 162 96"/>
    <line x1="10" y1="98" x2="230" y2="98"/><line x1="40" y1="114" x2="200" y2="114"/>
    <line x1="72" y1="128" x2="168" y2="128"/></g>`;
};

// Monograma L (09) — caixa 200x160
const monoL = (c) => `<g fill="${c}">
  <path d="M70 6 L 104 6 L 58 112 Q 110 96 168 108 L 160 128 Q 100 118 30 140 Z"/>
  <path d="M34 150 Q 100 124 196 140 L 194 146 Q 104 134 40 158 Z"/></g>`;

// Montanha + mar (06) — caixa 240x150
const mountains = (c, sw = 5) => `<g fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">
  <path d="M20 96 L 70 52 L 86 62 L 118 26 L 158 80 L 176 66 L 214 96"/>
  <path d="M100 46 L 112 58"/><circle cx="196" cy="24" r="12"/>
  <line x1="8" y1="104" x2="232" y2="104"/>
  <path d="M30 120 q 15 -8 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0"/>
  <path d="M46 136 q 15 -8 30 0 t 30 0 t 30 0 t 30 0 t 30 0"/></g>`;

// Prancha com L (logo 1) — caixa 120x420
const board = (c, sw = 6) => `<g>
  <path d="M60 8 C 100 50, 108 200, 104 300 C 102 360, 96 400, 84 408 Q 72 400 60 410 Q 48 400 36 408 C 24 400, 18 360, 16 300 C 12 200, 20 50, 60 8 Z" fill="none" stroke="${c}" stroke-width="${sw}" stroke-linejoin="round"/>
  <path d="M48 300 L 58 300 L 58 358 Q 70 350 82 340 Q 84 362 60 372 L 48 372 Z" fill="${c}"/></g>`;

// Wordmark LITORAL + ondas + EVERYWHERE — caixa 600x200
const wordmark = (c, withSub = true) => `<g fill="${c}">
  <text x="300" y="86" text-anchor="middle" font-family="${FONT}" font-weight="700" font-size="92" letter-spacing="22">LITORAL</text>
  <g transform="translate(225 104) scale(0.75)">${squiggle(c, 4.5)}</g>
  ${withSub ? `<text x="300" y="182" text-anchor="middle" font-family="${FONT}" font-weight="700" font-size="26" letter-spacing="12">EVERYWHERE</text>` : ''}
</g>`;

// Coordenadas (08) — caixa 400x260
const coords = (c) => `<g fill="${c}" font-family="${FONT}" text-anchor="middle">
  <text x="200" y="70" font-size="64" font-weight="700" letter-spacing="8">23°33'S</text>
  <line x1="20" y1="110" x2="150" y2="110" stroke="${c}" stroke-width="4"/>
  <line x1="250" y1="110" x2="380" y2="110" stroke="${c}" stroke-width="4"/>
  <g transform="translate(160 96) scale(0.4)">${squiggle(c, 8, 2)}</g>
  <text x="200" y="180" font-size="64" font-weight="700" letter-spacing="8">46°38'W</text>
  <text x="200" y="226" font-size="22" font-weight="700" letter-spacing="10">LITORAL</text>
  <text x="200" y="254" font-size="22" font-weight="700" letter-spacing="10">EVERYWHERE</text></g>`;

// Badge circular (07) — caixa 400x400
const badge = (c, bg = 'none') => `<g>
  <defs>
    <path id="bTop" d="M 70 200 A 130 130 0 0 1 330 200"/>
    <path id="bBot" d="M 52 200 A 148 148 0 0 0 348 200"/>
  </defs>
  <circle cx="200" cy="200" r="188" fill="${bg}" stroke="${c}" stroke-width="7"/>
  <circle cx="200" cy="200" r="118" fill="none" stroke="${c}" stroke-width="3"/>
  <text font-family="${FONT}" font-weight="700" font-size="50" letter-spacing="14" fill="${c}"><textPath href="#bTop" startOffset="50%" text-anchor="middle">LITORAL</textPath></text>
  <text font-family="${FONT}" font-weight="700" font-size="30" letter-spacing="9" fill="${c}"><textPath href="#bBot" startOffset="50%" text-anchor="middle">EVERYWHERE</textPath></text>
  <text x="58" y="210" font-family="${FONT}" font-weight="700" font-size="17" fill="${c}">EST.</text>
  <text x="300" y="210" font-family="${FONT}" font-weight="700" font-size="17" fill="${c}">2026</text>
  <g transform="translate(118 112) scale(0.62)">${palm(c)}</g>
  <g transform="translate(196 196) scale(0.48)">${wave(c, 10)}</g>
  <line x1="110" y1="258" x2="290" y2="258" stroke="${c}" stroke-width="4" stroke-linecap="round"/>
</g>`;

const script = (c, size = 90) => `<text x="0" y="0" font-family="${SCRIPT}" font-size="${size}" fill="${c}">Litoral</text>`;

// ---------- Camiseta ----------
const shade = (hex, amt) => {
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) + amt, g = ((n >> 8) & 255) + amt, b = (n & 255) + amt;
  [r, g, b] = [r, g, b].map((v) => Math.max(0, Math.min(255, v)));
  return '#' + ((r << 16) | (g << 8) | b).toString(16).padStart(6, '0');
};

const SHAPES = {
  tee: {
    body: 'M392 212 L 240 258 L 96 412 L 196 492 L 250 440 L 248 1066 Q 500 1084 752 1066 L 750 440 L 804 492 L 904 412 L 760 258 L 608 212',
    sleeveL: 'M250 440 L 196 492 L 96 412 L 240 258', sleeveR: 'M750 440 L 804 492 L 904 412 L 760 258',
    cuffL: 'M108 422 L 204 500', cuffR: 'M892 422 L 796 500', hem: 'M256 1046 Q 500 1062 744 1046',
    front: 'M392 212 C 420 290, 580 290, 608 212', back: 'M392 212 C 430 240, 570 240, 608 212',
  },
  over: {
    body: 'M380 208 L 200 250 L 60 470 L 196 540 L 232 470 L 228 1090 Q 500 1104 772 1090 L 768 470 L 804 540 L 940 470 L 800 250 L 620 208',
    sleeveL: 'M232 470 L 196 540 L 60 470 L 200 250', sleeveR: 'M768 470 L 804 540 L 940 470 L 800 250',
    cuffL: 'M74 484 L 202 548', cuffR: 'M926 484 L 798 548', hem: 'M236 1070 Q 500 1084 764 1070',
    front: 'M380 208 C 410 290, 590 290, 620 208', back: 'M380 208 C 420 238, 580 238, 620 208',
  },
  tank: {
    body: 'M372 200 L 318 214 C 324 330, 300 400, 262 452 L 262 1066 Q 500 1084 738 1066 L 738 452 C 700 400, 676 330, 682 214 L 628 200',
    sleeveL: '', sleeveR: '', cuffL: '', cuffR: '', hem: 'M270 1046 Q 500 1062 730 1046',
    front: 'M372 200 C 380 360, 620 360, 628 200', back: 'M372 200 C 390 270, 610 270, 628 200',
  },
};

function tee({ color, shape = 'tee', view = 'front', print = '', bg }) {
  if (!bg) bg = parseInt(color.slice(1), 16) > 0xD0D0D0 ? '#E3DCCF' : C.off;
  const s = SHAPES[shape];
  const dark = shade(color, -28), darker = shade(color, -50), light = shade(color, 22);
  const neck = view === 'front' ? s.front : s.back;
  const isDark = parseInt(color.slice(1), 16) < 0x707070;
  const stitch = isDark ? shade(color, 40) : shade(color, -60);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1250" width="1000" height="1250">
<defs>
  <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${shade(bg, 6)}"/><stop offset="1" stop-color="${shade(bg, -14)}"/></linearGradient>
  <linearGradient id="body" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="${darker}" stop-opacity=".55"/><stop offset=".18" stop-color="${color}" stop-opacity="0"/>
    <stop offset=".5" stop-color="${light}" stop-opacity=".25"/><stop offset=".82" stop-color="${color}" stop-opacity="0"/>
    <stop offset="1" stop-color="${darker}" stop-opacity=".55"/></linearGradient>
  <radialGradient id="shadow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".22"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
</defs>
<rect width="1000" height="1250" fill="url(#bg)"/>
<ellipse cx="500" cy="1110" rx="360" ry="34" fill="url(#shadow)"/>
<g>
  <path d="${s.body} Z" fill="${color}"/>
  <path d="${s.body} Z" fill="url(#body)"/>
  ${view === 'front' ? `<path d="${s.back} L 608 212 C 580 290, 420 290, 392 212 Z" fill="${darker}"/>` : ''}
  <path d="${neck}" fill="none" stroke="${dark}" stroke-width="26" stroke-linecap="round"/>
  <path d="${neck}" fill="none" stroke="${shade(color, -8)}" stroke-width="18" stroke-linecap="round"/>
  <path d="${neck}" fill="none" stroke="${stitch}" stroke-width="1.6" stroke-dasharray="6 5" transform="translate(0 12)" opacity=".7"/>
  ${s.sleeveL ? `<path d="M${s.sleeveL.split('L')[0].slice(1)} L ${s.sleeveL.split('L ').slice(-1)}" fill="none" stroke="${dark}" stroke-width="2.4" opacity=".7"/>
  <path d="M${s.sleeveR.split('L')[0].slice(1)} L ${s.sleeveR.split('L ').slice(-1)}" fill="none" stroke="${dark}" stroke-width="2.4" opacity=".7"/>
  <path d="${s.cuffL}" stroke="${stitch}" stroke-width="1.6" stroke-dasharray="6 5" opacity=".7"/>
  <path d="${s.cuffR}" stroke="${stitch}" stroke-width="1.6" stroke-dasharray="6 5" opacity=".7"/>` : ''}
  <path d="${s.hem}" fill="none" stroke="${stitch}" stroke-width="1.6" stroke-dasharray="6 5" opacity=".7"/>
  <g fill="none" stroke="${darker}" stroke-linecap="round" opacity=".16">
    <path d="M300 620 C 330 700, 320 820, 300 960" stroke-width="10"/>
    <path d="M700 580 C 680 680, 690 800, 712 920" stroke-width="12"/>
    <path d="M430 1000 C 470 1030, 540 1030, 580 1000" stroke-width="8"/>
  </g>
  ${view === 'back' ? `<rect x="482" y="236" width="36" height="22" rx="2" fill="${C.ink}" opacity=".85"/><text x="500" y="251" font-size="8" text-anchor="middle" font-family="${FONT}" font-weight="700" fill="${C.off}" letter-spacing="1">LTRL</text>` : ''}
  <g opacity=".93">${print}</g>
</g>
</svg>`;
}

// ---------- Grafismos extras ----------
const txt = (c, s, size = 34, ls = 14, weight = 700, fam = FONT) =>
  `<text x="0" y="0" text-anchor="middle" font-family="${fam}" font-weight="${weight}" font-size="${size}" letter-spacing="${ls}" fill="${c}">${s}</text>`;
// Frase em duas linhas — caixa centrada em x=0
const phrase = (c, l1, l2, size = 64) => `<g>${txt(c, l1, size, 10)}<g transform="translate(0 ${size * 1.05})">${txt(c, l2, size, 10)}</g>
  <g transform="translate(-75 ${size * 1.45}) scale(0.75)">${squiggle(c, 4.5)}</g></g>`;
// Rosa dos ventos (01) — caixa 240x240
const compass = (c) => {
  let star = '';
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4, long = i % 2 === 0 ? 112 : 70, w = i % 2 === 0 ? 16 : 11;
    const tx = 120 + Math.sin(a) * long, ty = 120 - Math.cos(a) * long;
    const lx = 120 + Math.sin(a - Math.PI / 2) * w, ly = 120 - Math.cos(a - Math.PI / 2) * w;
    const rx = 120 + Math.sin(a + Math.PI / 2) * w, ry = 120 - Math.cos(a + Math.PI / 2) * w;
    star += `<path d="M${lx} ${ly} L ${tx} ${ty} L ${rx} ${ry} Z" fill="${i % 2 ? 'none' : c}" stroke="${c}" stroke-width="3" stroke-linejoin="round"/>`;
  }
  return `<g><circle cx="120" cy="120" r="78" fill="none" stroke="${c}" stroke-width="4"/><circle cx="120" cy="120" r="66" fill="none" stroke="${c}" stroke-width="2"/>
    ${star}<circle cx="120" cy="120" r="22" fill="${C.off}" stroke="${c}" stroke-width="4"/>
    <text x="120" y="129" text-anchor="middle" font-family="${FONT}" font-weight="700" font-size="24" fill="${c}">L</text></g>`;
};
// Listras horizontais — caixa 440x160
const stripes = (c, n = 5) => Array.from({ length: n }, (_, i) => `<rect x="0" y="${i * 32}" width="440" height="14" fill="${c}"/>`).join('');
// Est. 2026 — caixa centrada em x=0
const est = (c) => `<g>${txt(c, 'EST.', 34, 12)}<g transform="translate(0 120)">${txt(c, '2026', 140, 8)}</g>
  <g transform="translate(-160 150) scale(1.6)">${squiggle(c, 3, 2)}</g><g transform="translate(0 250)">${txt(c, 'LITORAL EVERYWHERE', 26, 12)}</g></g>`;

// ---------- Fundo de estúdio comum ----------
function studio(inner, bg = C.off) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1250" width="1000" height="1250">
<defs>
  <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${shade(bg, 6)}"/><stop offset="1" stop-color="${shade(bg, -14)}"/></linearGradient>
  <radialGradient id="shadow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".22"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
  <linearGradient id="side" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".18"/><stop offset=".2" stop-color="#000" stop-opacity="0"/><stop offset=".8" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".18"/></linearGradient>
</defs>
<rect width="1000" height="1250" fill="url(#bg)"/>${inner}</svg>`;
}
const bgFor = (color) => (parseInt(color.slice(1), 16) > 0xD0D0D0 ? '#E3DCCF' : C.off);

// Bermuda / boardshort
function shorts({ color, view, print = '', ink }) {
  const dark = shade(color, -30), darker = shade(color, -55);
  const isDark = parseInt(color.slice(1), 16) < 0x707070;
  const stitch = isDark ? shade(color, 45) : shade(color, -70);
  const body = 'M262 300 L 738 300 L 762 370 L 808 900 Q 680 920 548 906 L 500 650 L 452 906 Q 320 920 192 900 L 238 370 Z';
  return studio(`<ellipse cx="500" cy="960" rx="330" ry="30" fill="url(#shadow)"/>
  <path d="${body}" fill="${color}"/><path d="${body}" fill="url(#side)"/>
  <rect x="258" y="296" width="484" height="68" rx="6" fill="${dark}"/>
  <path d="M262 364 L 738 364" stroke="${stitch}" stroke-width="1.6" stroke-dasharray="6 5" opacity=".7"/>
  <path d="M500 380 L 500 650" stroke="${darker}" stroke-width="2.5" opacity=".6"/>
  <path d="M770 380 L 806 880 M230 380 L 194 880" stroke="${ink}" stroke-width="10" opacity=".85"/>
  <path d="M198 876 Q 320 896 452 884 M548 884 Q 680 896 802 876" fill="none" stroke="${stitch}" stroke-width="1.6" stroke-dasharray="6 5" opacity=".7"/>
  ${view === 'front'
    ? `<path d="M486 336 Q 470 400 452 446 M514 336 Q 530 400 548 446" stroke="${C.off}" stroke-width="7" stroke-linecap="round" fill="none"/>
       <circle cx="452" cy="452" r="8" fill="${C.drift}"/><circle cx="548" cy="452" r="8" fill="${C.drift}"/>
       <rect x="488" y="326" width="24" height="18" rx="9" fill="${darker}"/>`
    : `<rect x="560" y="420" width="140" height="150" rx="6" fill="${shade(color, -12)}" stroke="${stitch}" stroke-width="1.6" stroke-dasharray="6 5"/>
       <rect x="610" y="440" width="40" height="22" rx="2" fill="${C.ink}" opacity=".85"/>`}
  <g opacity=".93">${print}</g>`, bgFor(color));
}

// Boné
function cap({ color, view, print = '', ink }) {
  const dark = shade(color, -30), darker = shade(color, -60);
  const crown = 'M250 700 C 240 420, 380 330, 500 330 C 620 330, 760 420, 750 700 Z';
  return studio(`<ellipse cx="500" cy="900" rx="330" ry="34" fill="url(#shadow)"/>
  <path d="${crown}" fill="${color}"/><path d="${crown}" fill="url(#side)"/>
  <path d="M500 330 L 500 700 M500 330 C 420 380, 370 520, 370 700 M500 330 C 580 380, 630 520, 630 700" fill="none" stroke="${dark}" stroke-width="2.5" opacity=".7"/>
  <circle cx="500" cy="334" r="16" fill="${dark}"/>
  ${view === 'front'
    ? `<path d="M210 700 Q 500 640 790 700 Q 830 800 500 830 Q 170 800 210 700 Z" fill="${shade(color, -12)}"/>
       <path d="M228 712 Q 500 672 772 712" fill="none" stroke="${darker}" stroke-width="3" opacity=".5"/>
       <path d="M250 740 Q 500 700 750 740" fill="none" stroke="${dark}" stroke-width="1.6" stroke-dasharray="6 5" opacity=".7"/>`
    : `<path d="M410 700 Q 410 600 500 600 Q 590 600 590 700 Z" fill="${shade(bgFor(color), -10)}"/>
       <rect x="400" y="660" width="200" height="24" rx="6" fill="${darker}"/><rect x="560" y="654" width="34" height="36" rx="4" fill="${C.drift}"/>`}
  <g opacity=".95">${print}</g>`, bgFor(color));
}

// Ecobag
function tote({ color, view, print = '' }) {
  const body = 'M270 430 L 730 430 L 760 1040 L 240 1040 Z';
  const handle = shade(color, -40);
  return studio(`<ellipse cx="500" cy="1070" rx="320" ry="28" fill="url(#shadow)"/>
  <path d="M350 440 C 340 220, 450 200, 460 440" fill="none" stroke="${handle}" stroke-width="26" stroke-linecap="round"/>
  <path d="M540 440 C 550 200, 660 220, 650 440" fill="none" stroke="${handle}" stroke-width="26" stroke-linecap="round"/>
  <path d="${body}" fill="${color}"/><path d="${body}" fill="url(#side)"/>
  <path d="M276 470 L 724 470" stroke="${shade(color, -45)}" stroke-width="1.6" stroke-dasharray="6 5" opacity=".7"/>
  ${view === 'back' ? `<rect x="460" y="980" width="80" height="26" rx="2" fill="${C.ink}" opacity=".85"/>` : ''}
  <g opacity=".93">${print}</g>`, bgFor(color));
}

// Chaveiro (metal, couro, madeira)
function keychain({ kind, view, print = '' }) {
  const ring = `<circle cx="500" cy="300" r="78" fill="none" stroke="#9FA3A7" stroke-width="14"/><circle cx="500" cy="300" r="78" fill="none" stroke="#E4E6E8" stroke-width="4" stroke-dasharray="40 30"/>`;
  let body = '';
  if (kind === 'metal') body = `<rect x="486" y="372" width="28" height="60" rx="8" fill="none" stroke="#9FA3A7" stroke-width="10"/>
    <circle cx="500" cy="640" r="200" fill="#B9BDC1"/><circle cx="500" cy="640" r="184" fill="${C.ink}"/>`;
  if (kind === 'couro') body = `<path d="M440 370 L 560 370 L 590 880 Q 500 940 410 880 Z" fill="#2A211B"/>
    <path d="M452 390 L 548 390 L 574 870 Q 500 920 426 870 Z" fill="none" stroke="#6E5644" stroke-width="2" stroke-dasharray="7 6"/>
    <circle cx="500" cy="450" r="22" fill="#B9BDC1"/>`;
  if (kind === 'madeira') {
    body = `<rect x="486" y="372" width="28" height="56" rx="8" fill="none" stroke="#9FA3A7" stroke-width="10"/>
      <rect x="300" y="420" width="400" height="520" rx="40" fill="#C99A62"/>`;
    for (let i = 0; i < 9; i++) body += `<path d="M310 ${460 + i * 55} Q 500 ${430 + i * 55 + (i % 2) * 30} 690 ${470 + i * 55}" fill="none" stroke="#A9773F" stroke-width="3" opacity=".6"/>`;
    body += `<circle cx="500" cy="460" r="14" fill="#8A5B2B"/>`;
  }
  return studio(`<ellipse cx="500" cy="1000" rx="260" ry="26" fill="url(#shadow)"/>${ring}${body}<g>${print}</g>`, '#E3DCCF');
}

// Kit de adesivos
function stickers({ set, view }) {
  const s = (x, y, r, inner) => `<g transform="translate(${x} ${y}) rotate(${r})"><g filter="url(#ds)">${inner}</g></g>`;
  const rect = (w, h, fill, g) => `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="18" fill="#fff"/><rect x="${-w / 2 + 10}" y="${-h / 2 + 10}" width="${w - 20}" height="${h - 20}" rx="12" fill="${fill}"/>${g}`;
  const circ = (r, fill, g) => `<circle r="${r}" fill="#fff"/><circle r="${r - 10}" fill="${fill}"/>${g}`;
  const a = set === 'classicos'
    ? [
        s(330, 360, -8, rect(380, 220, C.ink, P(wordmark(C.off), -150, -70, 0.5))),
        s(690, 400, 6, circ(140, C.sand, P(wave(C.ink, 10), -80, -45, 0.8))),
        s(330, 760, 5, circ(170, C.ink, P(badge(C.off), -150, -150, 0.75))),
        s(700, 780, -6, `<path d="M0 -170 L 170 130 L -170 130 Z" fill="#fff"/><path d="M0 -148 L 152 118 L -152 118 Z" fill="${C.green}"/>${P(mountains(C.off, 6), -90, -40, 0.75)}`),
        s(500, 1060, 0, rect(420, 140, C.sea, P(txt(C.off, 'SAL NA PELE', 40, 10), 0, 14, 1))),
      ]
    : [
        s(500, 330, -4, rect(560, 200, C.ink, P(txt(C.off, "23°33'S 46°38'W", 48, 6), 0, 0, 1) + P(txt(C.off, 'EVERYWHERE', 22, 10), 0, 50, 1))),
        s(320, 690, 8, circ(150, C.off, P(compass(C.sea), -100, -100, 0.84))),
        s(690, 700, -7, circ(150, C.sky, P(monoL(C.sea), -80, -64, 0.8))),
        s(500, 1030, 3, rect(460, 200, C.sand, P(palm(C.green), -170, -90, 0.7) + P(txt(C.green, 'LITORAL', 40, 10), 60, 14, 1))),
      ];
  const order = view === 'back' ? a.slice().reverse() : a;
  return studio(`<defs><filter id="ds" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="6" stdDeviation="8" flood-opacity=".18"/></filter></defs>
    ${view === 'back' ? `<rect x="120" y="150" width="760" height="980" rx="8" fill="#C9A878"/><path d="M120 150 L 500 480 L 880 150" fill="none" stroke="#A9875A" stroke-width="4"/>` : ''}
    ${order.join('')}`, '#E3DCCF');
}

// ---------- Catálogo ----------
const P = (g, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${g}</g>`;
const COL = {
  'Off-white': C.off, 'Areia': C.sand, 'Driftwood': C.drift, 'Azul Mar': C.sea, 'Azul Céu': C.sky,
  'Verde Restinga': C.green, 'Preta': '#1B1B1B', 'Preto': '#1B1B1B', 'Cru': '#EDE3CF',
};
const TEE = ['P', 'M', 'G', 'GG', 'XGG'];
const SHORT = ['P', 'M', 'G', 'GG'];
const UNI = ['Único'];
// [nome da cor, cor da estampa]
export const CATALOG = [
  // ---- Camisetas ----
  { handle: 'camiseta-onda', title: 'Camiseta Onda', type: 'Camisetas', line: 'Essenciais', price: 129.9, badge: 'Mais vendida', kind: 'tee', shape: 'tee',
    colors: [['Off-white', C.sea], ['Azul Mar', C.off], ['Preta', C.sand]],
    front: (k) => P(wave(k, 9), 568, 370, 0.62), back: (k) => P(wave(k, 7), 300, 360, 2.0) + P(wordmark(k), 260, 610, 0.8),
    desc: 'A onda que virou símbolo da Litoral, pequena no peito e grande nas costas.' },
  { handle: 'camiseta-badge', title: 'Camiseta Badge', type: 'Camisetas', line: 'Essenciais', price: 139.9, badge: 'Kit 3 · R$ 99,90', kind: 'tee', shape: 'tee',
    colors: [['Areia', C.ink], ['Off-white', C.sea]],
    front: (k) => P(monoL(k), 570, 360, 0.42), back: (k) => P(badge(k), 290, 340, 1.05),
    desc: 'Monograma L no peito e o badge circular "Est. 2026" ocupando as costas.' },
  { handle: 'camiseta-restinga', title: 'Camiseta Restinga', type: 'Camisetas', line: 'Restinga', price: 129.9, badge: 'Novo', kind: 'tee', shape: 'tee',
    colors: [['Verde Restinga', C.off], ['Areia', C.green]],
    front: (k) => P(palm(k), 380, 380, 1.15) + P(txt(k, 'LITORAL'), 500, 700, 1), back: (k) => P(wordmark(k, false), 410, 300, 0.3),
    desc: 'Palmeira grande na frente, inspirada na vegetação de restinga do litoral brasileiro.' },
  { handle: 'camiseta-coordenadas', title: 'Camiseta Coordenadas', type: 'Camisetas', line: 'Coordenadas', price: 129.9, compare: 149.9, badge: 'Últimas peças', kind: 'tee', shape: 'tee',
    colors: [['Azul Mar', C.off], ['Off-white', C.ink]],
    front: (k) => P(coords(k), 330, 380, 0.85), back: (k) => P(monoL(k), 455, 300, 0.45),
    desc: "23°33'S 46°38'W: o ponto no mapa de onde a Litoral saiu." },
  { handle: 'camiseta-wordmark', title: 'Camiseta Wordmark', type: 'Camisetas', line: 'Essenciais', price: 119.9, kind: 'tee', shape: 'tee',
    colors: [['Preta', C.off], ['Off-white', C.ink], ['Azul Céu', C.sea]],
    front: (k) => P(wordmark(k), 290, 400, 0.7), back: (k) => P(board(k, 6), 440, 330, 1.2) + P(txt(k, 'EVERYWHERE', 40, 18), 500, 860, 1),
    desc: 'O logo completo na frente e a prancha com o L nas costas.' },
  { handle: 'camiseta-monograma', title: 'Camiseta Monograma', type: 'Camisetas', line: 'Coordenadas', price: 119.9, kind: 'tee', shape: 'tee',
    colors: [['Azul Céu', C.sea], ['Verde Restinga', C.sand]],
    front: (k) => P(monoL(k), 572, 360, 0.4), back: (k) => P(mountains(k, 5), 260, 380, 2.0) + P(txt(k, 'LITORAL', 34, 16), 500, 720, 1),
    desc: 'Monograma L discreto no peito e montanha + mar nas costas.' },
  { handle: 'camiseta-sal-na-pele', title: 'Camiseta Sal na Pele', type: 'Camisetas', line: 'Frases', price: 129.9, badge: 'Novo', kind: 'tee', shape: 'tee',
    colors: [['Off-white', C.sea], ['Areia', C.ink]],
    front: (k) => P(wave(k, 9), 568, 370, 0.5), back: (k) => P(phrase(k, 'SAL NA', 'PELE.', 86), 500, 470, 1),
    desc: 'Pra quem volta da praia e não quer tomar banho tão cedo.' },
  { handle: 'camiseta-pe-na-areia', title: 'Camiseta Pé na Areia', type: 'Camisetas', line: 'Frases', price: 129.9, kind: 'tee', shape: 'tee',
    colors: [['Areia', C.green], ['Azul Mar', C.sand]],
    front: (k) => P(phrase(k, 'PÉ NA', 'AREIA.', 74), 500, 470, 1), back: (k) => P(monoL(k), 455, 300, 0.45),
    desc: 'Frase grande na frente. Leve, macia e pronta pra areia.' },
  { handle: 'camiseta-montanha-mar', title: 'Camiseta Montanha + Mar', type: 'Camisetas', line: 'Restinga', price: 129.9, kind: 'tee', shape: 'tee',
    colors: [['Verde Restinga', C.sand], ['Off-white', C.green]],
    front: (k) => P(mountains(k, 6), 330, 400, 1.4) + P(txt(k, 'LITORAL', 30, 14), 500, 650, 1), back: (k) => P(wave(k, 9), 450, 290, 0.5),
    desc: 'Onde a serra encontra o mar. Linha Restinga.' },
  { handle: 'camiseta-rosa-dos-ventos', title: 'Camiseta Rosa dos Ventos', type: 'Camisetas', line: 'Coordenadas', price: 139.9, badge: 'Novo', kind: 'tee', shape: 'tee',
    colors: [['Off-white', C.sea], ['Azul Mar', C.sand]],
    front: (k) => P(compass(k), 560, 350, 0.55), back: (k) => P(compass(k), 290, 330, 1.75) + P(txt(k, 'ANY DIRECTION · EVERYWHERE', 17, 4), 500, 800, 1),
    desc: 'Toda direção leva pro litoral. Rosa dos ventos com o L no centro.' },
  { handle: 'camiseta-prancha', title: 'Camiseta Prancha', type: 'Camisetas', line: 'Surf', price: 129.9, kind: 'tee', shape: 'tee',
    colors: [['Off-white', C.ink], ['Azul Céu', C.ink]],
    front: (k) => P(board(k, 7), 580, 340, 0.38), back: (k) => P(board(k, 6), 430, 320, 1.3) + P(txt(k, 'LITORAL', 40, 18), 500, 900, 1),
    desc: 'A prancha do logo original, agora em tamanho real nas costas.' },
  { handle: 'camiseta-listra-mare', title: 'Camiseta Listra Maré', type: 'Camisetas', line: 'Essenciais', price: 139.9, kind: 'tee', shape: 'tee',
    colors: [['Areia', C.sea], ['Off-white', C.green]],
    front: (k) => P(stripes(k), 280, 480, 1) + P(txt(k, 'LITORAL', 30, 14), 500, 700, 1), back: (k) => P(monoL(k), 455, 300, 0.45),
    desc: 'Faixa listrada no peito, inspirada nas barracas de praia.' },
  // ---- Oversized ----
  { handle: 'oversized-sunset', title: 'Oversized Sunset', type: 'Oversized', line: 'Coordenadas', price: 159.9, badge: 'Mais vendida', kind: 'tee', shape: 'over',
    colors: [['Driftwood', C.ink], ['Preta', C.sand]],
    front: (k) => P(script(k, 70), 560, 410, 1), back: (k) => P(sun(k, 5), 260, 330, 2.0) + P(wordmark(k), 230, 650, 0.9),
    desc: 'Modelagem ampla, ombro caído. Sol nascendo e logo completo nas costas.' },
  { handle: 'oversized-est-2026', title: 'Oversized Est. 2026', type: 'Oversized', line: 'Essenciais', price: 159.9, badge: 'Novo', kind: 'tee', shape: 'over',
    colors: [['Off-white', C.sea], ['Azul Mar', C.off]],
    front: (k) => P(monoL(k), 580, 370, 0.4), back: (k) => P(est(k), 500, 420, 1.2),
    desc: 'O ano em que tudo começou, estampado grande nas costas.' },
  { handle: 'oversized-palmeira', title: 'Oversized Palmeira', type: 'Oversized', line: 'Restinga', price: 159.9, kind: 'tee', shape: 'over',
    colors: [['Verde Restinga', C.off]],
    front: (k) => P(palm(k), 590, 360, 0.45), back: (k) => P(palm(k), 330, 330, 1.75) + P(txt(k, 'LITORAL EVERYWHERE', 28, 12), 500, 820, 1),
    desc: 'Palmeira gigante nas costas e modelagem oversized pra brisa passar.' },
  // ---- Regatas ----
  { handle: 'regata-sol-nascente', title: 'Regata Sol Nascente', type: 'Regatas', line: 'Restinga', price: 99.9, badge: 'Novo', kind: 'tee', shape: 'tank',
    colors: [['Off-white', C.green], ['Azul Céu', C.sea]],
    front: (k) => P(sun(k, 6), 320, 420, 1.5) + P(txt(k, 'LITORAL', 30, 14), 500, 680, 1), back: (k) => P(wave(k, 9), 450, 290, 0.5),
    desc: 'Regata de algodão leve com o sol nascendo sobre o mar.' },
  { handle: 'regata-onda', title: 'Regata Onda', type: 'Regatas', line: 'Surf', price: 99.9, kind: 'tee', shape: 'tank',
    colors: [['Preta', C.off], ['Areia', C.sea]],
    front: (k) => P(wave(k, 8), 380, 440, 1.2) + P(txt(k, 'EVERYWHERE', 26, 12), 500, 640, 1), back: (k) => P(monoL(k), 455, 290, 0.4),
    desc: 'Cava ampla e onda grande no peito. Pro pós-surf.' },
  // ---- Bermudas ----
  { handle: 'bermuda-onda', title: 'Bermuda Tactel Onda', type: 'Bermudas', line: 'Surf', price: 149.9, badge: 'Novo', kind: 'shorts', sizes: SHORT,
    colors: [['Azul Mar', C.sky], ['Verde Restinga', C.sand]],
    front: (k) => P(wave(k, 10), 590, 760, 0.6), back: (k) => P(monoL(k), 240, 720, 0.4),
    desc: 'Tactel de secagem rápida, cordão ajustável e bolso traseiro com velcro.' },
  { handle: 'bermuda-boardshort-palmeira', title: 'Boardshort Palmeira', type: 'Bermudas', line: 'Restinga', price: 169.9, kind: 'shorts', sizes: SHORT,
    colors: [['Areia', C.green], ['Preta', C.sand]],
    front: (k) => P(palm(k), 590, 640, 0.75), back: (k) => P(txt(k, 'LITORAL', 26, 10), 330, 780, 1),
    desc: 'Boardshort com elastano, comprimento acima do joelho e palmeira na perna.' },
  { handle: 'bermuda-coordenadas', title: 'Bermuda Coordenadas', type: 'Bermudas', line: 'Coordenadas', price: 149.9, kind: 'shorts', sizes: SHORT,
    colors: [['Azul Céu', C.sea]],
    front: (k) => P(coords(k), 560, 660, 0.48), back: (k) => P(monoL(k), 240, 720, 0.4),
    desc: 'Leve, com as coordenadas da Litoral na perna esquerda.' },
  { handle: 'bermuda-moletom', title: 'Bermuda Moletom Litoral', type: 'Bermudas', line: 'Essenciais', price: 159.9, kind: 'shorts', sizes: SHORT,
    colors: [['Driftwood', C.ink], ['Off-white', C.sea]],
    front: (k) => P(wordmark(k, false), 560, 700, 0.3), back: (k) => P(wave(k, 10), 240, 720, 0.5),
    desc: 'Moletom peluciado leve, pro fim de tarde na orla.' },
  // ---- Bonés ----
  { handle: 'bone-monograma', title: 'Boné Monograma L', type: 'Bonés', line: 'Essenciais', price: 99.9, badge: 'Mais vendido', kind: 'cap', sizes: UNI,
    colors: [['Preto', C.off], ['Areia', C.ink]],
    front: (k) => P(monoL(k), 420, 470, 0.8), back: (k) => P(txt(k, 'EVERYWHERE', 22, 8), 500, 570, 1),
    desc: 'Aba curva, fecho de metal e o monograma L bordado.' },
  { handle: 'bone-onda', title: 'Boné Onda', type: 'Bonés', line: 'Surf', price: 99.9, kind: 'cap', sizes: UNI,
    colors: [['Off-white', C.sea], ['Azul Mar', C.off]],
    front: (k) => P(wave(k, 10), 410, 470, 0.9), back: (k) => P(txt(k, 'LITORAL', 22, 8), 500, 570, 1),
    desc: 'Boné de sarja com a onda bordada em alto-relevo.' },
  { handle: 'bone-palmeira', title: 'Boné Palmeira', type: 'Bonés', line: 'Restinga', price: 99.9, badge: 'Novo', kind: 'cap', sizes: UNI,
    colors: [['Verde Restinga', C.off]],
    front: (k) => P(palm(k), 440, 420, 0.62), back: (k) => P(txt(k, 'LITORAL', 22, 8), 500, 570, 1),
    desc: 'Verde restinga com palmeira bordada em off-white.' },
  // ---- Acessórios ----
  { handle: 'ecobag-onda', title: 'Ecobag Onda', type: 'Acessórios', line: 'Essenciais', price: 69.9, kind: 'tote', sizes: UNI,
    colors: [['Cru', C.ink], ['Preta', C.off]],
    front: (k) => P(wave(k, 8), 330, 640, 1.7), back: (k) => P(wordmark(k), 320, 760, 0.6),
    desc: 'Lona de algodão cru, alças longas pra levar no ombro. Cabe a toalha, o protetor e o resto.' },
  { handle: 'chaveiro-metal-onda', title: 'Chaveiro Metal Onda', type: 'Acessórios', line: 'Essenciais', price: 39.9, kind: 'key', keyKind: 'metal', sizes: UNI,
    colors: [['Preto', C.off]],
    front: (k) => P(wave(k, 10), 380, 580, 1.2), back: (k) => P(txt(k, 'LITORAL', 34, 12), 500, 640, 1) + P(txt(k, 'EVERYWHERE', 18, 8), 500, 680, 1),
    desc: 'Metal com esmalte preto e a onda em relevo.' },
  { handle: 'chaveiro-couro', title: 'Chaveiro Couro', type: 'Acessórios', line: 'Essenciais', price: 49.9, kind: 'key', keyKind: 'couro', sizes: UNI,
    colors: [['Preto', '#6E5644']],
    front: (k) => P(monoL(k), 450, 640, 0.5), back: (k) => P(txt(k, 'LITORAL', 22, 8), 500, 700, 1),
    desc: 'Couro legítimo com monograma gravado a quente.' },
  { handle: 'chaveiro-madeira', title: 'Chaveiro Madeira', type: 'Acessórios', line: 'Restinga', price: 34.9, kind: 'key', keyKind: 'madeira', sizes: UNI,
    colors: [['Driftwood', '#5A3A1A']],
    front: (k) => P(wave(k, 10), 380, 630, 1.2), back: (k) => P(coords(k), 360, 590, 0.7),
    desc: 'Madeira de reflorestamento gravada a laser.' },
  { handle: 'kit-adesivos-classicos', title: 'Kit Adesivos Clássicos', type: 'Acessórios', line: 'Essenciais', price: 24.9, kind: 'stickers', set: 'classicos', sizes: UNI,
    colors: [['Sortido', C.ink]], desc: '5 adesivos de vinil à prova d\'água: wordmark, onda, badge, montanha e "Sal na pele".' },
  { handle: 'kit-adesivos-coordenadas', title: 'Kit Adesivos Coordenadas', type: 'Acessórios', line: 'Coordenadas', price: 24.9, badge: 'Novo', kind: 'stickers', set: 'coordenadas', sizes: UNI,
    colors: [['Sortido', C.ink]], desc: '4 adesivos de vinil: coordenadas, rosa dos ventos, monograma e palmeira.' },
];
COL['Sortido'] = C.sand;

const slug = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
// estoque fictício determinístico
const hash = (s) => [...s].reduce((a, ch) => (a * 31 + ch.charCodeAt(0)) >>> 0, 7);
function stockFor(handle, sizes) {
  const out = {};
  sizes.forEach((sz, i) => { const h = hash(handle + sz) % 11; out[sz] = h === 0 && i > 0 ? 'out' : h < 3 ? 'low' : 'ok'; });
  return out;
}

function renderProduct(p, [colorName, ink], view) {
  const color = COL[colorName];
  const print = p.front ? p[view](ink) : '';
  switch (p.kind) {
    case 'tee': return tee({ color, shape: p.shape, view, print });
    case 'shorts': return shorts({ color, view, print, ink });
    case 'cap': return cap({ color, view, print, ink });
    case 'tote': return tote({ color, view, print });
    case 'key': return keychain({ kind: p.keyKind, view, print });
    case 'stickers': return stickers({ set: p.set, view });
  }
}

// ---------- Figura humana estilizada (de costas ou de frente) ----------
function person({ x, y, s = 1, tee: tcol, print = '', skin = '#C68A62', hair = '#2A1C14', shorts = C.sea, longHair = false, board: hasBoard = false }) {
  // Figura de costas, y = linha do chão. Altura ~ 520 * s
  const sk2 = shade(skin, -18);
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="0" rx="78" ry="11" fill="#000" opacity=".2"/>
    <path d="M-36 -4 Q -40 -10 -30 -14 L -14 -14 L -12 -4 Z" fill="${sk2}"/>
    <path d="M36 -4 Q 40 -10 30 -14 L 14 -14 L 12 -4 Z" fill="${sk2}"/>
    <path d="M-38 -200 L -32 -110 Q -30 -60 -28 -14 L -14 -14 Q -12 -60 -8 -110 L -4 -200 Z" fill="${skin}"/>
    <path d="M38 -200 L 32 -110 Q 30 -60 28 -14 L 14 -14 Q 12 -60 8 -110 L 4 -200 Z" fill="${skin}"/>
    <path d="M-50 -176 L -46 -272 L 46 -272 L 50 -176 Q 26 -170 4 -178 L 0 -210 L -4 -178 Q -26 -170 -50 -176 Z" fill="${shorts}"/>
    <path d="M-84 -352 Q -94 -290 -92 -226" stroke="${skin}" stroke-width="22" stroke-linecap="round" fill="none"/>
    ${hasBoard ? '' : `<path d="M84 -352 Q 94 -290 92 -226" stroke="${skin}" stroke-width="22" stroke-linecap="round" fill="none"/>`}
    <rect x="-13" y="-462" width="26" height="36" rx="8" fill="${sk2}"/>
    <path d="M-24 -440 L -66 -424 L -104 -364 L -74 -340 L -60 -360 L -58 -262 Q 0 -252 58 -262 L 60 -360 L 74 -340 L 104 -364 L 66 -424 L 24 -440 Q 0 -432 -24 -440 Z" fill="${tcol}"/>
    <path d="M-60 -360 L -64 -410 M60 -360 L 64 -410" stroke="#000" stroke-opacity=".08" stroke-width="3"/>
    <path d="M-58 -262 Q 0 -252 58 -262" stroke="#000" stroke-opacity=".12" stroke-width="3" fill="none"/>
    <g transform="translate(-44 ${longHair ? -372 : -412}) scale(0.22)">${print}</g>
    <ellipse cx="-29" cy="-484" rx="6" ry="9" fill="${skin}"/><ellipse cx="29" cy="-484" rx="6" ry="9" fill="${skin}"/>
    <ellipse cx="0" cy="-492" rx="29" ry="35" fill="${hair}"/>
    <path d="M-26 -476 Q 0 -460 26 -476 L 22 -458 Q 0 -450 -22 -458 Z" fill="${hair}"/>
    ${longHair ? `<path d="M-30 -496 Q -38 -420 -26 -384 Q 0 -376 26 -384 Q 38 -420 30 -496 Z" fill="${hair}"/>` : ''}
    ${hasBoard ? `<g transform="translate(96 -560) rotate(6)">
      <path d="M30 0 C 62 40, 66 200, 62 330 C 60 380, 50 430, 30 440 C 10 430, 0 380, -2 330 C -6 200, -2 40, 30 0 Z" fill="${C.off}" stroke="${shade(C.drift, -30)}" stroke-width="3"/>
      <line x1="30" y1="12" x2="30" y2="430" stroke="${C.drift}" stroke-width="2"/>
      <path d="M22 330 L 27 330 L 27 356 Q 33 352 40 346 Q 41 358 28 362 L 22 362 Z" fill="${C.ink}"/></g>
      <path d="M84 -352 Q 104 -310 100 -280" stroke="${skin}" stroke-width="22" stroke-linecap="round" fill="none"/>` : ''}
  </g>`;
}

// ---------- Banners ----------
const seaLayer = (y, w, h, col, amp = 10, period = 140, opacity = 1) => {
  let d = `M0 ${y}`;
  for (let x = 0; x <= w; x += period) d += ` q ${period / 4} ${-amp} ${period / 2} 0 t ${period / 2} 0`;
  return `<path d="${d} L ${w} ${y + h} L 0 ${y + h} Z" fill="${col}" opacity="${opacity}"/>`;
};
const grain = `<filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .07 0"/></filter>`;

function bannerSunset() {
  const W = 1920, H = 800;
  return `<defs>
    <linearGradient id="sky1" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#5F95AE"/><stop offset=".45" stop-color="#B9C9C4"/><stop offset=".75" stop-color="#F0C99A"/><stop offset="1" stop-color="#F4B783"/></linearGradient>
    <radialGradient id="sunG" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFF1D6"/><stop offset=".5" stop-color="#FFD9A0" stop-opacity=".9"/><stop offset="1" stop-color="#F4B783" stop-opacity="0"/></radialGradient>
    <linearGradient id="sea1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3D7287"/><stop offset="1" stop-color="${C.sea}"/></linearGradient>
    <linearGradient id="sand1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9D3B0"/><stop offset="1" stop-color="#CFB48C"/></linearGradient>
    ${grain}</defs>
  <rect width="${W}" height="${H}" fill="url(#sky1)"/>
  <circle cx="1240" cy="430" r="260" fill="url(#sunG)"/>
  <circle cx="1240" cy="440" r="70" fill="#FFF0D2"/>
  <g fill="#fff" opacity=".35"><ellipse cx="400" cy="160" rx="220" ry="18"/><ellipse cx="560" cy="200" rx="160" ry="12"/><ellipse cx="1500" cy="140" rx="260" ry="16"/></g>
  <rect x="0" y="470" width="${W}" height="330" fill="url(#sea1)"/>
  <g fill="#FFE2B5" opacity=".7">${Array.from({ length: 14 }, (_, i) => `<rect x="${1240 - 90 + ((i * 53) % 180) - (i * 7) % 40}" y="${478 + i * 10}" width="${40 + ((i * 37) % 120)}" height="3" rx="1.5"/>`).join('')}</g>
  ${seaLayer(560, W, 80, '#2E6276', 8, 180, .8)}
  ${seaLayer(610, W, 40, '#F7F3EC', 6, 160, .55)}
  <path d="M0 640 C 400 610, 900 650, 1920 620 L 1920 800 L 0 800 Z" fill="url(#sand1)"/>
  <path d="M0 640 C 400 610, 900 650, 1920 620" stroke="#fff" stroke-width="4" opacity=".6" fill="none"/>
  ${person({ x: 1390, y: 760, s: 0.95, tee: C.sand, print: badge(C.ink), shorts: C.sea, skin: '#B97B55' })}
  ${person({ x: 1560, y: 770, s: 0.92, tee: C.sea, print: wave(C.off, 10), shorts: C.drift, skin: '#D7A27A', hair: '#6A4528', longHair: true })}
  <rect width="${W}" height="${H}" filter="url(#grain)"/>`;
}

function bannerSurf() {
  const W = 1920, H = 800;
  return `<defs>
    <linearGradient id="sky2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6FAFCD"/><stop offset="1" stop-color="#CFE6EE"/></linearGradient>
    <linearGradient id="sea2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2B6D80"/><stop offset="1" stop-color="#4E9AA8"/></linearGradient>
    <linearGradient id="sand2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EFDFC3"/><stop offset="1" stop-color="#D8C19C"/></linearGradient>
    ${grain}</defs>
  <rect width="${W}" height="${H}" fill="url(#sky2)"/>
  <g fill="#fff" opacity=".7"><ellipse cx="300" cy="140" rx="140" ry="40"/><ellipse cx="400" cy="120" rx="110" ry="50"/><ellipse cx="1600" cy="180" rx="180" ry="38"/><ellipse cx="1700" cy="160" rx="120" ry="48"/></g>
  <path d="M0 400 L 1920 400 L 1920 620 L 0 620 Z" fill="url(#sea2)"/>
  <path d="M780 470 C 900 380, 1060 340, 1180 380 C 1250 404, 1260 460, 1210 470 C 1180 476, 1150 440, 1120 440 C 1080 440, 1050 460, 1020 480 Z" fill="#3F8798"/>
  <path d="M900 404 C 1000 362, 1120 350, 1190 388" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".7"/>
  ${seaLayer(470, W, 30, '#fff', 7, 120, .6)}
  ${seaLayer(520, W, 40, '#5FA9B6', 6, 200, .8)}
  ${seaLayer(560, W, 30, '#fff', 5, 150, .7)}
  <path d="M0 590 C 500 570, 1300 600, 1920 575 L 1920 800 L 0 800 Z" fill="url(#sand2)"/>
  <g fill="#C9B08A" opacity=".5">${Array.from({ length: 40 }, (_, i) => `<circle cx="${(i * 197) % 1920}" cy="${640 + (i * 53) % 150}" r="${1.5 + (i % 3)}"/>`).join('')}</g>
  ${person({ x: 1420, y: 760, s: 1.0, tee: C.off, print: board(C.ink), shorts: C.green, skin: '#A86F4B', board: true })}
  <rect width="${W}" height="${H}" filter="url(#grain)"/>`;
}

function bannerRestinga() {
  const W = 1920, H = 800;
  const palmT = (x, y, s, r) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${palm('#2F4A2C')}</g>`;
  return `<defs>
    <linearGradient id="sky3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8EC3DB"/><stop offset="1" stop-color="#E7EFE6"/></linearGradient>
    <linearGradient id="sand3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EADBC0"/><stop offset="1" stop-color="#D3BC95"/></linearGradient>
    ${grain}</defs>
  <rect width="${W}" height="${H}" fill="url(#sky3)"/>
  <path d="M0 420 C 200 330, 380 300, 560 360 C 700 300, 860 320, 980 420 Z" fill="#6E8C77" opacity=".55"/>
  <rect x="0" y="420" width="${W}" height="120" fill="#3E7D8E"/>
  ${seaLayer(470, W, 40, '#fff', 5, 160, .5)}
  <path d="M0 520 C 600 500, 1200 530, 1920 505 L 1920 800 L 0 800 Z" fill="url(#sand3)"/>
  <path d="M0 640 C 120 560, 260 580, 340 620 C 420 560, 560 580, 620 660 L 620 800 L 0 800 Z" fill="${C.green}"/>
  <path d="M1600 640 C 1700 570, 1820 580, 1920 600 L 1920 800 L 1560 800 Z" fill="${C.green}"/>
  ${palmT(1580, 160, 2.2, 6)}${palmT(1720, 250, 1.6, -8)}${palmT(60, 220, 1.7, -4)}
  ${person({ x: 1180, y: 740, s: 0.9, tee: C.green, print: palm(C.off), shorts: C.sand, skin: '#C08660' })}
  ${person({ x: 1010, y: 735, s: 0.86, tee: C.sky, print: monoL(C.sea), shorts: C.ink, skin: '#8C5A3C', hair: '#111' })}
  <rect width="${W}" height="${H}" filter="url(#grain)"/>`;
}

// ---------- Saída ----------
function save(rel, svg, width) {
  const svgPath = join(ROOT, rel + '.svg');
  mkdirSync(dirname(svgPath), { recursive: true });
  writeFileSync(svgPath, svg);
  const png = new Resvg(svg, { fitTo: { mode: 'width', value: width }, font: { loadSystemFonts: true, defaultFontFamily: 'TeX Gyre Adventor' } }).render().asPng();
  writeFileSync(join(ROOT, rel + '.png'), png);
}
const wrap = (vb, inner, bg) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">${bg ? `<rect width="100%" height="100%" fill="${bg}"/>` : ''}${inner}</svg>`;

// logos (fundo transparente)
const logos = {
  'wordmark': ['0 0 600 200', wordmark(C.ink)], 'wordmark-branco': ['0 0 600 200', wordmark(C.off)],
  'onda': ['0 0 200 110', wave(C.ink)], 'palmeira': ['0 0 200 240', palm(C.ink)], 'sol': ['0 0 240 140', sun(C.ink)],
  'monograma-l': ['0 0 200 160', monoL(C.ink)], 'montanha-mar': ['0 0 240 150', mountains(C.ink)],
  'prancha': ['0 0 120 420', board(C.ink)], 'badge': ['0 0 400 400', badge(C.ink)],
  'coordenadas': ['0 0 400 260', coords(C.ink)], 'assinatura': ['0 -80 300 110', script(C.ink)],
};
for (const [k, [vb, g]] of Object.entries(logos)) save(`logos/${k}`, wrap(vb, g), 800);

// produtos: imagens JPG por cor (1 = frente, 2 = costas/detalhe)
const sharp = (await import('sharp')).default;
rmSync(join(ROOT, 'produtos'), { recursive: true, force: true });
rmSync(join(ROOT, 'camisetas'), { recursive: true, force: true });
const catalogOut = [];
for (const p of CATALOG) {
  const sizes = p.sizes || TEE;
  const colors = [];
  for (const c of p.colors) {
    const cs = slug(c[0]);
    const imgs = [];
    for (const [n, view] of [[1, 'front'], [2, 'back']]) {
      const svg = renderProduct(p, c, view);
      const rel = `produtos/${p.handle}--${cs}-${n}`;
      mkdirSync(join(ROOT, 'produtos'), { recursive: true });
      writeFileSync(join(ROOT, rel + '.svg'), svg);
      const png = new Resvg(svg, { fitTo: { mode: 'width', value: 1000 }, font: { loadSystemFonts: true, defaultFontFamily: 'TeX Gyre Adventor' } }).render().asPng();
      await sharp(png).jpeg({ quality: 84, mozjpeg: true }).toFile(join(ROOT, rel + '.jpg'));
      imgs.push(`${p.handle}--${cs}-${n}.jpg`);
    }
    colors.push({ name: c[0], slug: cs, hex: COL[c[0]], images: imgs });
  }
  catalogOut.push({ handle: p.handle, title: p.title, type: p.type, line: p.line, price: p.price, compare: p.compare || null,
    badge: p.badge || null, desc: p.desc, sizes, stock: stockFor(p.handle, sizes), colors });
}

const banners = { 'banner-por-do-sol': bannerSunset(), 'banner-surf': bannerSurf(), 'banner-restinga': bannerRestinga() };
const mobileX = { 'banner-por-do-sol': 1170, 'banner-surf': 1120, 'banner-restinga': 800 };
for (const [k, inner] of Object.entries(banners)) {
  save(`banners/${k}`, wrap('0 0 1920 800', inner), 1920);
  save(`banners/${k}-mobile`, wrap(`${mobileX[k]} 0 600 800`, inner), 750);
}
writeFileSync(join(ROOT, 'produtos.json'), JSON.stringify(catalogOut, null, 2));
// site HTML: dados + imagens
const SITE = join(ROOT, '..', 'site-html');
writeFileSync(join(SITE, 'js', 'products.js'), '/* gerado por ferramentas/gerar-imagens.mjs */\nwindow.LITORAL_PRODUCTS = ' + JSON.stringify(catalogOut) + ';\n');
rmSync(join(SITE, 'img', 'p'), { recursive: true, force: true });
mkdirSync(join(SITE, 'img', 'p'), { recursive: true });
for (const p of catalogOut) for (const c of p.colors) for (const im of c.images) copyFileSync(join(ROOT, 'produtos', im), join(SITE, 'img', 'p', im));
// CSV de importação da Shopify (Cor + Tamanho)
const csvCols = ['Handle','Title','Body (HTML)','Vendor','Type','Tags','Published','Option1 Name','Option1 Value','Option2 Name','Option2 Value','Variant SKU','Variant Grams','Variant Inventory Tracker','Variant Inventory Qty','Variant Inventory Policy','Variant Fulfillment Service','Variant Price','Variant Compare At Price','Variant Requires Shipping','Variant Taxable','Image Src','Image Position','Image Alt Text','Status'];
const q = (v) => (v == null ? '' : /[",\n]/.test(String(v)) ? '"' + String(v).replace(/"/g, '""') + '"' : String(v));
const rows = [csvCols.join(',')];
for (const p of catalogOut) {
  let first = true;
  const tags = [`linha:${p.line}`, p.badge ? `selo:${p.badge}` : '', 'verao-26'].filter(Boolean).join(', ');
  for (const c of p.colors) for (const sz of p.sizes) {
    const qty = p.stock[sz] === 'out' ? 0 : p.stock[sz] === 'low' ? 3 : 25;
    rows.push([p.handle, first ? p.title : '', first ? `<p>${p.desc}</p>` : '', first ? 'Litoral' : '', first ? p.type : '', first ? tags : '', first ? 'TRUE' : '',
      'Cor', c.name, 'Tamanho', sz, `LTR-${p.handle.slice(0, 14).toUpperCase()}-${c.slug.slice(0, 4).toUpperCase()}-${sz}`, 200, 'shopify', qty, 'deny', 'manual',
      p.price.toFixed(2), p.compare ? p.compare.toFixed(2) : '', 'TRUE', 'TRUE', '', '', '', first ? 'active' : ''].map(q).join(','));
    first = false;
  }
}
writeFileSync(join(ROOT, '..', 'produtos-exemplo.csv'), rows.join('\n') + '\n');
console.log('ok');

// Versões JPG leves dos banners (para o site e o tema)
for (const k of Object.keys(banners)) for (const suf of ['', '-mobile']) {
  await sharp(join(ROOT, `banners/${k}${suf}.png`)).jpeg({ quality: 80, mozjpeg: true }).toFile(join(ROOT, `banners/${k}${suf}.jpg`));
}
console.log('jpg ok');
