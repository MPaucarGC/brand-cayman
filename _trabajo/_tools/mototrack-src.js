// Fuente de MotoTrack Cayman (registro de las entregas que genera B2B: por chofer, recojo en almacén o servicio técnico).
// Isotipo = M1 de ideas-mototrack.html: furgón relleno con una caja calada, ruedas macizas dentro de arcos recortados
// y líneas de velocidad en línea. Símbolo de Grupo al 82 %.
// Logotipo/imagotipo: los de Cotizador (9 letras, justificadas al ancho de CAYMAN) con "COTIZADOR" cambiado por "MOTOTRACK".
// Uso: node _trabajo/_tools/mototrack-src.js   (luego build.js y favicon.js)
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..', '..'), dir = path.join(ROOT, '_trabajo', 'Mototrack', '_original');
const COT = path.join(ROOT, '_trabajo', 'Cotizador', '_original');
fs.mkdirSync(dir, { recursive: true });
const grupo = fs.readFileSync(path.join(ROOT, '_trabajo', 'Grupo Cayman', '_original', 'isotipo-grupo-cayman-color.svg'), 'utf8');
const SYM = [...grupo.matchAll(/\sd="([^"]+)"/g)].map(m => m[1]);
if (SYM.length !== 2) throw new Error('símbolo de Grupo no encontrado');

// caja del dibujo en unidades de 48 (medida por píxeles); se usa para que el ícono llene su lugar en el imagotipo
const BOX = [1.55, 9.125, 45.45, 36.375];

const symT = 'translate(19.5,21) scale(0.82) translate(-24,-24)';
const BX = (x, y, w, h, r = 1.6) => `M${x + r},${y} H${x + w - r} a${r},${r} 0 0 1 ${r},${r} V${y + h - r} a${r},${r} 0 0 1 ${-r},${r} H${x + r} a${r},${r} 0 0 1 ${-r},${-r} V${y + r} a${r},${r} 0 0 1 ${r},${-r} Z`;
const WH = [[24.5, 41.5], [40.8, 41.5]];                                  // ruedas
const TRUCK = `${BX(17, 22, 21, 16.5, 1.8)} M39.5,27 H43 a2,2 0 0 1 1.7,1 L47,32 V37 a1.5,1.5 0 0 1 -1.5,1.5 H39.5 Z`;
// arcos de las ruedas (r 5.4: 1.4 de aire alrededor de la rueda), ventana de la cabina y caja calada en la carga
const CUT = '<path d="M41,29 H43 L45.3,32.5 H41 Z" fill="#000"/>' + WH.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5.4" fill="#000"/>`).join('') +
  '<path d="M24,26 H32 V34 H24 Z M24,29 H32 M28,26 V29" fill="none" stroke="#000" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>';
const HUBS = WH.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.5" fill="#000"/>`).join('');

const art = id => {
  const halo = `<rect x="-5" y="-5" width="58" height="58" fill="#fff"/><g transform="${symT}">` +
    SYM.map(d => `<path d="${d}" fill="#000" stroke="#000" stroke-width="2.6" stroke-linejoin="round"/>`).join('') + '</g>';
  const mask = (k, extra) => `<mask id="${id}${k}" maskUnits="userSpaceOnUse" x="-5" y="-5" width="58" height="58">${halo}${extra}</mask>`;
  return '<defs>' + mask('l', HUBS) + mask('s', CUT) + '</defs>' +
    // capa de línea: líneas de velocidad + ruedas macizas (van aquí para que no las corte el arco de la carrocería)
    `<g mask="url(#${id}l)" fill="none" stroke="#006633" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5,44 H9 M5,40 H12"/>` +
    WH.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#006633" stroke="none"/>`).join('') + '</g>' +
    `<g mask="url(#${id}s)" fill="#006633"><path d="${TRUCK}"/></g>` +
    `<g transform="${symT}">` + SYM.map(d => `<path fill="#3aaa35" d="${d}"/>`).join('') + '</g>';
};
fs.writeFileSync(path.join(dir, 'isotipo-mototrack-linea.svg'),
  `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="480" viewBox="0 0 48 48">${art('t')}</svg>\n`);

// ---- "MOTOTRACK": 9 letras justificadas entre x 9.11 y 182.89 (ancho de CAYMAN), como COTIZADOR ----
const logo = fs.readFileSync(path.join(COT, 'logotipo-cotizador-color.svg'), 'utf8').replace(/<metadata>[\s\S]*?<\/metadata>/g, '');
const fills = [...logo.matchAll(/<path d="(m [^"]*)" fill="#006633"/g)].map(m => m[1]);   // C, O, O, R del original
if (fills.length !== 4) throw new Error('se esperaban C, O, O, R rellenas en el logotipo de Cotizador');
const SW = 2.89, H = 10.06;
// relleno: [d, x de la tinta sin traslado, ancho]  (medido en el visor)   trazo: [d, ancho del trazo]
const C = ['fill', fills[0], 9.136, 11.23], O = ['fill', fills[1], 33.019, 13.24], R = ['fill', fills[3], 58.858, 10.24];
const M = ['line', `M0,${H} V0 L4.3,6.24 L8.6,0 V${H}`, 8.6], T = ['line', `M0,0 H7.8 M3.9,0 V${H}`, 7.8];
const A = ['line', `M0,${H} L4.5,0 L9,${H} M1.75,6.94 H7.25`, 9];
const K = ['line', `M0,0 V${H} M7.2,0 L0,6.3 M2.9,3.75 L7.6,${H}`, 7.6];      // nueva: no existía en el sistema
const WORD = [M, O, T, O, T, R, A, C, K];
const ink = g => g[0] === 'fill' ? g[3] : g[2] + SW;
const gap = (182.89 - 9.11 - WORD.reduce((s, g) => s + ink(g), 0)) / (WORD.length - 1);
let x = 9.11;
const word = WORD.map(g => {
  const p = g[0] === 'fill'
    ? `<path d="${g[1]}" fill="#006633" transform="translate(${+(x - g[2]).toFixed(3)},0)"/>`
    : `<path d="${g[1]}" transform="translate(${+(x + SW / 2).toFixed(3)},3.985)" fill="none" stroke="#006633" stroke-width="${SW}" stroke-linecap="round" stroke-linejoin="round"/>`;
  x += ink(g) + gap;
  return p;
}).join('');
console.assert(Math.abs(x - gap - 182.89) < 1e-6, 'la palabra no termina en el borde de CAYMAN');

// reemplaza las 9 letras de COTIZADOR (rellenas o en trazo #006633, fuera del ícono anidado) por MOTOTRACK
const swap = s => {
  const outer = s.replace(/<svg x="[^"]*"[\s\S]*?<\/svg>/, '');
  const tops = [...outer.matchAll(/<path d="[^"]*"[^>]*(?:fill="#006633"|stroke="#006633")[^>]*\/>/g)].map(m => m[0]);
  if (tops.length !== 9) throw new Error('se esperaban las 9 letras de COTIZADOR, hay ' + tops.length);
  return tops.reduce((acc, t, i) => acc.replace(t, i ? '' : word), s);
};
fs.writeFileSync(path.join(dir, 'logotipo-mototrack-linea.svg'), swap(logo));

const side = Math.max(BOX[2], BOX[3]), vb = [BOX[0] - (side - BOX[2]) / 2, BOX[1] - (side - BOX[3]) / 2, side, side].map(v => +v.toFixed(3)).join(' ');
const iso = fs.readFileSync(path.join(COT, 'isologo-cotizador-color.svg'), 'utf8').replace(/<metadata>[\s\S]*?<\/metadata>/g, '');
const nested = iso.match(/<svg x="[^"]*" y="[^"]*" width="[^"]*" height="[^"]*" viewBox="30 30 452 452">[\s\S]*?<\/svg>/);
if (!nested) throw new Error('isotipo anidado no encontrado en el isologo de Cotizador');
fs.writeFileSync(path.join(dir, 'imagotipo-mototrack-linea.svg'),
  swap(iso).replace(nested[0], `<svg x="0.452" y="1.952" width="38.096" height="38.096" viewBox="${vb}">${art('t')}</svg>`));
console.log('ok', vb);
