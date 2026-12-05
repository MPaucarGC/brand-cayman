// Visor local: sirve la carpeta de marca; en "/" muestra el board (board.html) y en "/todos" todos los SVG sobre fondo claro y oscuro.
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..', '..'), PORT = 4321;
const TYPES = { '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.json': 'application/json', '.ico': 'image/x-icon' };

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => {
    if (e.name.startsWith('.') || e.name === '_trabajo') return [];
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : [p];
  });
}

function sheet() {
  const files = walk(ROOT).filter(f => /\.(svg|png|jpe?g)$/i.test(f)).map(f => path.relative(ROOT, f).split(path.sep).join('/'));
  const cell = (f, bg) => `<figure style="background:${bg}"><img src="/${encodeURI(f)}"><figcaption>${f}</figcaption></figure>`;
  return `<!doctype html><meta charset="utf-8"><title>Marca Cayman</title>
<style>body{margin:0;font:12px system-ui;background:#eee}main{display:grid;grid-template-columns:1fr 1fr}
figure{margin:0;padding:12px;height:160px;display:flex;flex-direction:column;border:1px solid #ccc}
img{flex:1;min-height:0;object-fit:contain;object-position:left}figcaption{color:#888;padding-top:4px}</style>
<main>${files.map(f => cell(f, '#fff') + cell(f, '#0D2A17')).join('')}</main>`;
}

http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split('?')[0]);
  // "/" = board de todas las apps; la lista de todos los SVG queda en /todos
  if (url === '/') { res.writeHead(200, { 'Content-Type': TYPES['.html'], 'Cache-Control': 'no-store' }); return res.end(fs.readFileSync(path.join(__dirname, 'board.html'))); }
  if (url === '/todos') { res.writeHead(200, { 'Content-Type': TYPES['.html'], 'Cache-Control': 'no-store' }); return res.end(sheet()); }
  const file = path.join(ROOT, url);
  if (!file.startsWith(ROOT + path.sep) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); return res.end('404'); }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-store' });
  fs.createReadStream(file).pipe(res);
}).listen(PORT, '127.0.0.1', () => console.log(`Visor en http://localhost:${PORT}`));
