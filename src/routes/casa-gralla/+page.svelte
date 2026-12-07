<script lang="ts">
	import MuestraChrome from '#lib/components/MuestraChrome.svelte';
	import MuestraIntro from '#lib/components/MuestraIntro.svelte';
	import GuidedScene, { type Paso } from '#lib/components/GuidedScene.svelte';
	import CompareSlider from '#lib/components/CompareSlider.svelte';
	import Credit from '#lib/components/Credit.svelte';
	import { getMedia } from '#lib/content/media.ts';

	const gralla = getMedia('casaGralla');

	const pasos: Paso[] = [
		{
			imagen: 'casaGralla',
			focus: { x: 0.5, y: 0.5, z: 1 },
			titulo: 'Un palacio en la Portaferrissa',
			texto:
				// REVISAR: fecha exacta del derribo y piezas conservadas
				'La fotografía, de hacia 1850, muestra la fachada pocos años antes del derribo.',
			certeza: 'documentado'
		},
		{
			imagen: 'casaGralla',
			focus: { x: 0.64, y: 0.5, z: 2.4 },
			titulo: 'Las ventanas',
			texto:
				'Los marcos de las ventanas, con frontones y remates esculpidos, son de gusto renacentista.'
		},
		{
			imagen: 'casaGralla',
			focus: { x: 0.47, y: 0.8, z: 2.6 },
			titulo: 'La portada',
			texto: 'La puerta daba a un patio que desapareció con el resto del edificio.'
		}
	];
</script>

<MuestraChrome slug="casa-gralla">
	<MuestraIntro titulo="Una casa desaparecida">
		En la calle de la Portaferrissa se levantaba uno de los palacios renacentistas de Barcelona. Lo
		derribaron en el siglo XIX y hoy lo conocemos sobre todo por fotografías.
	</MuestraIntro>

	<GuidedScene {pasos} />

	<section class="comparar">
		<header>
			<h2>El mismo punto de vista</h2>
			<p>
				Desliza para pasar de la fotografía de hacia 1850 a la calle de hoy, vista desde el mismo
				sitio.
			</p>
		</header>

		<CompareSlider
			antes={{ src: gralla.src, alt: gralla.title }}
			ratio={gralla.width / gralla.height}
			etiquetaAntes="h. 1850"
			etiquetaDespues="Hoy"
		>
			{#snippet pendiente()}
				<span class="label">Fotografía pendiente</span>
				<p>La calle de la Portaferrissa, hoy.</p>
			{/snippet}
		</CompareSlider>

		<div class="pie">
			<Credit media={gralla} />
		</div>
	</section>
</MuestraChrome>

<style>
	.comparar {
		max-width: 52rem;
		margin-inline: auto;
		padding: var(--space-3xl) var(--gutter) 0;
	}

	header {
		display: grid;
		gap: var(--space-s);
		max-width: var(--measure);
		margin-bottom: var(--space-xl);
	}

	h2 {
		font-size: var(--text-2xl);
	}

	.pie {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: var(--space-s);
		margin-top: var(--space-xs);
	}
</style>
