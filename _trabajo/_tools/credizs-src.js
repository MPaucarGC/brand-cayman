// Fuente del isotipo de Credizs (W5): el símbolo de Grupo con la flecha del imagotipo calzada sobre su arco,
// apoyado sobre un escudo relleno con un candado calado; destellos arriba a la derecha y abajo a la izquierda.
// El imagotipo NO cambia (el símbolo hace de "C" en CREDIZS). Uso: node _trabajo/_tools/credizs-src.js  (luego build.js y favicon.js).
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..', '..'), dir = path.join(ROOT, '_trabajo', 'Credizs', '_original');
const grupo = fs.readFileSync(path.join(ROOT, '_trabajo', 'Grupo Cayman', '_original', 'isotipo-grupo-cayman-color.svg'), 'utf8');
const SYM = [...grupo.matchAll(/\sd="([^"]+)"/g)].map(m => m[1]);
if (SYM.length !== 2) throw new Error('símbolo de Grupo no encontrado');
// la flecha = segundo subtrazo del trazo oscuro del imagotipo
const SWD = 'M1445.6,375.3C1434.2,367.6 1413.3,355.8 1395.5,347.0C1322.5,311.0 1241.6,291.7 1144.1,287.0C1104.7,285.1 1081.8,286.2 1050.5,291.5C1025.9,295.6 1010.9,299.4 943.9,317.8C905.7,328.3 882.7,333.2 853.0,337.1C840.7,338.8 799.1,338.8 788.5,337.2C756.5,332.2 734.5,325.5 708.2,312.9C678.1,298.5 652.0,281.0 620.8,254.1C616.0,250.0 612.2,246.5 612.4,246.3C612.5,246.1 617.8,249.0 624.1,252.6C639.0,261.3 663.4,273.5 678.7,279.9C722.6,298.4 757.6,306.0 798.5,306.0C838.7,306.0 866.9,300.1 937.5,277.0C987.7,260.6 1013.6,253.3 1040.0,248.1C1106.8,235.1 1176.2,238.0 1250.0,257.1C1275.4,263.7 1304.2,272.9 1329.4,282.4C1338.8,286.0 1338.9,285.9 1337.9,280.5C1333.9,259.0 1297.3,220.3 1235.3,172.0C1228.5,166.8 1223.5,162.4 1223.9,162.2C1224.4,162.0 1231.3,163.5 1239.2,165.6C1307.6,183.2 1362.4,224.2 1405.5,290.0C1411.1,298.5 1417.7,309.1 1420.2,313.5C1432.1,334.5 1452.4,378.0 1450.2,378.0C1449.8,378.0 1447.7,376.8 1445.6,375.3Z';

const symT = 'translate(20.6,19.6) scale(0.8) translate(-24,-24)';
// flecha en unidades del símbolo: punta (1450,378) -> (35, 9.21), giro -10°, escala .042 (ajuste contra el borde superior del símbolo)
const SWT = 'translate(35 9.21) rotate(-10) scale(0.042) translate(-1450 -378)';
const SHIELD = 'M0,-13 L11,-8.7 V-1 C11,6 6.3,10.3 0,13 C-6.3,10.3 -11,6 -11,-1 V-8.7 Z';
const SHT = 'translate(28 28.2) scale(1.28)';
const STAR = (x, y, s) => `M${x},${y - s} Q${x},${y} ${x + s},${y} Q${x},${y} ${x},${y + s} Q${x},${y} ${x - s},${y} Q${x},${y} ${x},${y - s} Z`;
const LOCK = '<path d="M30,31 V27.5 a4,4 0 0 1 8,0 V31" fill="none" stroke="#000" stroke-width="2"/>' +
  '<rect x="28" y="30.5" width="12" height="9.5" rx="2" fill="#000"/>' +
  '<path d="M34,33.6 v2.8" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>';   // ojo de la cerradura

const art = id => {
  const halo = `<rect x="-5" y="-5" width="58" height="58" fill="#fff"/><g transform="${symT}">` +
    SYM.map(d => `<path d="${d}" fill="#000" stroke="#000" stroke-width="2.6" stroke-linejoin="round"/>`).join('') + '</g>';
  return `<defs><mask id="${id}s" maskUnits="userSpaceOnUse" x="-5" y="-5" width="58" height="58">${halo}${LOCK}</mask></defs>` +
    `<g mask="url(#${id}s)" fill="#006633">` +
    `<path transform="${SHT}" d="${SHIELD}"/>` +
    `<g transform="${symT}"><path transform="${SWT}" d="${SWD}" stroke="#006633" stroke-width="21.4" stroke-linejoin="round"/></g>` +
    `<path d="${STAR(43, 7, 3.6)} ${STAR(37.5, 3.5, 1.9)} ${STAR(7.5, 39.5, 4.2)} ${STAR(13.5, 45, 2.2)}"/></g>` +
    `<g transform="${symT}">` + SYM.map(d => `<path fill="#3aaa35" d="${d}"/>`).join('') + '</g>';
};

fs.writeFileSync(path.join(dir, 'isotipo-credizs-linea.svg'), `<svg xmlns="http://www.w3.org/2000/svg" width="520" height="520" viewBox="-2 -2 52 52">${art('m')}</svg>\n`);
// logotipo: el imagotipo sin el símbolo (va una "C" dibujada) y sin la flecha de arriba
const C_ARC = (() => {   // arco grueso con la abertura a la derecha, del tamaño y la altura de la R; unidades del grupo de letras
  const cx = 306, cy = 508, rx = 62, ry = 77, rot = -3 * Math.PI / 180, a = 45 * Math.PI / 180;
  const P = t => [cx + rx * Math.cos(t) * Math.cos(rot) - ry * Math.sin(t) * Math.sin(rot), cy + rx * Math.cos(t) * Math.sin(rot) + ry * Math.sin(t) * Math.cos(rot)].map(v => v.toFixed(1));
  return `<path d="M${P(-a)} A${rx},${ry} -3 1 0 ${P(a)}" fill="none" stroke="#3aaa35" stroke-width="58"/>`;
})();
const iso = fs.readFileSync(path.join(dir, 'isologo-credizs-final-cayman-c-color.svg'), 'utf8').replace(/<metadata>[\s\S]*?<\/metadata>/g, '');
const symG = iso.match(/<g transform="translate\(170\.0,295\.0\)[^"]*">[\s\S]*?<\/g>/);
const letters = iso.match(/(<g transform="translate\(30\.2,0\)">)([\s\S]*?)<\/g>/);
if (!symG || !letters) throw new Error('estructura del imagotipo de Credizs no reconocida');
const lp = letters[2].match(/<path\b[^>]*\/>/g);
if (!lp || lp.length !== 3) throw new Error('se esperaban 3 trazos (REDI, ZS, flecha)');
fs.writeFileSync(path.join(dir, 'logotipo-credizs-linea.svg'),
  iso.replace(symG[0], '').replace(letters[0], `${letters[1]}${C_ARC}${lp[0]}${lp[1]}</g>`));
console.log('ok');
