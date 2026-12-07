// Fuente de B2B Cayman (venta mayorista: cadenas y concesionarios). Variante A1 de ideas-b2b.html:
// pirámide de 3 cajas rellenas (cinta y etiqueta caladas) justo detrás del símbolo de Grupo al 100 %.
// Idea original del usuario: _trabajo/B2b/_original/isotipo-b2b-original.svg (pallet de cajas, fuera de paleta).
// Logotipo/imagotipo: el isologo de CRM con "CRM" cambiado por "B2B" (letras en trazo como la M de CRM y las de COTIZADOR).
// Uso: node _trabajo/_tools/b2b-src.js   (luego build.js y favicon.js)
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..', '..'), dir = path.join(ROOT, '_trabajo', 'B2b', '_original');
const grupo = fs.readFileSync(path.join(ROOT, '_trabajo', 'Grupo Cayman', '_original', 'isotipo-grupo-cayman-color.svg'), 'utf8');
const SYM = [...grupo.matchAll(/\sd="([^"]+)"/g)].map(m => m[1]);
if (SYM.length !== 2) throw new Error('símbolo de Grupo no encontrado');

// caja del dibujo en unidades de 48 (medida por píxeles); se usa para que el ícono llene su lugar en el imagotipo
const BOX = [2.995, 2.995, 42.01, 43.01];

const symT = 'translate(0,1)';                                            // símbolo al 100 %, centrado y bajado 1
const BOXES = [[3, 25, 20.5, 21], [24.5, 25, 20.5, 21], [13.75, 3, 20.5, 20.5]];   // 2 abajo, 1 arriba
const BX = (x, y, w, h, r = 1.6) => `M${x + r},${y} H${x + w - r} a${r},${r} 0 0 1 ${r},${r} V${y + h - r} a${r},${r} 0 0 1 ${-r},${r} H${x + r} a${r},${r} 0 0 1 ${-r},${-r} V${y + r} a${r},${r} 0 0 1 ${r},${-r} Z`;
// calado: cinta vertical desde arriba + etiqueta abajo a la derecha (con tapa horizontal parecen ladrillos)
const TAPE = (x, y, w, h) => `<rect x="${x + w / 2 - w * .09}" y="${y - 1}" width="${w * .18}" height="${h * .42 + 1}" rx=".4" fill="#000"/>` +
  `<rect x="${x + w * .56}" y="${y + h * .66}" width="${w * .3}" height="${h * .18}" rx=".6" fill="#000"/>`;

const art = id => {
  const halo = `<rect x="-5" y="-5" width="58" height="58" fill="#fff"/><g transform="${symT}">` +
    SYM.map(d => `<path d="${d}" fill="#000" stroke="#000" stroke-width="2.6" stroke-linejoin="round"/>`).join('') + '</g>';
  return `<defs><mask id="${id}s" maskUnits="userSpaceOnUse" x="-5" y="-5" width="58" height="58">${halo}${BOXES.map(b => TAPE(...b)).join('')}</mask></defs>` +
    `<g mask="url(#${id}s)" fill="#006633"><path d="${BOXES.map(b => BX(...b)).join(' ')}"/></g>` +
    `<g transform="${symT}">` + SYM.map(d => `<path fill="#3aaa35" d="${d}"/>`).join('') + '</g>';
};

fs.writeFileSync(path.join(dir, 'isotipo-b2b-linea.svg'),
  `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="480" viewBox="0 0 48 48">${art('b')}</svg>\n`);

// "B2B" en trazo: alto 10.06 y grosor 2.89 como las letras en trazo del sistema; separación entre letras = la de "CRM" (12.6 de tinta a tinta)
const H = 10.06, SW = 2.89, GAP = 12.6, X0 = 9.11;
const B = `M0,0 H4.3 A2.515,2.515 0 0 1 4.3,${H / 2} H0 M0,${H / 2} H4.8 A2.515,2.515 0 0 1 4.8,${H} H0 V0`;      // panza de abajo un poco más ancha
const c = [3.9, 3.7], r = 3.7, pt = a => [c[0] + r * Math.cos(a * Math.PI / 180), c[1] + r * Math.sin(a * Math.PI / 180)].map(v => +v.toFixed(3));
const [s0, s1] = [pt(188), pt(40)];
const TWO = `M${s0} A${r},${r} 0 1 1 ${s1} L0,${H} H7.6`;
const GLYPHS = [[B, 7.315], [TWO, 7.6], [B, 7.315]];                         // [trazo, ancho del trazo sin grosor]
let x = X0;
const word = GLYPHS.map(([d, w]) => {
  const p = `<path d="${d}" transform="translate(${+(x + SW / 2).toFixed(3)},3.985)" fill="none" stroke="#006633" stroke-width="${SW}" stroke-linecap="round" stroke-linejoin="round"/>`;
  x += w + SW + GAP;
  return p;
}).join('');

const side = Math.max(BOX[2], BOX[3]), vb = [BOX[0] - (side - BOX[2]) / 2, BOX[1] - (side - BOX[3]) / 2, side, side].map(v => +v.toFixed(3)).join(' ');
const logo = fs.readFileSync(path.join(ROOT, '_trabajo', 'Crm', '_original', 'isologo-crm-cayman-color.svg'), 'utf8').replace(/<metadata>[\s\S]*?<\/metadata>/g, '');
const nested = logo.match(/(<svg x="[^"]*" y="[^"]*" width="[^"]*" height="[^"]*") viewBox="[^"]*">[\s\S]*?<\/svg>/);
if (!nested) throw new Error('ícono anidado no encontrado en el isologo de CRM');
const outer = logo.replace(nested[0], '');
const tops = [...outer.matchAll(/<path d="[^"]*"[^>]*(?:fill="#006633"|stroke="#006633")[^>]*\/>/g)].map(m => m[0]);
if (tops.length !== 3) throw new Error('se esperaban las 3 letras de CRM, hay ' + tops.length);
const b2b = tops.reduce((s, t, i) => s.replace(t, i ? '' : word), logo);
fs.writeFileSync(path.join(dir, 'imagotipo-b2b-linea.svg'), b2b.replace(nested[0], `${nested[1]} viewBox="${vb}">${art('b')}</svg>`));
fs.writeFileSync(path.join(dir, 'logotipo-b2b-linea.svg'), b2b.replace(nested[0], ''));
console.log('ok', vb);
