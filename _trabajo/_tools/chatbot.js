// Foto de perfil del chatbot (WhatsApp): Chatbot/chatbot-mascota.svg renderizado a 640×640 PNG (WhatsApp lo recorta en círculo).
// Uso: node _trabajo/_tools/chatbot.js   (desde PowerShell, igual que favicon.js). El SVG sale de _trabajo/_tools/chatbot-svg.js.
const fs = require('fs'), path = require('path'), os = require('os'), { execFileSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..', '..');
const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const SRC = path.join(ROOT, 'Chatbot', 'chatbot-mascota.svg');
const OUT = path.join(ROOT, 'Chatbot', 'chatbot-perfil-640.png');

const url = f => 'file:///' + f.replace(/\\/g, '/').replace(/ /g, '%20');
const tmp = path.join(os.tmpdir(), 'cayman-chatbot.html');
fs.writeFileSync(tmp, `<!doctype html><style>*{margin:0}body{width:640px;height:640px;overflow:hidden}</style><img src="${url(SRC)}" width="640" height="640">`);
if (fs.existsSync(OUT)) fs.unlinkSync(OUT);
execFileSync(EDGE, ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--user-data-dir=${path.join(os.tmpdir(), 'cayman-edge')}`,
  '--allow-file-access-from-files', '--virtual-time-budget=10000', '--window-size=640,640', `--screenshot=${OUT}`, url(tmp)]);
if (!fs.existsSync(OUT)) throw new Error('Edge no generó la captura');
console.log(path.relative(ROOT, OUT), fs.statSync(OUT).size, 'B');
