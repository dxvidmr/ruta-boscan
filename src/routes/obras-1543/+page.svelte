<script lang="ts">
	import MuestraChrome from '#lib/components/MuestraChrome.svelte';
	import MuestraIntro from '#lib/components/MuestraIntro.svelte';
	import GuidedScene, { type Paso } from '#lib/components/GuidedScene.svelte';
	import FacsimileViewer from '#lib/components/FacsimileViewer.svelte';
	import { getMedia } from '#lib/content/media.ts';

	const pasos: Paso[] = [
		{
			imagen: 'portada1543',
			focus: { x: 0.5, y: 0.5, z: 1 },
			titulo: 'Barcelona, 1543',
			texto: 'Boscán murió en 1542 sin ver el libro impreso. Garcilaso había muerto en 1536.'
		},
		{
			imagen: 'portada1543',
			focus: { x: 0.5, y: 0.23, z: 2.4 },
			titulo: 'El título',
			cita: 'Las obras de Boscán y algunas de Garcilasso de la Vega repartidas en quatro libros',
			texto:
				'El título está impreso en rojo y negro. Para imprimir a dos tintas había que pasar cada pliego dos veces por la prensa. El nombre de Garcilaso va detrás del de Boscán.'
		},
		{
			imagen: 'portada1543',
			focus: { x: 0.5, y: 0.5, z: 1.9 },
			titulo: 'Las armas imperiales',
			texto:
				'En el centro, el escudo de Carlos V entre las columnas de Hércules, con el lema Plus Ultra repartido a los dos lados.'
		},
		{
			imagen: 'portada1543',
			focus: { x: 0.5, y: 0.745, z: 3 },
			titulo: 'Con privilegio',
			cita: 'Cum privilegio imperiali',
			texto: 'Con el privilegio imperial, nadie más podía imprimir el libro durante un tiempo.'
		},
		{
			imagen: 'portada1543',
			focus: { x: 0.5, y: 0.905, z: 2.4 },
			titulo: 'El impresor',
			cita: 'Carles Amorós',
			texto:
				// REVISAR: papel de Joan Bages en el convenio
				'Al pie figura el impresor. El 27 de marzo de 1542, meses antes de la muerte de Boscán, Joan Bages y los impresores Carles y Joan Amorós firmaron un convenio para hacer la edición.',
			certeza: 'documentado'
		},
		{
			imagen: 'portada1543',
			focus: { x: 0.14, y: 0.55, z: 2.8 },
			titulo: 'La orla',
			texto:
				'La orla se compone de tacos de madera grabados con jarrones, follajes y grutescos. Los talleres guardaban estos tacos y los volvían a usar en otras portadas.'
		},
		{
			imagen: 'privilegio1543',
			focus: { x: 0.5, y: 0.45, z: 1 },
			titulo: 'El privilegio',
			texto:
				'El privilegio real, fechado en Madrid el 18 de febrero de 1543, se imprimió al comienzo del libro.',
			certeza: 'documentado'
		},
		{
			imagen: 'privilegio1543',
			focus: { x: 0.1, y: 0.09, z: 4.5 },
			titulo: 'La voz del emperador',
			cita: 'Nos don Carlos…',
			texto:
				'Empieza con una gran inicial grabada. El documento está redactado en nombre del emperador.'
		},
		{
			imagen: 'privilegio1543',
			focus: { x: 0.45, y: 0.48, z: 2.6 },
			titulo: 'Ana Girón de Rebolledo',
			cita: 'por parte de vos doña Anna Girón de Rebolledo, viuda del quondam Juan Boscán, caballero de Barcelona',
			texto:
				'El privilegio lo pidió la viuda del poeta, Ana Girón de Rebolledo, para publicar la obra de su marido.',
			certeza: 'documentado'
		},
		{
			imagen: 'privilegio1543',
			focus: { x: 0.5, y: 0.62, z: 2.2 },
			titulo: 'El contenido del libro',
			cita: 'dos sonetos a la muerte de Garcilasso',
			texto:
				'El privilegio describe el contenido del volumen. Menciona una sátira, églogas, canciones, epístolas y sonetos, dos de ellos a la muerte de Garcilaso.'
		}
	];

	const paginas = [getMedia('portada1543'), getMedia('privilegio1543'), getMedia('folio1')];
	let visor = $state(false);
</script>

<MuestraChrome slug="obras-1543">
	<MuestraIntro titulo="Un libro de 1543">
		En 1543 se imprimió en Barcelona el libro que reunía los poemas de Boscán y los de su amigo
		Garcilaso de la Vega: <em>Las obras de Boscán y algunas de Garcilaso de la Vega</em>.
	</MuestraIntro>

	<GuidedScene {pasos} align="right" />

	<section class="explorar">
		<h2>Recorrer el ejemplar</h2>
		<p>
			El visor muestra en alta resolución la portada, el privilegio y el primer folio del ejemplar
			de la Boston Public Library.
		</p>
		<button onclick={() => (visor = true)}>Abrir el facsímil</button>
	</section>
</MuestraChrome>

<FacsimileViewer {paginas} bind:open={visor} />

<style>
	.explorar {
		display: grid;
		justify-items: start;
		gap: var(--space-s);
		max-width: var(--measure);
		margin-inline: auto;
		padding: var(--space-3xl) var(--gutter) var(--space-xl);
	}

	h2 {
		font-size: var(--text-2xl);
	}

	button {
		margin-top: var(--space-xs);
		padding: var(--space-xs) var(--space-m);
		border: 0;
		border-radius: 999px;
		background: var(--ink);
		color: var(--paper);
		font-family: var(--font-sans);
		font-size: var(--text-sm);
		letter-spacing: 0.02em;
		cursor: pointer;
		transition: background var(--duration-fast) var(--ease-out);
	}

	button:hover {
		background: var(--rubric);
	}
</style>
