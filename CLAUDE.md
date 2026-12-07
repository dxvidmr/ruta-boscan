# Boscán y la Barcelona del Renacimiento

Web documental interactiva (scrollytelling, mapas, facsímiles, audio) sobre Juan Boscán y la
Barcelona de la primera mitad del siglo XVI. La propuesta completa está en Notion
(«Boscán y la Barcelona del Renacimiento»).

## Restricción principal: carpeta estática autosuficiente

La entrega final es **una sola carpeta** (`build/`) que el departamento cuelga en un subdirectorio
desconocido de su servidor. Debe funcionar sin configurar nada y seguir funcionando años después.

- SvelteKit 3 + `adapter-static`, todo prerenderizado (`src/routes/+layout.ts`), `trailingSlash: 'always'`,
  `paths.relative: true`. No fijar `paths.base`.
- Enlaces internos siempre con `resolve()` y recursos de `static/` con `asset('ruta/sin/barra-inicial')`.
- **Nada externo en la versión final**: ni CDN, ni Google Fonts, ni servicios de mapas. Las fuentes van con
  `@fontsource`. Excepción temporal: el mapa de la demo usa teselas de OpenFreeMap; pasar a PMTiles local.
- Evitar `.mjs` servidos como archivo estático (Apache los sirve con MIME genérico): usar `.js`.
- Comprobar siempre con `npm run build && npm run preview:subdir` (sirve en `/departamento/boscan/`).
- Vercel solo para vistas previas (zero-config: por eso `adapter()` va sin opciones).

## Stack

- Estilos: CSS propio con tokens (`src/lib/styles/tokens.css`) + estilos por componente. Sin Tailwind.
- Scroll: Scrollama (`Scrolly.svelte`) + transiciones CSS / Svelte. GSAP solo si hace falta fijar o arrastrar escenas.
- Imágenes guiadas: `FocusImage.svelte` (encuadre x, y, zoom). Facsímil libre: OpenSeadragon.
- Mapa: MapLibre GL (worker servido desde `static/vendor`, copiado por `scripts/copy-vendor.js`).
- Alias de importación: `#lib/...` (imports de package.json). Los `.ts` se importan con extensión.

## Lenguaje visual (provisional, se irá fijando)

- Limpio, fluido, espaciado, minimal, sin sobrecarga de líneas: el protagonismo es de imágenes y recursos.
- Tipografías: EB Garamond (texto), Open Sans (rótulos, pies, interfaz), IM Fell English (`.antigua`)
  solo para momentos puntuales de «letra de imprenta antigua».
- Papel `--paper`, tinta `--ink` y un único acento, el rojo de rúbrica `--rubric`. Escenas de imagen en oscuro.
- Sin cejas (rótulos pequeños sobre los títulos) salvo que sean imprescindibles. Ver `DESIGN.md`.

## Rigor

- Toda imagen se registra en `src/lib/content/media.ts` con autor, fecha, fuente y licencia.
- Distinguir siempre lo documentado, lo probable y lo comparable (`Certeza.svelte`).
- Los textos visibles se escriben como definitivos: nada de «la demo», «podría», «más adelante» ni notas de
  producción. Prosa natural de divulgación, sin tics de escritura de IA (fórmulas «no solo… sino»,
  tríadas, dos puntos efectistas, frases de relleno).
- No inventar datos históricos: ante la duda, formular con cautela y dejar un comentario `// REVISAR:` en el
  código para los investigadores, nunca en el texto visible.
