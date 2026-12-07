// Fuente de Certificados Cayman (crear y recuperar los certificados de montaje y ensamblaje de todas las unidades).
// Isotipo = C5 de ideas-certificados.html: carpeta rellena con un check calado y una hoja en línea asomando detrás.
// Símbolo de Grupo al 82 %.
// Logotipo/imagotipo: los de Cotizador con "COTIZADOR" cambiado por "CERTIFICADOS" (12 letras justificadas al ancho de CAYMAN).
// Uso: node _trabajo/_tools/certificados-src.js   (luego build.js y favicon.js)
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..', '..'), dir = path.join(ROOT, '_trabajo', 'Certificados', '_original');
const COT = path.join(ROOT, '_trabajo', 'Cotizador', '_original');
fs.mkdirSync(dir, { recursive: true });
const grupo = fs.readFileSync(path.join(ROOT, '_trabajo', 'Grupo Cayman', '_original', 'isotipo-grupo-cayman-color.svg'), 'utf8');
const SYM = [...grupo.matchAll(/\sd="([^"]+)"/g)].map(m => m[1]);
if (SYM.length !== 2) throw new Error('símbolo de Grupo no encontrado');

// caja del dibujo en unidades de 48 (medida por píxeles); se usa para que el ícono llene su lugar en el imagotipo
const BOX = [6.225, 9.125, 40.775, 37.375];

const symT = 'translate(19.5,21) scale(0.82) translate(-24,-24)';
const BX = (x, y, w, h, r = 1.6) => `M${x + r},${y} H${x + w - r} a${r},${r} 0 0 1 ${r},${r} V${y + h - r} a${r},${r} 0 0 1 ${-r},${r} H${x + r} a${r},${r} 0 0 1 ${-r},${-r} V${y + r} a${r},${r} 0 0 1 ${r},${-r} Z`;
const FOLDER = 'M20,24 h8.5 l3,3.5 h13.5 a2,2 0 0 1 2,2 v15 a2,2 0 0 1 -2,2 h-25 a2,2 0 0 1 -2,-2 Z';
const SHEET = BX(26, 15, 17, 16, 1.6) + ' M30,20 H39';                    // hoja en línea con un renglón
const CHECK = (x, y, k) => `<path d="M${x - 4 * k},${y} l${3 * k},${3 * k} l${5.5 * k},${-6 * k}" fill="none" stroke="#000" stroke-width="${2.3 * k}" stroke-linecap="round" stroke-linejoin="round"/>`;

const art = id => {
  const halo = `<rect x="-5" y="-5" width="58" height="58" fill="#fff"/><g transform="${symT}">` +
    SYM.map(d => `<path d="${d}" fill="#000" stroke="#000" stroke-width="2.6" stroke-linejoin="round"/>`).join('') + '</g>';
  const mask = (k, extra) => `<mask id="${id}${k}" maskUnits="userSpaceOnUse" x="-5" y="-5" width="58" height="58">${halo}${extra}</mask>`;
  return '<defs>' +
    mask('l', `<path d="${FOLDER}" fill="#000" stroke="#000" stroke-width="3" stroke-linejoin="round"/>`) +   // la carpeta tapa a la hoja
    mask('s', CHECK(33, 37.5, 1.05)) + '</defs>' +
    `<g mask="url(#${id}l)" fill="none" stroke="#006633" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="${SHEET}"/></g>` +
    `<g mask="url(#${id}s)" fill="#006633"><path d="${FOLDER}"/></g>` +
    `<g transform="${symT}">` + SYM.map(d => `<path fill="#3aaa35" d="${d}"/>`).join('') + '</g>';
};
fs.writeFileSync(path.join(dir, 'isotipo-certificados-linea.svg'),
  `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="480" viewBox="0 0 48 48">${art('c')}</svg>\n`);

// ---- "CERTIFICADOS": 12 letras justificadas entre x 9.11 y 182.89 (ancho de CAYMAN), como COTIZADOR ----
const logo = fs.readFileSync(path.join(COT, 'logotipo-cotizador-color.svg'), 'utf8').replace(/<metadata>[\s\S]*?<\/metadata>/g, '');
const fills = [...logo.matchAll(/<path d="(m [^"]*)" fill="#006633"/g)].map(m => m[1]);   // C, O, O, R del original
if (fills.length !== 4) throw new Error('se esperaban C, O, O, R rellenas en el logotipo de Cotizador');
const SW = 2.89, H = 10.06;
// relleno: [d, x de la tinta sin traslado, ancho]  (medido en el visor)   trazo: [d, ancho del trazo]
const C = ['fill', fills[0], 9.136, 11.23], O = ['fill', fills[1], 33.019, 13.24], R = ['fill', fills[3], 58.858, 10.24];
const T = ['line', `M0,0 H7.8 M3.9,0 V${H}`, 7.8], A = ['line', `M0,${H} L4.5,0 L9,${H} M1.75,6.94 H7.25`, 9];
const I = ['line', `M0,0 V${H}`, 0], D = ['line', `M0,0 H3.2 A5.03,5.03 0 0 1 3.2,${H} H0 Z`, 8.23];
const S = ['line', `M6.5,1.3 C5.6,0.4 4.6,0 3.4,0 C1.6,0 0.25,1.05 0.25,2.65 C0.25,6.2 6.8,3.9 6.8,7.4 C6.8,9 5.4,${H} 3.4,${H} C2,${H} 0.9,9.5 0,8.6`, 6.8];   // de IMPULSA
const E = ['line', `M6.4,0 H0 V${H} H6.4 M0,${H / 2} H5.4`, 6.4], F = ['line', `M6.4,0 H0 V${H} M0,${H / 2} H5.4`, 6.4];   // nuevas
const WORD = [C, E, R, T, I, F, I, C, A, D, O, S];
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

// reemplaza las 9 letras de COTIZADOR (rellenas o en trazo #006633, fuera del ícono anidado) por CERTIFICADOS
const swap = s => {
  const outer = s.replace(/<svg x="[^"]*"[\s\S]*?<\/svg>/, '');
  const tops = [...outer.matchAll(/<path d="[^"]*"[^>]*(?:fill="#006633"|stroke="#006633")[^>]*\/>/g)].map(m => m[0]);
  if (tops.length !== 9) throw new Error('se esperaban las 9 letras de COTIZADOR, hay ' + tops.length);
  return tops.reduce((acc, t, i) => acc.replace(t, i ? '' : word), s);
};
fs.writeFileSync(path.join(dir, 'logotipo-certificados-linea.svg'), swap(logo));

const side = Math.max(BOX[2], BOX[3]), vb = [BOX[0] - (side - BOX[2]) / 2, BOX[1] - (side - BOX[3]) / 2, side, side].map(v => +v.toFixed(3)).join(' ');
const iso = fs.readFileSync(path.join(COT, 'isologo-cotizador-color.svg'), 'utf8').replace(/<metadata>[\s\S]*?<\/metadata>/g, '');
const nested = iso.match(/<svg x="[^"]*" y="[^"]*" width="[^"]*" height="[^"]*" viewBox="30 30 452 452">[\s\S]*?<\/svg>/);
if (!nested) throw new Error('isotipo anidado no encontrado en el isologo de Cotizador');
fs.writeFileSync(path.join(dir, 'imagotipo-certificados-linea.svg'),
  swap(iso).replace(nested[0], `<svg x="0.452" y="1.952" width="38.096" height="38.096" viewBox="${vb}">${art('c')}</svg>`));
console.log('ok', +gap.toFixed(2), vb);
