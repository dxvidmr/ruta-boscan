<script lang="ts">
	import MuestraChrome from '#lib/components/MuestraChrome.svelte';
	import MuestraIntro from '#lib/components/MuestraIntro.svelte';
	import GuidedScene, { type Paso } from '#lib/components/GuidedScene.svelte';
	import CompareSlider from '#lib/components/CompareSlider.svelte';
	import Credit from '#lib/components/Credit.svelte';
	import Certeza from '#lib/components/Certeza.svelte';
	import { getMedia } from '#lib/content/media.ts';

	const gralla = getMedia('casaGralla');

	const pasos: Paso[] = [
		{
			imagen: 'casaGralla',
			focus: { x: 0.5, y: 0.5, z: 1 },
			titulo: 'Un palacio en la Portaferrissa',
			texto:
				'La Casa Gralla fue una de las grandes residencias renacentistas de Barcelona. Fue derribada en el siglo XIX; la conocemos por fotografías, dibujos y piezas que se conservaron.',
			certeza: 'documentado'
		},
		{
			imagen: 'casaGralla',
			focus: { x: 0.64, y: 0.5, z: 2.4 },
			titulo: 'Las ventanas',
			texto:
				'Marcos esculpidos con frontones y remates de gusto renacentista: la fachada mostraba el prestigio de la familia hacia la calle.'
		},
		{
			imagen: 'casaGralla',
			focus: { x: 0.47, y: 0.8, z: 2.6 },
			titulo: 'La portada',
			texto:
				'El acceso daba paso a un patio, hoy desaparecido. Lo que no podemos ver lo explicaremos con testimonios gráficos y descripciones, sin presentarlo como una reconstrucción exacta.'
		}
	];
</script>

<MuestraChrome slug="casa-gralla">
	<MuestraIntro numero="IV" titulo="Una casa desaparecida">
		Partir de una calle actual y recuperar la imagen de un edificio renacentista a través de los
		testimonios anteriores a su demolición.
	</MuestraIntro>

	<GuidedScene {pasos} />

	<section class="comparar">
		<header>
			<p class="label">Antes y ahora</p>
			<h2>El mismo punto de vista</h2>
			<p>
				Desliza para pasar de la fotografía histórica a la calle de hoy. Encuadrar la foto actual
				desde el mismo lugar convierte la comparación en una forma de leer la ciudad.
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
				<p>La calle de la Portaferrissa hoy, tomada desde el mismo punto de vista.</p>
			{/snippet}
		</CompareSlider>

		<div class="pie">
			<Credit media={gralla} />
			<Certeza nivel="documentado" />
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
