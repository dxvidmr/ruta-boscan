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

## Recorridos

La portada abre directamente el primer recorrido; cada uno termina en «Siguiente» y el índice
está siempre en la barra superior. El orden está en `src/lib/content/muestras.ts`.

| Ruta            | Recurso                                                              |
| --------------- | -------------------------------------------------------------------- |
| `/`             | Panorámica de Barcelona, facsímil de 1543 y vista histórica de Nápoles |
| `/lugares/`     | Mapa vinculado al scroll                                             |
| `/obras-1543/`  | Facsímil ampliable: portada y privilegio de las _Obras_ de 1543      |
| `/casa-gralla/` | Comparación antes / ahora                                            |
| `/poema/`       | Texto con audio sincronizado, junto a su página de 1543              |

### Añadir la grabación del poema

1. Guardar el audio como `static/media/audio/dulce-sonar.m4a` (sirve el formato del móvil).
2. Abrir `/poema/?marcar`, reproducir y pulsar la barra espaciadora al empezar cada verso.
3. Copiar los tiempos que aparecen en `tiempos` de `src/routes/poema/+page.svelte`.
