# Sistema de marca — Grupo Cayman

Especificación acordada el 2026-12-04. Base: **Grupo Cayman**. Todas las demás marcas derivan de ella.

## 1. Marcas del sistema

| Marca | Patrón | Pictograma (isotipo) | Notas |
|---|---|---|---|
| Grupo Cayman | GRUPO / CAYMAN | Símbolo Cayman solo | Base |
| Impulsa+ | IMPULSA+ / CAYMAN | Gráfica de barras + flecha | Se mantiene el "+" (excepción). Barras rellenas (volumen) + tendencia y flecha abierta en línea |
| Cotizador | COTIZADOR / CAYMAN | Etiqueta colgada de la punta del símbolo | Etiqueta rellena con renglones + 2.ª etiqueta en línea detrás + 2 destellos; símbolo de Grupo al 82 % |
| CRM | CRM / CAYMAN | Agenda de contactos + diálogo | Agenda rellena inclinada (anillos y renglones calados, pestañas) + burbuja en línea + 2 destellos; símbolo de Grupo al 82 % |
| Core | CORE / CAYMAN | Globo | Ya era de línea: se llevó al trazo común |
| Credizs | Wordmark propio "C-Cayman + REDIZS" | La "C" Cayman | Excepción: se conserva su diseño (versión cayman-c). Imagotipo sin cambios (aprobado). Isotipo propio: símbolo al 80% con la flecha del imagotipo calzada sobre su arco, apoyado sobre un escudo relleno con candado calado, y destellos. Logotipo: el imagotipo con una "C" dibujada (arco grueso del tamaño de la R) en lugar del símbolo y sin la flecha |
| B2B Cayman | B2B / CAYMAN | Pirámide de cajas detrás del símbolo (venta mayorista: cadenas y concesionarios) | 3 cajas rellenas con cinta y etiqueta caladas, justo detrás del símbolo de Grupo al 100 % (en una sola tinta). "B2B" dibujada en trazo (2.89, como la M de CRM) sobre el isologo de CRM |
| MotoTrack Cayman | MOTOTRACK / CAYMAN | Furgón de reparto | Registra las entregas que genera B2B: por chofer, recojo en el mismo almacén o servicio técnico. Furgón relleno con caja y ventana caladas, ruedas macizas dentro de arcos recortados (1.4 de aire) y líneas de velocidad en línea; símbolo de Grupo al 82 %. "MOTOTRACK" justificada al ancho de CAYMAN como COTIZADOR (K dibujada en trazo) |
| Certificados Cayman | CERTIFICADOS / CAYMAN | Carpeta de certificados | Crea y recupera los certificados de montaje y ensamblaje de todas las unidades. Carpeta rellena con un check calado y una hoja en línea asomando detrás; símbolo de Grupo al 82 %. "CERTIFICADOS" justificada al ancho de CAYMAN (12 letras, separación 5.5; E y F dibujadas en trazo, S de IMPULSA) |
| Chatbot | — (no lleva logo) | — | Solo foto de perfil de WhatsApp con mascota |

## 2. Colores (iguales para todas las marcas)

| Token | Hex | Uso |
|---|---|---|
| `--cayman-green` | `#3AAA35` | Símbolo, palabra CAYMAN |
| `--cayman-green-dark` | `#006633` | Palabra superior (producto), pictograma en versión color |
| `--cayman-bg-dark` | `#0D2A17` | Fondo de versiones negativas y OG |
| `--white` | `#FFFFFF` | Palabra superior y pictograma en negativo |

Prohibido: `#00652E` (Cotizador), `#6FB880` y `#A8D5B0` (CRM). Se reemplazan por los tokens.

## 3. Tipos de logo (arquitectura)

- **Isotipo:** solo el símbolo (+ pictograma del producto).
- **Logotipo:** solo el texto (PRODUCTO / CAYMAN).
- **Imagotipo:** isotipo + logotipo horizontal. Reemplaza al nombre "isologo".
- **Favicon:** isotipo simplificado para 16–32 px.
- **OG:** imagen al compartir un enlace, plantilla común.

## 4. Regla de pictogramas

- Contornos y marcos en **línea**, con el mismo grosor de trazo que el símbolo Cayman (1.9 en 48). Las piezas que son volumen (barras, toldos) pueden ir **rellenas**; se pueden mezclar en un mismo pictograma.
- Color: `#006633` en la versión color, `#FFFFFF` en negativo. El símbolo siempre en `#3AAA35`.
- Siempre corte (halo) alrededor del símbolo. Sin colores extra.
- El pictograma + símbolo debe cubrir la mayor parte del cuadrado del isotipo (como Core e Impulsa+): nada de símbolo con un objeto chico al lado. El símbolo puede reducirse un poco (Cotizador: 82 %) si el pictograma lo pide.
- Debe leerse a 32 px. Si no se lee, el favicon usa solo el símbolo Cayman.

## 5. Versiones de color por pieza

`color` (fondo claro) · `negativo` (fondo `#0D2A17`) · `mono-blanco` · `mono-negro`

## 6. Lienzo y medidas

- viewBox desde `0 0`, sin margen extra, **48 de alto** para logotipo e imagotipo. Isotipo en **48×48**.
- Espacio libre mínimo alrededor: la altura de la "C" de CAYMAN.
- Tamaños mínimos en pantalla: imagotipo 120 px de ancho, isotipo 24 px. Por debajo se usa el favicon.

## 7. Formatos y entregables por marca

```
marcas/{slug}/   (grupo-cayman, cotizador, crm, impulsa, core, credizs, b2b, mototrack, certificados; chatbot solo con su SVG y la foto de perfil)
  svg/      {slug}-{tipo}-{version}.svg   (isotipo, logotipo, imagotipo × 4 versiones)
  favicon/  favicon.ico, favicon.svg, 16, 32, 48, 180 (apple-touch), 192, 512 .png, site.webmanifest
  og/       og-{slug}.png  1200×630
```

- Los SVG de `marcas/` son la fuente final: no se generan desde otra versión.
- SVG optimizado: sin metadatos c2pa ni de Inkscape, coordenadas redondeadas, menos de 10 KB cuando sea posible.
- Sin PDF ni EPS (uso solo web).
- `favicon.svg` cambia el pictograma a blanco en modo oscuro (`prefers-color-scheme`), porque `#006633` no se ve en pestañas oscuras.
- Favicon 16/32/48 e `.ico` transparentes. `apple-touch-icon` (isotipo al 75%) e `icon-192/512` (al 60%, zona segura "maskable") sobre fondo blanco. `theme_color` `#006633`.
- Favicon: `node herramientas/favicon.js [slug]` (desde PowerShell) lo genera desde `{slug}-isotipo-color.svg`.
- Tokens compartidos: `tokens/colors.css` + `tokens/colors.json`.

## 8. OG (plantilla común)

1200×630, fondo `#0D2A17` con degradado, imagotipo en negativo arriba a la izquierda, titular en blanco con la 2.ª línea en `#3AAA35`, subtítulo, botón con la URL `{producto}.grupocayman.pe`, y la tarjeta de UI del producto a la derecha. Plantilla: `herramientas/og/og-plantilla.html` (ejemplo de Core).
Las URL de B2B, MotoTrack y Certificados son supuestas hasta que existan los dominios.

## 9. Chatbot (WhatsApp)

- Foto de perfil 640×640, que WhatsApp recorta en círculo: `marcas/chatbot/chatbot-perfil-640.png`.
- Mascota en SVG plano, sin sello Cayman: `marcas/chatbot/chatbot-mascota.svg`.

## 10. Tipografía

- **Nunito** (Google Fonts, licencia OFL) para la UI de todos los sistemas y para los textos de los OG.
- Pesos: 400 (texto), 600 (etiquetas y botones), 800 (titulares).
- En los logos el texto va siempre convertido a trazos: nunca se escribe con fuente en vivo.
