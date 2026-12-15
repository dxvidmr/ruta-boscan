# Boscán y la Barcelona del Renacimiento

Web documental interactiva. SvelteKit exportado como sitio estático.

```sh
npm install
npm run dev                 # desarrollo
npm run build               # genera la carpeta build/ (la que se entrega)
npm run preview:subdir      # sirve build/ en http://localhost:4180/departamento/boscan/
```

La carpeta `build/` funciona colgada en cualquier subdirectorio de cualquier servidor web, sin
configuración. Ver `CLAUDE.md` para las decisiones técnicas y de diseño.

## El recorrido

Toda la web es un único scroll en la portada (`src/routes/+page.svelte`): la vista de Wyngaerde,
el mapa del Mediterráneo, la ciudad sobre el plano de hacia 1806 superpuesto al actual, el libro de
1543 y el soneto «Dulce soñar». El índice de la barra superior salta a cada sección dentro del
mismo scroll (`#barcelona`, `#mediterraneo`, `#ciudad`, `#libro`, `#soneto`); las secciones están
en `src/lib/content/secciones.ts` y cada una empieza en el paso que lleva su `ancla`.

El plano de 1806 se coloca sobre el mapa con las esquinas de `src/lib/content/planos.ts`. Para reajustarlas, en desarrollo (`npm run dev`) se abre `/alinear/`: se mueve el plano con el teclado o se marcan pares de puntos (plano → sitio actual) y se copian las esquinas que salen. En el build esa página queda vacía.

`FacsimileViewer` (visor libre de alta resolución) y `CompareSlider` (antes / ahora) no se usan
ahora mismo, pero se conservan para incorporarlos al recorrido.

### Idiomas de la demo

El selector de idioma está a la izquierda de «Índice» y también dentro del panel.
La elección se guarda en el navegador.
Para abrir directamente la versión catalana, se puede añadir `?lang=ca` a la URL de la
portada, antes del ancla si la hay (`?lang=ca#libro`). La interfaz se traduce en
`src/lib/i18n/interfaz.ts` y la narración en los archivos `src/lib/i18n/relato-*.ts`.
Las traducciones del recorrido usan las mismas claves, anclas y escenas.

### Añadir la grabación del poema

1. Guardar el audio como `static/media/audio/dulce-sonar.m4a` (sirve el formato del móvil).
2. Abrir `/?marcar#soneto`, reproducir y pulsar la barra espaciadora al empezar cada verso.
3. Copiar los tiempos que aparecen en `tiempos` de `src/lib/components/Soneto.svelte`.
