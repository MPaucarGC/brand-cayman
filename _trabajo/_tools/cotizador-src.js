// Fuente nueva de Cotizador: etiqueta colgada de la punta del símbolo (rellena, con renglones calados),
// una segunda etiqueta en línea detrás y dos destellos en la esquina libre. Símbolo = el de Grupo Cayman.
// Uso: node _trabajo/_tools/cotizador-src.js   (luego build.js y favicon.js)
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..', '..'), dir = path.join(ROOT, '_trabajo', 'Cotizador', '_original');
const grupo = fs.readFileSync(path.join(ROOT, '_trabajo', 'Grupo Cayman', '_original', 'isotipo-grupo-cayman-color.svg'), 'utf8');
const SYM = [...grupo.matchAll(/\sd="([^"]+)"/g)].map(m => m[1]);
if (SYM.length !== 2) throw new Error('símbolo de Grupo no encontrado');

const f = v => +v.toFixed(2);
const sym = { x: 19.5, y: 21, k: .82 };                               // símbolo reducido y corrido arriba a la izquierda
const symT = `translate(${sym.x},${sym.y}) scale(${sym.k}) translate(-24,-24)`;
const tag = { x: 34.5, y: 21, rot: 22, k: 1 };                         // etiqueta delantera (punta = ojal)
const G = `translate(${tag.x} ${tag.y}) rotate(${tag.rot}) scale(${tag.k})`;
const BACK = 'translate(35.6 20.4) rotate(-6) scale(.92)';             // etiqueta trasera, en línea
const T0 = 'M0,0 L9,7 V22 a2.5,2.5 0 0 1 -2.5,2.5 H-6.5 a2.5,2.5 0 0 1 -2.5,-2.5 V7 Z';
const HOLE = 'M0,3.4 a1.8,1.8 0 1 0 0.01,0 Z';
const ROWS = 'M-4.6,12.5 H4.6 M-4.6,16.5 H4.6 M-4.6,20.5 H1.5';
const STAR = (x, y, s) => `M${x},${y - s} Q${x},${y} ${x + s},${y} Q${x},${y} ${x},${y + s} Q${x},${y} ${x - s},${y} Q${x},${y} ${x},${y - s} Z`;

// hilo: de la punta del símbolo al ojal de la etiqueta delantera
const r = tag.rot * Math.PI / 180;
const tip = [sym.x + sym.k * 16.5, sym.y + sym.k * -8.8], hole = [tag.x - 5.2 * tag.k * Math.sin(r), tag.y + 5.2 * tag.k * Math.cos(r)];
const STRING = `M${f(tip[0])},${f(tip[1])} C${f(tip[0] + 6)},${f(tip[1] - 4)} ${f(hole[0] + 5)},${f(hole[1] - 6)} ${f(hole[0])},${f(hole[1])}`;

const art = id => {
  const halo = `<rect x="-5" y="-5" width="58" height="58" fill="#fff"/><g transform="${symT}">` +
    SYM.map(d => `<path d="${d}" fill="#000" stroke="#000" stroke-width="2.6" stroke-linejoin="round"/>`).join('') + '</g>';
  const mask = (k, extra) => `<mask id="${id}${k}" maskUnits="userSpaceOnUse" x="-5" y="-5" width="58" height="58">${halo}${extra}</mask>`;
  return `<defs>` +
    mask('l', `<g transform="${G}"><path d="${T0}" fill="#000" stroke="#000" stroke-width="3"/></g>`) +   // la delantera tapa a la trasera
    mask('s', `<g transform="${G}"><path d="${ROWS}" fill="none" stroke="#000" stroke-width="1.7" stroke-linecap="round"/></g>`) +
    `</defs>` +
    `<g mask="url(#${id}l)" fill="none" stroke="#006633" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">` +
    `<path d="${STRING}"/><g transform="${BACK}"><path d="${T0}"/><circle cx="0" cy="5.2" r="1.8"/></g></g>` +
    `<g mask="url(#${id}s)" fill="#006633" fill-rule="evenodd"><g transform="${G}"><path d="${T0} ${HOLE}"/></g>` +
    `<path d="${STAR(8, 41.5, 4)} ${STAR(15.5, 45, 2.2)}"/></g>` +
    `<g transform="${symT}">` + SYM.map(d => `<path fill="#3aaa35" d="${d}"/>`).join('') + '</g>';
};

fs.writeFileSync(path.join(dir, 'isotipo-cotizador-linea.svg'),
  `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="480" viewBox="0 0 48 48">${art('c')}</svg>\n`);
// imagotipo: el isologo original con el isotipo anidado reemplazado; viewBox = caja del dibujo (cuadrada) para que llene el mismo lugar que la etiqueta anterior
const logo = fs.readFileSync(path.join(dir, 'isologo-cotizador-color.svg'), 'utf8').replace(/<metadata>[\s\S]*?<\/metadata>/g, '');
const nested = logo.match(/<svg x="[^"]*" y="[^"]*" width="[^"]*" height="[^"]*" viewBox="30 30 452 452">[\s\S]*?<\/svg>/);
if (!nested) throw new Error('isotipo anidado no encontrado en el isologo');
fs.writeFileSync(path.join(dir, 'imagotipo-cotizador-linea.svg'),
  logo.replace(nested[0], `<svg x="0.452" y="1.952" width="38.096" height="38.096" viewBox="4.008 6.744 42.828 42.828">${art('c')}</svg>`));
console.log('ok');
