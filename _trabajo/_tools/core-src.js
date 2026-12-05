// Fuente de Core: el globo ya es de línea, pero muy fino (≈0,7). Se lleva al trazo común (1.9, como Cotizador/CRM),
// se agranda el corte alrededor del símbolo y se pasan los colores de style= a atributos para que build.js los recoloree.
const fs = require('fs'), dir = __dirname + '/../Core/_original/';
const line = s => s
  .replace(/<!--[\s\S]*?-->/g, '')
  .replace(/style="[^"]*fill:(#[0-9a-f]{6})[^"]*"/gi, 'fill="$1"')   // path12 (letra) tenía el color solo en style
  .replace(/\s(style|id)="[^"]*"/g, m => / id="v4-gap"/.test(m) ? m : '')
  .replace(/stroke="#006633"\s+stroke-width="6.5"/, 'stroke="#006633" stroke-width="18.5"')   // globo: 18.5 × 0.10255 ≈ 1.9
  .replace(/stroke="#006633"\s+stroke-width="0.769126"/, 'stroke="#006633" stroke-width="1.9"') // aro exterior
  .replace(/stroke-width="16"/g, 'stroke-width="20"')                                         // corte ≈ 1 unidad
  // las líneas del globo terminan sobre el aro; con el recorte al círculo los remates redondos no sobresalen
  .replace(/<mask/, '<clipPath id="globe-clip"><circle cx="500" cy="225" r="217"/></clipPath><mask')
  .replace(/transform="rotate\(-18,500,225\)"/, 'transform="rotate(-18,500,225)" clip-path="url(#globe-clip)"');
for (const n of ['isotipo', 'imagotipo', 'logotipo']) {
  const out = line(fs.readFileSync(dir + `${n}-core-original.svg`, 'utf8'));
  if (/style=/.test(out)) throw new Error(n + ': quedó un style');
  if (n !== 'logotipo' && !(/stroke-width="18.5"/.test(out) && /stroke-width="1.9"/.test(out) && /clip-path="url\(#globe-clip\)"/.test(out))) throw new Error(n + ': no se engrosó o no se recortó');
  fs.writeFileSync(dir + `${n}-core-linea.svg`, out);
}
console.log('ok');
