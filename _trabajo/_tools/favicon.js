// Genera el paquete de favicon de cada marca desde su isotipo color, rasterizando con Edge headless (sin dependencias).
// Uso: node _trabajo/_tools/favicon.js   (ejecutar desde PowerShell/CMD: en el sandbox de Bash, Edge no devuelve nada)
const fs = require('fs'), path = require('path'), os = require('os'), { execFileSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..', '..');
const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';

const BRANDS = [
  { slug: 'grupo-cayman', dir: 'Grupo Cayman', name: 'Grupo Cayman', short: 'Cayman' },
  { slug: 'cotizador', dir: 'Cotizador', name: 'Cotizador Cayman', short: 'Cotizador' },
  { slug: 'crm', dir: 'Crm', name: 'CRM Cayman', short: 'CRM' },
  { slug: 'impulsa', dir: 'Impulsa', name: 'Impulsa+ Cayman', short: 'Impulsa+' },
  { slug: 'core', dir: 'Core', name: 'Core Cayman', short: 'Core' },
  { slug: 'credizs', dir: 'Credizs', name: 'Credizs', short: 'Credizs' },
  { slug: 'b2b', dir: 'B2b', name: 'B2B Cayman', short: 'B2B' },
  { slug: 'mototrack', dir: 'Mototrack', name: 'MotoTrack Cayman', short: 'MotoTrack' },
  { slug: 'certificados', dir: 'Certificados', name: 'Certificados Cayman', short: 'Certificados' },
];

// size, fondo (null = transparente), fracción del lado que ocupa el isotipo.
// 192/512 son "maskable": el isotipo cabe en la zona segura (círculo del 80%).
const PNGS = [
  ['favicon-16.png', 16, null, 1], ['favicon-32.png', 32, null, 1], ['favicon-48.png', 48, null, 1],
  ['apple-touch-icon.png', 180, '#FFFFFF', 0.75],
  ['icon-192.png', 192, '#FFFFFF', 0.6], ['icon-512.png', 512, '#FFFFFF', 0.6],
];

function render(svg) {
  const jobs = JSON.stringify(PNGS);
  const html = `<!doctype html><body><pre id="out"></pre><script>
  (async () => {
    const img = new Image(); img.src = 'data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}'; await img.decode();
    const out = {};
    for (const [name, s, bg, k] of ${jobs}) {
      const c = document.createElement('canvas'); c.width = c.height = s; const x = c.getContext('2d');
      if (bg) { x.fillStyle = bg; x.fillRect(0, 0, s, s); }
      const d = s * k, o = (s - d) / 2; x.drawImage(img, o, o, d, d);
      out[name] = c.toDataURL('image/png').split(',')[1];
    }
    document.getElementById('out').textContent = JSON.stringify(out);
  })();</script>`;
  const tmp = path.join(os.tmpdir(), 'cayman-favicon.html');
  fs.writeFileSync(tmp, html);
  const dom = execFileSync(EDGE, ['--headless=new', '--disable-gpu', `--user-data-dir=${path.join(os.tmpdir(), 'cayman-edge')}`,
    '--virtual-time-budget=10000', '--dump-dom', 'file:///' + tmp.replace(/\\/g, '/')], { encoding: 'utf8', maxBuffer: 64 << 20 });
  const m = dom.match(/<pre id="out">([^<]+)<\/pre>/);
  if (!m) throw new Error('Edge no devolvió las imágenes:\n' + dom.slice(0, 600));
  return JSON.parse(m[1]);
}

// ICO con PNG embebidos (soportado desde Windows Vista y todos los navegadores).
function ico(pngs) {
  const head = Buffer.alloc(6 + 16 * pngs.length);
  head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(pngs.length, 4);
  let off = head.length;
  pngs.forEach(([s, buf], i) => {
    const e = 6 + 16 * i;
    head.writeUInt8(s % 256, e); head.writeUInt8(s % 256, e + 1);
    head.writeUInt16LE(1, e + 4); head.writeUInt16LE(32, e + 6);
    head.writeUInt32LE(buf.length, e + 8); head.writeUInt32LE(off, e + 12);
    off += buf.length;
  });
  return Buffer.concat([head, ...pngs.map(p => p[1])]);
}

for (const b of BRANDS) {
  const svgFile = path.join(ROOT, b.dir, 'svg', `${b.slug}-isotipo-color.svg`);
  const svg = fs.readFileSync(svgFile, 'utf8');
  const out = path.join(ROOT, b.dir, 'favicon');
  fs.mkdirSync(out, { recursive: true });
  const imgs = render(svg);
  for (const [name, b64] of Object.entries(imgs)) fs.writeFileSync(path.join(out, name), Buffer.from(b64, 'base64'));
  fs.writeFileSync(path.join(out, 'favicon.ico'), ico([16, 32, 48].map(s => [s, Buffer.from(imgs[`favicon-${s}.png`], 'base64')])));
  // En pestañas oscuras el verde oscuro del pictograma no se ve: el SVG pasa a blanco con prefers-color-scheme.
  const dark = '<style>@media (prefers-color-scheme: dark){[fill="#006633"]{fill:#FFFFFF}[stroke="#006633"]{stroke:#FFFFFF}}</style>';
  fs.writeFileSync(path.join(out, 'favicon.svg'), svg.replace(/(<svg[^>]*>)/, `$1${dark}`));
  fs.writeFileSync(path.join(out, 'site.webmanifest'), JSON.stringify({
    name: b.name, short_name: b.short,
    icons: [{ src: 'icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any maskable' },
            { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' }],
    theme_color: '#006633', background_color: '#FFFFFF', display: 'standalone',
  }, null, 2) + '\n');
  for (const f of fs.readdirSync(out)) console.log(path.join(b.dir, 'favicon', f), fs.statSync(path.join(out, f)).size, 'B');
}
