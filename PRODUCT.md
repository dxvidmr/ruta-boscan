# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Público principal: público culto general (lectores curiosos, visitantes de Barcelona, interesados en
literatura e historia) sin formación especializada, pero dispuesto a leer y escuchar con atención.
La web debe satisfacer también a especialistas (investigadores del Siglo de Oro e historia de
Barcelona, docentes y estudiantes), que buscarán las fuentes, las fechas y el grado de certeza de cada
afirmación. Se consulta tanto en ordenador como en el móvil.

## Product Purpose

Web documental interactiva sobre Juan Boscán y el ambiente cultural de la Barcelona de la primera
mitad del siglo XVI, alimentada por la investigación del grupo (proyecto BEYR). Varias narrativas
que se cruzan (ciudad, vida cortesana, mujeres del círculo de Boscán, impresores y libros, música,
vivienda, poesía) en lugar de un itinerario rígido. Éxito: que el visitante entienda y disfrute el
material histórico, y que la web quede como resultado estable de la investigación, ampliable después.

## Positioning

Un documental hecho de fuentes reales: facsímiles ampliables, vistas históricas, mapas, poemas
leídos y escuchados, entrevistas breves con los propios investigadores. Cada afirmación distingue lo
documentado, lo probable y lo comparable; cuando no se sabe cómo era un lugar se recurre a
comparaciones explicadas, nunca a reconstrucciones presentadas como exactas.

## Operating Context

- Formato principal: scrollytelling (mapa que se desplaza, panorámicas que se amplían, páginas de libro
  a pantalla completa), más una exploración libre de lugares y narrativas.
- Todos los textos explicativos podrán escucharse además de leerse; el audio es opcional y lleva
  transcripción.
- Fotografías y vídeos nuevos de Barcelona grabados por el autor (a menudo con móvil).
- Demo para la reunión de propuesta del 9-12-2026: un único recorrido en scroll (vista de 1563,
  Mediterráneo, calles sobre el plano de hacia 1806, _Obras_ de 1543 y el soneto «Dulce soñar»).

## Capabilities and Constraints

- Entrega: una sola carpeta estática que el departamento cuelga en un subdirectorio desconocido de su
  servidor. Debe funcionar sin configuración y durante años: nada externo en la versión final (ni CDN,
  ni fuentes remotas, ni servicios de mapas).
- Contenido editable en datos para poder corregir una fecha o añadir un documento y regenerar la web.
- Idiomas: castellano, catalán e inglés (por implementar; la demo está solo en castellano).
- Textos de la demo provisionales: no inventar datos históricos; lo dudoso se marca para revisión.

## Brand Commitments

- Niveles de certeza visibles en narración y pies: documentado / probable / comparable / ilustrativo.
- Toda imagen con autor, fecha, fuente y licencia; las fechas de mapas y las reformas de edificios
  se indican.
- El protagonismo es de las imágenes y los documentos; la interfaz se retira.

## Evidence on Hand

- Imágenes registradas en `src/lib/content/media.ts`: Wyngaerde 1563 (vista y dibujo), Braun y
  Hogenberg 1572, portada, privilegio y folio 1 de las _Obras_ de 1543 (Internet Archive, ejemplar de
  la Boston Public Library), Casa Gralla h. 1850 (MNAC).
- Propuesta completa en Notion («Boscán y la Barcelona del Renacimiento»).
- Pendientes, no fabricar: grabaciones de narración, poemas y entrevistas; fotos actuales de los
  lugares; música; transcripciones validadas por los investigadores.

## Product Principles

1. Rigor antes que espectáculo: ningún efecto puede sugerir más certeza de la que hay.
2. La fuente a la vista: cada imagen, cita y conexión lleva a su documento.
3. Leer o escuchar, a elección: nada imprescindible depende solo del audio o solo de la animación.
4. Pocas historias bien contadas mejor que muchas superficiales.
5. Durabilidad: archivos estáticos autosuficientes que sigan funcionando años después.

## Accessibility & Inclusion

WCAG 2.2 AA. Transcripción para todo audio, `prefers-reduced-motion` respetado en scroll y mapas,
lectura completa posible sin reproducir audio.
