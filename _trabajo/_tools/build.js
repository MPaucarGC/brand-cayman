// Genera los SVG normalizados de cada marca a partir de sus originales (en _trabajo/{Marca}/_original/).
// Uso: node _trabajo/_tools/build.js
// Spec: BRAND-SPEC.md (lienzo 48 de alto, viewBox desde 0 0, 4 versiones, sin metadatos).
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..', '..');

const C = { green: '#3AAA35', dark: '#006633', white: '#FFFFFF', black: '#000000' };
// Rol de cada color original -> color por versión. "top" = palabra superior y pictograma, "brand" = símbolo y CAYMAN.
// Los colores que no están aquí (p. ej. negro/blanco de máscaras) no se tocan.
const ROLE = { '#006633': 'top', '#00652e': 'top', '#3aaa35': 'brand' };
const VERSIONS = {
  color:         { brand: C.green, top: C.dark },
  negativo:      { brand: C.green, top: C.white },
  'mono-blanco': { brand: C.white, top: C.white },
  'mono-negro':  { brand: C.black, top: C.black },
};

// box = caja de la tinta en unidades del original [x, y, ancho, alto], medida por píxeles en el visor.
const BRANDS = [
  { slug: 'grupo-cayman', dir: 'Grupo Cayman', pieces: {
    isotipo:   { file: 'isotipo-grupo-cayman-color.svg',  box: [7.828, 9.521, 32.28, 29.003] },
    logotipo:  { file: 'logotipo-grupo-cayman-color.svg', box: [9.11, 2.54, 173.78, 42.923] },
    imagotipo: { file: 'isologo-grupo-cayman-color.svg',  box: [-54.125, -4.571, 237.015, 50.034] },
  } },
  // *-linea.svg = etiqueta colgada + etiqueta trasera + destellos, símbolo de Grupo (_tools/cotizador-src.js).
  { slug: 'cotizador', dir: 'Cotizador', pieces: {
    isotipo:   { file: 'isotipo-cotizador-linea.svg',  box: [4.008, 9.12, 42.828, 38.076] },
    logotipo:  { file: 'logotipo-cotizador-color.svg', box: [9.024, 2.496, 173.952, 43.008] },
    imagotipo: { file: 'imagotipo-cotizador-linea.svg', box: [0.446, 2.479, 196.357, 37.031] },
  } },
  // *-linea.svg = agenda + burbuja + destellos, símbolo de Grupo (_tools/crm-src.js).
  { slug: 'crm', dir: 'Crm', pieces: {
    isotipo:   { file: 'isotipo-crm-linea.svg',   box: [1.042, 0.808, 48.126, 47.151] },
    logotipo:  { file: 'logotipo-crm-linea.svg',  box: [9.043, 2.537, 173.848, 42.965] },
    imagotipo: { file: 'imagotipo-crm-linea.svg', box: [-49.561, 2.144, 232.344, 44.596] },
  } },
  // *-linea.svg = barras y flecha en línea (_tools/impulsa-src.js). El "+" va en verde de marca.
  { slug: 'impulsa', dir: 'Impulsa', pieces: {
    isotipo:   { file: 'isotipo-impulsa-linea.svg',   box: [3.65, 5.234, 39.974, 36.366] },
    logotipo:  { file: 'logotipo-impulsa-color.svg',  box: [9.058, 2.504, 173.884, 42.978] },
    imagotipo: { file: 'imagotipo-impulsa-linea.svg', box: [1.242, 2.477, 203.343, 37.05] },
  } },
  // *-linea.svg = globo con el trazo común (_tools/core-src.js).
  { slug: 'core', dir: 'Core', pieces: {
    isotipo:   { file: 'isotipo-core-linea.svg',   box: [0.79, 0.79, 46.42, 46.42] },
    logotipo:  { file: 'logotipo-core-linea.svg',  box: [9.058, 2.504, 173.884, 42.978] },
    imagotipo: { file: 'imagotipo-core-linea.svg', box: [7.52, 1.952, 200.384, 44.096] },
  } },
  // Excepción: se conserva el diseño cayman-c. Isotipo = la C-Cayman (copia del de Grupo). Sin logotipo: sin la C se leería "REDIZS".
  { slug: 'credizs', dir: 'Credizs', pieces: {
    isotipo:   { file: 'isotipo-credizs-linea.svg', box: [0.535, 1.575, 46.059, 45.617] },  // W5: flecha + escudo con candado (_tools/credizs-src.js)
    logotipo:  { file: 'logotipo-credizs-linea.svg', box: [245.113, 395.045, 1177.818, 275.269] },  // imagotipo con una C dibujada en vez del símbolo y sin la flecha
    imagotipo: { file: 'isologo-credizs-final-cayman-c-color.svg', box: [169.831, 162.213, 1310.969, 508.101] },
  } },
  // *-linea.svg = 3 cajas detrás del símbolo (variante A1); "B2B" en trazo sobre el isologo de CRM (_tools/b2b-src.js).
  { slug: 'b2b', dir: 'B2b', pieces: {
    isotipo:   { file: 'isotipo-b2b-linea.svg',   box: [3, 3, 42, 43] },
    logotipo:  { file: 'logotipo-b2b-linea.svg',  box: [9.043, 2.537, 173.848, 42.965] },
    imagotipo: { file: 'imagotipo-b2b-linea.svg', box: [-49.05, 1.5, 231.825, 45.7] },
  } },
  // *-linea.svg = furgón (M1 de ideas-mototrack.html); "MOTOTRACK" sobre el isologo de Cotizador (_tools/mototrack-src.js).
  { slug: 'mototrack', dir: 'Mototrack', pieces: {
    isotipo:   { file: 'isotipo-mototrack-linea.svg',   box: [1.55, 9.125, 45.45, 36.375] },
    logotipo:  { file: 'logotipo-mototrack-linea.svg',  box: [9.1, 2.525, 173.8, 42.95] },
    imagotipo: { file: 'imagotipo-mototrack-linea.svg', box: [0.45, 2.5, 196.35, 37.025] },
  } },
  // *-linea.svg = carpeta + hoja en línea (C5 de ideas-certificados.html); "CERTIFICADOS" sobre el isologo de Cotizador (_tools/certificados-src.js).
  { slug: 'certificados', dir: 'Certificados', pieces: {
    isotipo:   { file: 'isotipo-certificados-linea.svg',   box: [6.225, 9.125, 40.775, 37.375] },
    logotipo:  { file: 'logotipo-certificados-linea.svg',  box: [9.1, 2.525, 173.8, 42.95] },
    imagotipo: { file: 'imagotipo-certificados-linea.svg', box: [0.45, 2.5, 196.35, 37.025] },
  } },
];

const H = 48;
const r = n => +(+n).toFixed(2);
const round = s => s.replace(/-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?/gi, m => String(r(m)));

// Contenido interno del <svg> raíz, sin metadatos, con colores de marca como marcadores {brand}/{top}.
function inner(file) {
  const src = fs.readFileSync(file, 'utf8').replace(/<metadata>[\s\S]*?<\/metadata>/g, '');
  const body = src.slice(src.indexOf('>', src.indexOf('<svg')) + 1, src.lastIndexOf('</svg>'));
  return body
    .replace(/\s(fill|stroke)="(#[0-9a-f]{3,6})"/gi, (m, a, c) => ROLE[c.toLowerCase()] ? ` ${a}="{${ROLE[c.toLowerCase()]}}"` : m)
    .replace(/\s(d|stroke-width)="([^"]*)"/g, (_, a, v) => ` ${a}="${round(v)}"`)
    // transform con 5 decimales: a 2, una escala como 0.10255 pasa a 0.1 y descuadra el dibujo
    .replace(/\stransform="([^"]*)"/g, (_, v) => ` transform="${v.replace(/-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?/gi, m => String(+(+m).toFixed(5)))}"`)
    .trim();
}

function wrap(content, [bx, by, bw, bh], square) {
  const s = square ? Math.min(H / bw, H / bh) : H / bh;
  const W = square ? H : r(bw * s);
  const ox = square ? (H - bw * s) / 2 : 0, oy = (H - bh * s) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">` +
    `<g transform="translate(${r(ox)} ${r(oy)}) scale(${+s.toFixed(5)}) translate(${r(-bx)} ${r(-by)})">${content}</g></svg>\n`;
}

const paint = (svg, v) => svg.replace(/\{(brand|top)\}/g, (_, k) => VERSIONS[v][k]);

for (const b of BRANDS) {
  const out = path.join(ROOT, b.dir, 'svg');
  fs.mkdirSync(out, { recursive: true });
  for (const [tipo, p] of Object.entries(b.pieces)) {
    const svg = wrap(inner(path.join(ROOT, '_trabajo', b.dir, '_original', p.file)), p.box, tipo === 'isotipo');
    if (/#00652e|#6fb880|#a8d5b0/i.test(svg)) throw new Error(`${b.slug} ${tipo}: color fuera de paleta`);
    for (const v of Object.keys(VERSIONS)) {
      // ids de máscara únicos por archivo, por si varios SVG se insertan en la misma página
      const f = path.join(out, `${b.slug}-${tipo}-${v}.svg`);
      fs.writeFileSync(f, paint(svg, v).replace(/\bid="([^"]+)"/g, `id="${b.slug}-${tipo}-${v}-$1"`)
        .replace(/url\(#([^)]+)\)/g, `url(#${b.slug}-${tipo}-${v}-$1)`));
      console.log(path.relative(ROOT, f), fs.statSync(f).size, 'B');
    }
  }
}
