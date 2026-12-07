# Marca Cayman

Logos, favicons e imágenes para compartir (OG) de Grupo Cayman y de cada una de sus apps, más los colores y la tipografía. Se publica con GitHub Pages: la página de cada app muestra su branding completo para descargar.

Las reglas de la marca están en **[BRAND-SPEC.md](BRAND-SPEC.md)**. Si algo de este README no coincide con el spec, manda el spec.

## Qué archivo usar

Cada marca tiene su carpeta en `marcas/{slug}/`: `grupo-cayman`, `cotizador`, `crm`, `impulsa`, `core`, `credizs`, `b2b`, `mototrack`, `certificados` y `chatbot`.

| Necesito… | Archivo |
|---|---|
| Logo en la web o en un documento | `svg/{slug}-imagotipo-color.svg` (fondo claro) o `-negativo.svg` (fondo oscuro) |
| Solo el ícono | `svg/{slug}-isotipo-*.svg` |
| Solo el texto | `svg/{slug}-logotipo-*.svg` |
| Una sola tinta (sellos, impresiones) | `svg/*-mono-blanco.svg` / `*-mono-negro.svg` |
| Favicon e íconos de la web app | toda la carpeta `favicon/` (incluye `site.webmanifest`) |
| Vista previa al compartir un enlace | `og/og-{slug}.png` (1200×630) |
| Foto de perfil del chatbot de WhatsApp | `marcas/chatbot/chatbot-perfil-640.png` |
| Colores en CSS o JSON | `tokens/colors.css`, `tokens/colors.json` |

Tamaños mínimos en pantalla: imagotipo de 120 px de ancho, isotipo de 24 px. Por debajo, usa el favicon.

## Ver el sitio en local

Necesitas Node 18 o superior. No hay dependencias.

```powershell
node herramientas/servidor.js
```

Abre <http://localhost:4321/>. Es el mismo sitio que se publica en Pages (`index.html`, `app.html?m={slug}`).

## Estructura

```
index.html, app.html     sitio (portada y página de cada marca)
assets/                  CSS y JS del sitio
marcas/marcas.json       lista de marcas: la leen el sitio y favicon.js
marcas/{slug}/           svg/, favicon/, og/
tokens/                  colores y fuente en CSS y JSON
herramientas/
  servidor.js            visor local
  favicon.js             paquete de favicon desde el isotipo color
  ideas-plantilla.html   explorar pictogramas de una app nueva
  og/og-plantilla.html   plantilla de OG 1200×630
```

Los SVG de `marcas/` son la fuente final. El trabajo previo (logos originales y scripts por app) quedó en el tag `archivo-trabajo`.

## Agregar una app nueva

1. **Diseño.** Copia `herramientas/ideas-plantilla.html`, ábrela en el visor y explora el pictograma con el equipo. Sigue la regla de pictogramas del spec (§4).
2. **SVG.** Dibuja las piezas y exporta las 12 a `marcas/{slug}/svg/` con el nombre `{slug}-{isotipo|logotipo|imagotipo}-{color|negativo|mono-blanco|mono-negro}.svg`, con el lienzo y los colores del spec (§2, §5 y §6).
3. **Lista.** Agrega la marca a `marcas/marcas.json`.
4. **Favicon.** Desde PowerShell (usa Microsoft Edge sin ventana):

   ```powershell
   node herramientas/favicon.js {slug}
   ```

5. **OG.** Copia `herramientas/og/og-plantilla.html`, cambia logo y textos, y captúrala a `marcas/{slug}/og/og-{slug}.png` (1200×630).
6. **Spec.** Agrega una fila a la tabla del [BRAND-SPEC.md](BRAND-SPEC.md), revisa la página de la app en el visor y haz commit.

## Publicar

GitHub Pages desde la rama `main`, carpeta `/` (raíz). El archivo `.nojekyll` evita que Pages procese el sitio con Jekyll.
