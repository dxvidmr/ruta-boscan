---
name: Boscán y la Barcelona del Renacimiento
description: Web documental sobre Juan Boscán y la Barcelona del siglo XVI, contada con fuentes reales
colors:
  paper: '#f6f3ec'
  paper-deep: '#ece6da'
  ink: '#1d1b18'
  ink-soft: '#57524a'
  ink-faint: '#8c867b'
  rubric: '#9b2f1f'
  night: '#12110f'
  night-ink: '#ece7dd'
  night-ink-soft: '#a9a296'
typography:
  display:
    fontFamily: 'EB Garamond Variable, EB Garamond, Garamond, Times New Roman, serif'
    fontSize: 'clamp(2.5rem, 1.8rem + 3.2vw, 5rem)'
    fontWeight: 400
    lineHeight: 1.1
  headline:
    fontFamily: 'EB Garamond Variable, EB Garamond, Garamond, Times New Roman, serif'
    fontSize: 'clamp(2rem, 1.6rem + 1.8vw, 3.25rem)'
    fontWeight: 400
    lineHeight: 1.1
  title:
    fontFamily: 'EB Garamond Variable, EB Garamond, Garamond, Times New Roman, serif'
    fontSize: 'clamp(1.5rem, 1.3rem + 0.9vw, 2.125rem)'
    fontWeight: 400
    lineHeight: 1.1
  body:
    fontFamily: 'EB Garamond Variable, EB Garamond, Garamond, Times New Roman, serif'
    fontSize: 'clamp(1.0625rem, 1rem + 0.3vw, 1.25rem)'
    fontWeight: 400
    lineHeight: 1.6
  caption:
    fontFamily: 'Open Sans Variable, Open Sans, system-ui, sans-serif'
    fontSize: 'clamp(0.875rem, 0.85rem + 0.12vw, 0.9375rem)'
    fontWeight: 400
    lineHeight: 1.3
  label:
    fontFamily: 'Open Sans Variable, Open Sans, system-ui, sans-serif'
    fontSize: 'clamp(0.75rem, 0.73rem + 0.1vw, 0.8125rem)'
    fontWeight: 500
    letterSpacing: '0.12em'
  antigua:
    fontFamily: 'IM Fell English, EB Garamond, serif'
    fontWeight: 400
rounded:
  pill: '999px'
  dot: '50%'
spacing:
  3xs: 'clamp(0.25rem, 0.23rem + 0.1vw, 0.3125rem)'
  2xs: 'clamp(0.5rem, 0.47rem + 0.15vw, 0.625rem)'
  xs: 'clamp(0.75rem, 0.7rem + 0.25vw, 0.9375rem)'
  s: 'clamp(1rem, 0.93rem + 0.35vw, 1.25rem)'
  m: 'clamp(1.5rem, 1.4rem + 0.5vw, 1.875rem)'
  l: 'clamp(2rem, 1.85rem + 0.7vw, 2.5rem)'
  xl: 'clamp(3rem, 2.8rem + 1vw, 3.75rem)'
  2xl: 'clamp(4rem, 3.7rem + 1.4vw, 5rem)'
  3xl: 'clamp(6rem, 5.5rem + 2.2vw, 7.5rem)'
  section: 'clamp(8rem, 6rem + 10vw, 16rem)'
components:
  button-primary:
    backgroundColor: '{colors.ink}'
    textColor: '{colors.paper}'
    typography: '{typography.caption}'
    rounded: '{rounded.pill}'
    padding: '0.75rem 1.5rem'
  button-primary-hover:
    backgroundColor: '{colors.rubric}'
    textColor: '{colors.paper}'
  button-night:
    textColor: '{colors.night-ink}'
    typography: '{typography.caption}'
    rounded: '{rounded.pill}'
    height: '2.75rem'
  certeza-badge:
    textColor: '{colors.ink-soft}'
    typography: '{typography.label}'
---

# Design System: Boscán y la Barcelona del Renacimiento

## Overview

**Creative North Star: "La sala de exposición"**

La web se comporta como una sala de museo contemporáneo: paredes neutras de papel, la luz puesta
sobre la pieza y cartelas discretas al lado. Las protagonistas son las fuentes (la panorámica de
Wyngaerde, la portada de 1543, la fotografía de la Casa Gralla, el poema leído en voz alta) y la
interfaz se retira hasta que hace falta. Cuando una pieza entra en escena, la sala se oscurece: la
imagen a sangre sobre fondo de noche, como una vitrina iluminada.

La densidad es baja y el ritmo pausado: mucho aire entre secciones, una columna de lectura estrecha,
textos breves junto a la imagen. La tipografía es de libro (EB Garamond) y los rótulos de cartela
(Open Sans pequeña y espaciada). Un solo acento, el rojo de rúbrica, que marca lo activo, lo
documentado y el foco.

Se rechaza expresamente el pastiche medieval (pergaminos, bordes quemados, góticas, ornamento de
fantasía histórica), la estética de web turística (tarjetas de atracciones, iconos de colores), la
plantilla SaaS (degradados, tarjetas con sombra, hero genérico) y el portal institucional (cabeceras
con logos, menús densos).

**Key Characteristics:**

- Papel y tinta con un único acento rojo de rúbrica.
- Escenas de imagen en oscuro; texto en claro.
- Sin líneas, cajas ni sombras decorativas; el espacio separa.
- Rótulos tipo cartela: sans pequeña, versalitas espaciadas.
- La certeza de cada afirmación siempre visible.

## Colors

Una paleta de sala: papel cálido, tinta casi negra, una tinta roja de rúbrica y una noche para las vitrinas.

### Primary

- **Rojo de rúbrica** (#9b2f1f): el único acento, como el rojo de las rúbricas impresas. Marca el
  estado activo (marcador del mapa, verso que suena), el nivel «documentado», el hover de enlaces y
  botones, el foco de teclado y la selección de texto.

### Neutral

- **Papel** (#f6f3ec): fondo de las partes de lectura.
- **Papel hondo** (#ece6da): superficies apenas diferenciadas (agua del mapa, fondos secundarios).
- **Tinta** (#1d1b18): texto principal y botón primario.
- **Tinta suave** (#57524a): rótulos, pies, metadatos.
- **Tinta tenue** (#8c867b): texto en reposo (versos no activos), información terciaria.
- **Noche** (#12110f): fondo de las escenas de imagen, visor y vitrinas.
- **Tinta de noche** (#ece7dd) y **tinta de noche suave** (#a9a296): texto sobre noche.
- **Filete**: tinta al 12 % (`color-mix`), solo cuando una separación es imprescindible.

### Named Rules

**The One Ink Rule.** El rojo de rúbrica es el único color con tono. No se añaden segundos acentos:
la jerarquía se hace con tinta, tamaño y espacio.

**The Vitrine Rule.** Una imagen protagonista va sobre noche, a sangre; el papel es para leer.

## Typography

**Display Font:** EB Garamond Variable (con Garamond, Times New Roman)
**Body Font:** EB Garamond Variable
**Label/Mono Font:** Open Sans Variable (con system-ui)
**Antigua:** IM Fell English, solo para momentos puntuales

**Character:** Un Garamond de libro para todo lo que se lee y una sans neutra para todo lo que se
rotula, como texto de catálogo y cartela de sala.

### Hierarchy

- **Display** (400, 2.5–5rem fluido, 1.1): títulos de portada y de muestra.
- **Headline** (400, 2–3.25rem, 1.1): aperturas de sección, «siguiente muestra».
- **Title** (400, 1.5–2.125rem, 1.1): títulos de paso en el scrollytelling; poema.
- **Body** (400, 1.0625–1.25rem, 1.6): texto corrido, columna máxima de 36rem.
- **Caption** (Open Sans 400, 0.875–0.9375rem, 1.3): pies de imagen, créditos, controles.
- **Label** (Open Sans 500, 0.75–0.8125rem, tracking 0.12em, mayúsculas): cabecera, nivel de
  certeza y etiquetas del comparador. Nunca como ceja sobre un título.

### Named Rules

**The Cartela Rule.** Lo que rotula, numera o acredita va en la sans pequeña; lo que se lee, en Garamond. Nunca al revés.

**The No Eyebrow Rule.** Nada de rótulos pequeños encima de los títulos («Una web documental», «Muestra III», «Visor libre»): el título se sostiene solo. Un rótulo sobre un título solo se admite si da información que el lector necesita y que no está en el título.

**The Rare Antigua Rule.** IM Fell English solo para citas de época o una portadilla; nunca para
interfaz, texto corrido ni más de un momento por pantalla.

## Layout

Columna de lectura de 36rem (`--measure`), columna ancha de 60rem y margen lateral fluido
(1.25rem–4rem). Espaciado fluido de 3xs a 3xl, y separación entre secciones muy amplia (8–16rem)
para que cada pieza respire. El scrollytelling usa un gráfico fijo a pantalla completa con pasos de
texto que suben por encima, alineados a izquierda o derecha; en anchos superiores a 800px el encuadre
de la imagen se desplaza para que el detalle no quede bajo el texto. En móvil todo pasa a una columna
y la cabecera muestra solo el título.

## Elevation & Depth

Plano. La profundidad la dan el contraste papel/noche y la propia imagen, no las sombras. Hay dos
sombras funcionales, siempre difusas y sin borde.

### Shadow Vocabulary

- **Tarjeta de paso** (`box-shadow: 0 1.5rem 3rem -1.5rem rgb(0 0 0 / 0.35)`): separa el texto del
  scrollytelling de la imagen que pasa por debajo.
- **Tirador** (`box-shadow: 0 0.5rem 1.5rem -0.5rem rgb(0 0 0 / 0.4)`): el control del comparador
  antes/ahora, para leerse sobre cualquier fotografía.

### Named Rules

**The Flat Wall Rule.** Las superficies son planas; una sombra solo existe si separa texto legible
de una imagen en movimiento.

## Shapes

Formas mínimas: rectángulos sin redondear para imágenes y bloques; píldora (999px) solo para
botones; círculo para puntos (certeza, marcadores del mapa, tirador). Sin bordes: donde hace falta
contorno, un anillo interior de 1.5–2px.

## Components

### Buttons

- **Shape:** píldora (999px), sin borde.
- **Primary:** fondo tinta, texto papel, Open Sans pequeña, padding de 0.75rem por 1.5rem.
- **Hover / Focus:** el fondo pasa a rojo de rúbrica en 200ms; foco con contorno rúbrica de 2px y
  separación de 3px.
- **Night:** sobre noche (visor), fondo blanco al 8 %, altura táctil de 2.75rem.

### Certeza (signature)

Marca discreta con punto y rótulo: **documentado** punto rojo lleno, **probable** anillo rojo,
**por comparación** e **ilustrativo** anillo del color del texto. Acompaña textos y pies; nunca falta
en una afirmación histórica de la narración.

### Navigation

Cabecera fija mínima en rótulo: a la izquierda el título del proyecto, que lleva al principio; a
la derecha «Índice», que abre un panel lateral sobre papel con las secciones del recorrido y marca
en rúbrica la que se está leyendo. La web es un único scroll y no empieza con un menú: el índice
solo salta a cada sección dentro de él. La cabecera lleva detrás una franja de noche
desenfocada que se desvanece hacia abajo, sin borde, para leerse sobre imagen y sobre el mapa claro.

La portada es solo el título sobre la vista de Wyngaerde y un ratón con la rueda en movimiento. Al
bajar, título y sombra se desvanecen siguiendo el scroll mientras sube la primera tarjeta. La sombra
va en la capa fija del fondo y no se desplaza, para que no se le vea el corte.

### Crédito

Línea de cartela bajo cada imagen: título, autor, fecha, fuente enlazada y licencia, en caption.

## Do's and Don'ts

### Do:

- **Do** tomar todo valor de `src/lib/styles/tokens.css`; los componentes no inventan colores ni medidas.
- **Do** poner la imagen protagonista sobre noche (#12110f) y el texto de lectura sobre papel (#f6f3ec).
- **Do** acompañar cada imagen de su crédito y cada afirmación dudosa de su nivel de certeza.
- **Do** respetar `prefers-reduced-motion`: las duraciones del sistema pasan a 0.
- **Do** separar con espacio antes que con líneas.

### Don't:

- **Don't** usar pastiche medieval: pergaminos, bordes quemados, letras góticas, ornamentos de fantasía histórica.
- **Don't** usar lenguaje de web turística: tarjetas de atracciones, iconos de colores, estética de guía comercial.
- **Don't** usar recursos de plantilla SaaS: degradados, tarjetas con sombra, botones grandes redondeados, hero genérico.
- **Don't** dar aspecto de portal institucional: cabeceras con logos, menús densos.
- **Don't** añadir un segundo color de acento ni usar el rojo de rúbrica como fondo de grandes superficies.
- **Don't** usar IM Fell English en interfaz o en texto corrido.
- **Don't** poner cejas (rótulos en versalitas) encima de los títulos salvo que sean imprescindibles.
