// Fuente redibujada de Impulsa: barras rellenas (volumen, como el original) y tendencia + flecha abierta en línea (trazo 1.9). Ejecutar una vez.
const fs = require('fs'), dir = __dirname + '/../Impulsa/_original/';
const sw = 1.9;
const line = s => s
  // el trazo llega a la punta y la punta pasa de triángulo relleno a chevron abierto
  .replace(/M4.6,37.2 C16,32.6 30,23.8 40.2,9.6" fill="none" stroke="#006633" stroke-width="2.3"/, `M4.6,37.2 C16,32.6 30,23.8 42.4,6.5" fill="none" stroke="#006633" stroke-width="${sw}"`)
  .replace(/<path d="M36.81,8.15 L42.65,6.19 L42.66,12.35 Z" fill="#006633" stroke="#006633" stroke-width="1" stroke-linejoin="round"\/>/,
    `<path d="M36.81,8.15 L42.65,6.19 L42.66,12.35" fill="none" stroke="#006633" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>`);
for (const [src, dst] of [['isotipo-impulsa-color.svg', 'isotipo-impulsa-linea.svg'], ['imagotipo-impulsa-color.svg', 'imagotipo-impulsa-linea.svg']]) {
  const a = fs.readFileSync(dir + src, 'utf8'), b = line(a);
  if ((b.match(/stroke-width="1.9"/g) || []).length !== 2) throw new Error(src + ': no se reemplazaron la tendencia y la flecha');
  if ((b.match(/width="4.8" height="[\d.]+" rx="1.3" fill="#006633"/g) || []).length !== 4) throw new Error(src + ': faltan las 4 barras rellenas');
  fs.writeFileSync(dir + dst, b);
}
console.log('ok');
