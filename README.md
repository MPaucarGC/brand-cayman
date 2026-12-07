# Marca Cayman

Logos, favicons e imágenes para compartir (OG) de Grupo Cayman y de cada una de sus apps. Aquí se crean también los logos de las apps nuevas.

Las reglas de la marca (colores, grosor de trazo, lienzo, versiones, tamaños mínimos) están en **[BRAND-SPEC.md](BRAND-SPEC.md)**. Si algo de este README no coincide con el spec, manda el spec.

## Qué archivo usar

Cada app tiene su carpeta: `Grupo Cayman/`, `Cotizador/`, `Crm/`, `Impulsa/`, `Core/`, `Credizs/`, `B2b/`, `Mototrack/`, `Certificados/` y `Chatbot/`.

| Necesito… | Archivo |
|---|---|
| Logo en la web o en un documento | `svg/{app}-imagotipo-color.svg` (fondo claro) o `-negativo.svg` (fondo oscuro) |
| Solo el ícono | `svg/{app}-isotipo-*.svg` |
| Solo el texto | `svg/{app}-logotipo-*.svg` |
| Una sola tinta (sellos, impresiones) | `svg/*-mono-blanco.svg` / `*-mono-negro.svg` |
| Favicon e íconos de la web app | todo `favicon/` (incluye `site.webmanifest`) |
| Vista previa al compartir un enlace | `og/og-{app}.png` (1200×630) |
| Foto de perfil del chatbot de WhatsApp | `Chatbot/chatbot-perfil-640.png` |

Tamaños mínimos en pantalla: imagotipo de 120 px de ancho, isotipo de 24 px. Por debajo, usa el favicon. Para HTML de favicon:

```html
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
```

## Ver todo

Necesitas Node 18 o superior y Microsoft Edge (se usa sin ventana para generar los PNG). No hay dependencias que instalar.

```powershell
node _trabajo/_tools/preview.js
```

Luego abre <http://localhost:4321/> para ver el board de todas las apps. En `/todos` está la lista de todos los SVG.

## Volver a generar

Los entregables se generan desde `_trabajo/`. No edites a mano los archivos de `svg/` ni `favicon/`: se sobrescriben.

```powershell
node _trabajo/_tools/build.js      # SVG de todas las apps (4 versiones por pieza)
node _trabajo/_tools/favicon.js    # favicons, desde PowerShell (Edge no funciona en Git Bash)
node _trabajo/_tools/chatbot.js    # foto de perfil del chatbot
```

## Estructura

```
{App}/                 entregables: svg/, favicon/, og/
BRAND-SPEC.md          reglas de la marca
_trabajo/
  _tools/              scripts, board, páginas de ideas
    og/                plantillas HTML de los OG (se capturan a 1200×630)
  {App}/_original/     fuentes de cada app: solo lo que leen build.js y los *-src.js (logos de partida y los *-linea.svg generados)
  tokens/              colores en CSS y JSON
```

## Agregar una app nueva

1. **Diseño.** Haz una página de ideas (copia `_trabajo/_tools/ideas-plantilla.html`) y elige el pictograma con el equipo. Sigue la regla de pictogramas del spec: el símbolo Cayman con halo y un pictograma que cubra la mayor parte del cuadro, con trazo de 1.9 en 48.
2. **Fuente.** Escribe `_trabajo/_tools/{app}-src.js`, por ejemplo copiando `credizs-src.js`. Debe generar `_trabajo/{App}/_original/isotipo-{app}-linea.svg`, `imagotipo-…` y `logotipo-…`. Córrelo con `node`.
3. **Caja.** Mide en el visor la caja de la tinta de cada pieza (`[x, y, ancho, alto]` en unidades del original). Agrega la app al arreglo `BRANDS` de `_trabajo/_tools/build.js` con esas cajas y corre `build.js`.
4. **Favicon.** Agrega la app a `BRANDS` en `_trabajo/_tools/favicon.js` y córrelo desde PowerShell.
5. **OG.** Copia una plantilla de `_trabajo/_tools/og/`, cambia el texto y el logo, y captúrala a `{App}/og/og-{app}.png`.
6. **Board y spec.** Agrega la app a `BRANDS` en `_trabajo/_tools/board.html` y una fila en la tabla del [BRAND-SPEC.md](BRAND-SPEC.md).
7. Revisa el board en <http://localhost:4321/> y haz commit de la carpeta de la app y de `_trabajo/`.

## Colores

| Token | Hex | Uso |
|---|---|---|
| `--cayman-green` | `#3AAA35` | Símbolo y palabra CAYMAN |
| `--cayman-green-dark` | `#006633` | Palabra superior y pictograma |
| `--cayman-bg-dark` | `#0D2A17` | Fondo de las versiones negativas y de los OG |

Están en `_trabajo/tokens/colors.css` y `colors.json`. La tipografía de UI es Nunito; en los logos, el texto va siempre convertido a trazos.
