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
			texto:
				'Un año después de la muerte de Boscán, un taller barcelonés publicó sus poemas junto con los de su amigo Garcilaso de la Vega, fallecido en 1536. El libro conserva huellas de las decisiones editoriales y del trabajo de quienes lo hicieron posible.'
		},
		{
			imagen: 'portada1543',
			focus: { x: 0.5, y: 0.23, z: 2.4 },
			titulo: 'El título',
			cita: 'Las obras de Boscán y algunas de Garcilasso de la Vega repartidas en quatro libros',
			texto:
				'Rojo y negro: la impresión a dos tintas obligaba a pasar el pliego dos veces por la prensa. El nombre de Garcilaso aparece, pero en segundo lugar.'
		},
		{
			imagen: 'portada1543',
			focus: { x: 0.5, y: 0.5, z: 1.9 },
			titulo: 'Las armas imperiales',
			texto:
				'En el centro, el escudo de Carlos V entre las columnas de Hércules, con el lema Plus Ultra repartido a ambos lados.'
		},
		{
			imagen: 'portada1543',
			focus: { x: 0.5, y: 0.745, z: 3 },
			cita: 'Cum privilegio imperiali',
			texto:
				'La edición estaba protegida por un privilegio. Más adelante veremos quién lo solicitó.'
		},
		{
			imagen: 'portada1543',
			focus: { x: 0.5, y: 0.905, z: 2.4 },
			titulo: 'El impresor',
			cita: 'Carles Amorós',
			texto:
				'Al pie, el nombre del taller. Un convenio de 27 de marzo de 1542 reunió a Joan Bages con los impresores Carles y Joan Amorós para hacer posible la edición.',
			certeza: 'documentado'
		},
		{
			imagen: 'portada1543',
			focus: { x: 0.14, y: 0.55, z: 2.8 },
			titulo: 'La orla',
			texto:
				'Jarrones, follajes y grutescos: los marcos se componían con tacos de madera grabados que un taller podía reutilizar en distintas portadas.'
		},
		{
			imagen: 'privilegio1543',
			focus: { x: 0.5, y: 0.45, z: 1 },
			titulo: 'El privilegio',
			texto:
				'Unas páginas después se imprime el privilegio real, fechado en Madrid el 18 de febrero de 1543. Es un documento administrativo, pero cuenta mucho sobre la historia del libro.',
			certeza: 'documentado'
		},
		{
			imagen: 'privilegio1543',
			focus: { x: 0.1, y: 0.09, z: 4.5 },
			cita: 'Nos don Carlos…',
			texto: 'Una gran inicial grabada abre el texto con la voz del emperador.'
		},
		{
			imagen: 'privilegio1543',
			focus: { x: 0.45, y: 0.48, z: 2.6 },
			titulo: 'Ana Girón de Rebolledo',
			cita: 'por parte de vos doña Anna Girón de Rebolledo, viuda del quondam Juan Boscán, caballero de Barcelona',
			texto:
				'Es la viuda del poeta quien se dirige a la corona para publicar la obra de su marido. Desde aquí podría abrirse la narrativa sobre las mujeres del círculo de Boscán.',
			certeza: 'documentado'
		},
		{
			imagen: 'privilegio1543',
			focus: { x: 0.5, y: 0.62, z: 2.2 },
			titulo: 'El contenido del libro',
			cita: 'dos sonetos a la muerte de Garcilasso',
			texto:
				'El privilegio enumera lo que contendrá el volumen: una sátira, églogas, canciones, epístolas, sonetos… El documento describe el libro antes de que llegue a los lectores.'
		}
	];

	const paginas = [getMedia('portada1543'), getMedia('privilegio1543'), getMedia('folio1')];
	let visor = $state(false);
</script>

<MuestraChrome slug="obras-1543">
	<MuestraIntro numero="III" titulo="Un libro de 1543">
		<em>Las obras de Boscán y algunas de Garcilaso de la Vega</em>, detalle a detalle: cada
		acercamiento lleva una explicación concreta.
	</MuestraIntro>

	<GuidedScene {pasos} align="right" />

	<section class="explorar">
		<p class="label">Visor libre</p>
		<h2>Recorrer el ejemplar</h2>
		<p>
			En cualquier momento se puede abrir el facsímil y explorarlo a alta resolución: portada,
			privilegio y primer folio de esta muestra.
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
