// Arma la portada y la página de cada marca desde marcas/marcas.json. Rutas relativas: el sitio vive en /brand-cayman/ en GitHub Pages.
const COLORS = [
  ['--cayman-green', '#3AAA35', 'Verde Cayman', 'Símbolo y palabra CAYMAN'],
  ['--cayman-green-dark', '#006633', 'Verde oscuro', 'Palabra del producto y pictograma; theme-color'],
  ['--cayman-bg-dark', '#0D2A17', 'Fondo oscuro', 'Fondo de las versiones negativas y de los OG'],
  ['--cayman-white', '#FFFFFF', 'Blanco', 'Palabra del producto y pictograma en negativo'],
];
// [versión, fondo del recuadro, etiqueta]
const VERSIONS = [['color', 'light', 'Color'], ['negativo', 'dark', 'Negativo'], ['mono-negro', 'light', 'Mono negro'], ['mono-blanco', 'dark', 'Mono blanco']];
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)).join(', ');
const $ = s => document.querySelector(s);

async function copy(btn, text) {
  await navigator.clipboard.writeText(text);
  const t = btn.textContent;
  btn.textContent = 'Copiado'; btn.classList.add('done');
  setTimeout(() => { btn.textContent = t; btn.classList.remove('done'); }, 1400);
}

document.addEventListener('click', async e => {
  const b = e.target.closest('button[data-copy], button[data-copy-text], button[data-copy-url]');
  if (!b) return;
  if (b.dataset.copy) return copy(b, $(b.dataset.copy).textContent);
  if (b.dataset.copyText) return copy(b, b.dataset.copyText);
  copy(b, await (await fetch(b.dataset.copyUrl)).text());
});

(async () => {
  const marcas = await (await fetch('marcas/marcas.json')).json();

  if (document.body.dataset.page === 'index') {
    $('#apps').innerHTML = marcas.map(m => `<a class="app" href="app.html?m=${m.slug}">
      <img src="marcas/${m.slug}/svg/${m.slug}-isotipo-color.svg" alt=""><span><b>${m.nombre}</b><small>${m.descripcion}</small></span></a>`).join('');
    $('#swatches').innerHTML = COLORS.map(([token, hex, name, uso]) => `<div class="swatch">
      <div class="chip" style="background:${hex};${hex === '#FFFFFF' ? 'border-bottom:1px solid #e1e5df' : ''}"></div>
      <div><b>${name}</b><code>${hex}</code><code>rgb(${rgb(hex)})</code><code>var(${token})</code><small>${uso}</small><br>
      <button class="btn" data-copy-text="${hex}">Copiar hex</button></div></div>`).join('');
    return;
  }

  const m = marcas.find(x => x.slug === new URLSearchParams(location.search).get('m'));
  if (!m) { location.replace('./#marcas'); return; }
  const dir = `marcas/${m.slug}`, svg = (tipo, v) => `${dir}/svg/${m.slug}-${tipo}-${v}.svg`;
  document.title = `${m.nombre} · Marca Cayman`;
  for (const [rel, href, extra] of [['icon', `${dir}/favicon/favicon.svg`, 'image/svg+xml'], ['apple-touch-icon', `${dir}/favicon/apple-touch-icon.png`]])
    document.head.insertAdjacentHTML('beforeend', `<link rel="${rel}" href="${href}"${extra ? ` type="${extra}"` : ''}>`);

  $('#hero-logo').innerHTML = `<img class="logo" src="${svg('imagotipo', 'negativo')}" alt="${m.manifest}">`;
  $('#desc').textContent = m.descripcion;
  $('#picto').textContent = `Pictograma: ${m.pictograma}. Usa la versión color sobre fondos claros y la negativa sobre fondos oscuros; las mono, para una sola tinta.`;

  for (const tipo of ['isotipo', 'imagotipo', 'logotipo'])
    $('#' + tipo).innerHTML = VERSIONS.map(([v, bg, label]) => `<div class="tile">
      <div class="art bg-${bg}"><img src="${svg(tipo, v)}" alt="${m.nombre} ${tipo} ${label}"></div>
      <div class="bar"><span>${label}</span><button class="btn" data-copy-url="${svg(tipo, v)}">Copiar</button>
      <a class="btn" href="${svg(tipo, v)}" download>Descargar</a></div></div>`).join('');

  $('#fav').innerHTML = [['favicon-16.png', 16], ['favicon-32.png', 32], ['favicon-48.png', 48], ['favicon.svg', 48],
    ['apple-touch-icon.png', 90, 'apple-touch-icon.png · 180'], ['icon-192.png', 96, 'icon-192.png · maskable'], ['icon-512.png', 128, 'icon-512.png · maskable'],
    ['favicon.ico', 0], ['site.webmanifest', 0]]
    .map(([f, w, label]) => `<figure>${w ? `<img src="${dir}/favicon/${f}" width="${w}" height="${w}" alt="">` : ''}<a href="${dir}/favicon/${f}" download>${label || f}</a></figure>`).join('');

  const og = `${dir}/og/og-${m.slug}.png`;
  $('#og-img').innerHTML = `<a href="${og}" download><img src="${og}" alt="Imagen OG de ${m.nombre}" width="1200" height="630"></a>`;
  const site = m.url ? `https://${m.url}` : 'https://tu-dominio';
  $('#og-snippet').textContent = `<meta property="og:title" content="${m.manifest}">\n<meta property="og:image" content="${site}/og-${m.slug}.png">\n` +
    `<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n<meta name="twitter:card" content="summary_large_image">`;
})();
