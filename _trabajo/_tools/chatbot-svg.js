// Mascota del chatbot en SVG: calco de _trabajo/Chatbot/_original/mascota-referencia-plana.webp hecho por _trabajo/_tools/trace-chatbot.html.
// Abre esa página en Edge sin ventana (necesita el visor: node _trabajo/_tools/preview.js), lee el SVG de #out, lo guarda crudo
// y lo copia como versión final (Chatbot/chatbot-mascota.svg).
// Uso (PowerShell): node _trabajo/_tools/chatbot-svg.js [--reuse]   (--reuse = no recalcar, usar el crudo guardado)
const fs = require('fs'), path = require('path'), os = require('os'), { execFileSync } = require('child_process');
const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const RAW = path.resolve(__dirname, '..', 'Chatbot', '_original', 'chatbot-calco-crudo.svg'), OUT = path.resolve(__dirname, '..', '..', 'Chatbot', 'chatbot-mascota.svg');

let raw;
if (process.argv.includes('--reuse')) raw = fs.readFileSync(RAW, 'utf8').trim();
else {
  const dom = execFileSync(EDGE, ['--headless=new', '--disable-gpu', `--user-data-dir=${path.join(os.tmpdir(), 'cayman-edge')}`,
    '--virtual-time-budget=60000', '--dump-dom', 'http://localhost:4321/_trabajo/_tools/trace-chatbot.html'], { maxBuffer: 64 << 20, encoding: 'utf8' });
  const m = dom.match(/<textarea id="out"[^>]*>([\s\S]*?)<\/textarea>/);
  raw = m && m[1].replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&');
  if (!raw || !raw.startsWith('<svg') || raw.length < 50000) throw new Error('el calco no terminó (¿está corriendo el visor?)');
  fs.writeFileSync(RAW, raw + '\n');
}

fs.writeFileSync(OUT, raw + '\n');
console.log('ok', OUT, raw.length, 'B');
