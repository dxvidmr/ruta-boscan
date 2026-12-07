<script lang="ts">
	import GuidedScene, { type Paso } from '#lib/components/GuidedScene.svelte';
	import Siguiente from '#lib/components/Siguiente.svelte';
	import { getMedia } from '#lib/content/media.ts';

	const vista = getMedia('wyngaerde');

	// Primer recorrido: Barcelona vista desde el mar, abierta al Mediterráneo y a Italia.
	const pasos: Paso[] = [
		{
			imagen: 'wyngaerde',
			focus: { x: 0.5, y: 0.5, z: 1 },
			titulo: 'Barcelona, 1563',
			texto:
				'Anton van den Wyngaerde dibujó esta vista de Barcelona en 1563, por encargo de Felipe II. Boscán había muerto en 1542, pero la ciudad que aparece es en buena parte la que él conoció.'
		},
		{
			imagen: 'wyngaerde',
			focus: { x: 0.14, y: 0.38, z: 3 },
			titulo: 'Montjuïc',
			// REVISAR: función de la torre de Montjuïc en estos años
			texto:
				'A la izquierda está Montjuïc. En lo alto había una torre de vigía que avisaba con señales de los barcos que se acercaban.'
		},
		{
			imagen: 'wyngaerde',
			focus: { x: 0.24, y: 0.55, z: 3.2 },
			titulo: 'La muralla de mar',
			texto:
				'Al pie de la montaña quedan las atarazanas, donde se construían las galeras. A partir de ahí, la muralla de mar cerraba la ciudad por el lado de la playa.'
		},
		{
			imagen: 'wyngaerde',
			focus: { x: 0.55, y: 0.62, z: 2.6 },
			titulo: 'Hacia Italia',
			texto:
				'Delante de la playa hay galeras, naos y barcas de pesca. Desde Barcelona se navegaba a Cerdeña, a Sicilia y a Nápoles, que pertenecían a la misma monarquía.'
		},
		{
			imagen: 'wyngaerde',
			focus: { x: 0.8, y: 0.7, z: 2 },
			titulo: 'Navagero',
			texto:
				'En 1526, en Granada, el embajador veneciano Andrea Navagero le preguntó a Boscán por qué no probaba a escribir en castellano sonetos y otras formas de los poetas italianos. Boscán lo contó años después en la carta a la duquesa de Soma que abre el segundo libro de sus obras.',
			certeza: 'documentado'
		},
		{
			imagen: 'wyngaerde',
			focus: { x: 0.68, y: 0.6, z: 2.4 },
			titulo: 'Garcilaso',
			// REVISAR: años de Garcilaso en Nápoles
			texto:
				'Su amigo Garcilaso de la Vega hizo lo mismo. Vivió en Nápoles desde 1532 y allí escribió buena parte de sus poemas.'
		},
		{
			imagen: 'braun',
			focus: { x: 0.5, y: 0.5, z: 1 },
			titulo: 'Otra vista desde el mar',
			texto:
				'Pocos años después, el atlas de Georg Braun y Frans Hogenberg difundió por Europa otra imagen de Barcelona, también tomada desde el mar.'
		},
		{
			imagen: 'wyngaerde',
			focus: { x: 0.55, y: 0.35, z: 3 },
			titulo: 'El barrio de Boscán',
			texto:
				'Entre la catedral y el mar vivieron Boscán y su familia. La vista no permite señalar sus casas, pero sí el barrio en que estaban.',
			certeza: 'comparable'
		}
	];
</script>

<!-- El título va en la página y no solo en el layout: al volver desde otro recorrido, el del
     layout no se restablece y la pestaña conservaría el título anterior. -->
<svelte:head>
	<title>Boscán y la Barcelona del Renacimiento</title>
</svelte:head>

<header class="hero">
	<div class="pan" aria-hidden="true">
		<img src={vista.src} alt="" />
	</div>
	<div class="titulo">
		<h1>Boscán y la Barcelona<br />del Renacimiento</h1>
	</div>
</header>

<main>
	<GuidedScene {pasos} />
</main>

<Siguiente slug="" />

<style>
	.hero {
		position: relative;
		height: 100svh;
		overflow: hidden;
		background: var(--night);
		color: var(--night-ink);
	}

	.pan {
		position: absolute;
		inset: 0;
	}

	.pan img {
		height: 100%;
		width: auto;
		max-width: none;
		opacity: 0.75;
		animation: pan 90s linear infinite alternate;
	}

	@keyframes pan {
		from {
			transform: translateX(0);
		}
		to {
			transform: translateX(calc(-100% + 100vw));
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.pan img {
			animation: none;
		}
	}

	.hero::after {
		content: '';
		position: absolute;
		inset: 0;
		background: linear-gradient(to top, rgb(18 17 15 / 0.85), transparent 55%);
	}

	.titulo {
		position: absolute;
		inset: auto var(--gutter) var(--space-2xl);
		z-index: 1;
	}

	h1 {
		font-size: var(--text-3xl);
	}
</style>
