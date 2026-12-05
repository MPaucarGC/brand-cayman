// Fuente de CRM (Y1a): agenda de contactos rellena e inclinada (anillos y renglones calados, pestañas al costado),
// una burbuja de conversación en línea abajo a la izquierda y dos destellos arriba a la derecha. Símbolo = el de Grupo Cayman.
// Uso: node _trabajo/_tools/crm-src.js   (luego build.js y favicon.js).
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..', '..'), dir = path.join(ROOT, '_trabajo', 'Crm', '_original');
const grupo = fs.readFileSync(path.join(ROOT, '_trabajo', 'Grupo Cayman', '_original', 'isotipo-grupo-cayman-color.svg'), 'utf8');
const SYM = [...grupo.matchAll(/\sd="([^"]+)"/g)].map(m => m[1]);
if (SYM.length !== 2) throw new Error('símbolo de Grupo no encontrado');

// caja del dibujo en unidades de 48 (medida por píxeles); se usa para que el ícono llene su lugar en el imagotipo
const BOX = [1.042, 0.808, 48.126, 47.151];

const symT = 'translate(19.5,21) scale(0.82) translate(-24,-24)';
const G = 'translate(30 29) rotate(8)';                                  // agenda
const BOOK = 'M-13,-17 H11 a3,3 0 0 1 3,3 V14 a3,3 0 0 1 -3,3 H-13 Z';
const TABS = 'M15,-11 h1.5 a1.5,1.5 0 0 1 1.5,1.5 v4 a1.5,1.5 0 0 1 -1.5,1.5 h-1.5 Z M15,0 h1.5 a1.5,1.5 0 0 1 1.5,1.5 v4 a1.5,1.5 0 0 1 -1.5,1.5 h-1.5 Z';
const RINGS = [-11, -3, 5, 13].map(y => `<circle cx="-9.5" cy="${y}" r="1.6" fill="#000"/>`).join('');
const ROWS = '<path d="M2,6.5 H9 M2,10.5 H7" fill="none" stroke="#000" stroke-width="1.7" stroke-linecap="round"/>';
const BUBBLE = 'M5.5,32 H17 a3.5,3.5 0 0 1 3.5,3.5 V41 a3.5,3.5 0 0 1 -3.5,3.5 H9 L4.5,47 V44.2 a3.5,3.5 0 0 1 -2.5,-3.2 V35.5 a3.5,3.5 0 0 1 3.5,-3.5 Z';
const STAR = (x, y, s) => `M${x},${y - s} Q${x},${y} ${x + s},${y} Q${x},${y} ${x},${y + s} Q${x},${y} ${x - s},${y} Q${x},${y} ${x},${y - s} Z`;

const art = id => {
  const halo = `<rect x="-5" y="-5" width="58" height="58" fill="#fff"/><g transform="${symT}">` +
    SYM.map(d => `<path d="${d}" fill="#000" stroke="#000" stroke-width="2.6" stroke-linejoin="round"/>`).join('') + '</g>';
  const mask = (k, extra) => `<mask id="${id}${k}" maskUnits="userSpaceOnUse" x="-5" y="-5" width="58" height="58">${halo}${extra}</mask>`;
  return '<defs>' +
    mask('l', `<g transform="${G}"><path d="${BOOK}" fill="#000" stroke="#000" stroke-width="3" stroke-linejoin="round"/></g>`) +  // la agenda tapa la burbuja
    mask('s', `<g transform="${G}">${RINGS}${ROWS}</g>`) + '</defs>' +
    `<g mask="url(#${id}l)" fill="none" stroke="#006633" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="${BUBBLE}"/></g>` +
    `<g mask="url(#${id}s)" fill="#006633"><g transform="${G}"><path d="${BOOK}"/><path d="${TABS}"/></g>` +
    `<path d="${STAR(42, 6.5, 4.2)} ${STAR(35.5, 3, 2.2)}"/></g>` +
    `<g transform="${symT}">` + SYM.map(d => `<path fill="#3aaa35" d="${d}"/>`).join('') + '</g>';
};

fs.writeFileSync(path.join(dir, 'isotipo-crm-linea.svg'), `<svg xmlns="http://www.w3.org/2000/svg" width="520" height="520" viewBox="-2 -2 52 52">${art('m')}</svg>\n`);
// imagotipo: el isologo original con el ícono anidado reemplazado; viewBox = caja del dibujo hecha cuadrada y centrada
const side = Math.max(BOX[2], BOX[3]), vb = [BOX[0] - (side - BOX[2]) / 2, BOX[1] - (side - BOX[3]) / 2, side, side].map(v => +v.toFixed(3)).join(' ');
const logo = fs.readFileSync(path.join(dir, 'isologo-crm-cayman-color.svg'), 'utf8').replace(/<metadata>[\s\S]*?<\/metadata>/g, '');
const nested = logo.match(/(<svg x="[^"]*" y="[^"]*" width="[^"]*" height="[^"]*") viewBox="[^"]*">[\s\S]*?<\/svg>/);
if (!nested) throw new Error('ícono anidado no encontrado en el isologo');
fs.writeFileSync(path.join(dir, 'imagotipo-crm-linea.svg'), logo.replace(nested[0], `${nested[1]} viewBox="${vb}">${art('m')}</svg>`));
fs.writeFileSync(path.join(dir, 'logotipo-crm-linea.svg'), logo.replace(nested[0], ''));
console.log('ok', vb);
