<script lang="ts">
	import GuidedScene, { type Paso } from '#lib/components/GuidedScene.svelte';
	import Siguiente from '#lib/components/Siguiente.svelte';

	const pasos: Paso[] = [
		{
			imagen: 'wyngaerde',
			focus: { x: 0.53, y: 0.5, z: 1 },
			titulo: 'Barcelona, ciudad del Renacimiento',
			texto:
				'En la Barcelona del siglo XVI se imprimían traducciones y poemas que encontraban lectores en otras ciudades. La obra de Juan Boscán permite seguir esos intercambios con Italia. Wyngaerde dibujó esta vista en 1563, dos décadas después de la muerte del poeta.'
		},
		{
			imagen: 'wyngaerde',
			focus: { x: 0.53, y: 0.5, z: 1 },
			documento: 'portada1543',
			titulo: 'Juan Boscán',
			texto:
				'Poeta barcelonés, tradujo al castellano El cortesano de Baltasar de Castiglione y ensayó en sus versos formas italianas como el soneto. Su nombre comparte la portada de esta edición con el de su amigo Garcilaso de la Vega.'
		},
		{
			imagen: 'napoles',
			focus: { x: 0.57, y: 0.54, z: 1 },
			titulo: 'Garcilaso en Nápoles',
			texto:
				'Garcilaso se instaló en Nápoles en 1532 y entró en contacto con los poetas de la ciudad. En un viaje de vuelta a España revisó con Boscán el borrador de El cortesano. Esta vista, publicada en 1572, muestra la ciudad desde su bahía.'
		},
		{
			imagen: 'wyngaerde',
			focus: { x: 0.59, y: 0.41, z: 1.2 },
			titulo: 'Ana Girón de Rebolledo',
			texto:
				'Tras la muerte de Boscán, su viuda, Ana Girón de Rebolledo, obtuvo el privilegio para imprimir los poemas de Boscán y Garcilaso. En 1543 salieron juntos en Barcelona, del taller de Carles Amorós.'
		}
	];
</script>

<svelte:head>
	<title>Boscán y la Barcelona del Renacimiento</title>
</svelte:head>

<main>
	<GuidedScene {pasos} fit="cover">
		{#snippet intro(enter, atStart)}
			<header class="portada">
				<h1>Boscán y la Barcelona<br />del Renacimiento</h1>
				<button type="button" class="label" onclick={enter} inert={!atStart}>
					Explorar Barcelona <span aria-hidden="true">↓</span>
				</button>
			</header>
		{/snippet}
	</GuidedScene>
</main>

<Siguiente slug="" />

<style>
	.portada {
		display: flex;
		min-height: 100%;
		flex-direction: column;
		align-items: flex-start;
		justify-content: flex-end;
		gap: var(--space-m);
		padding: var(--space-2xl) var(--gutter);
		background: linear-gradient(0deg, var(--night), rgb(18 17 15 / 0.62) 30%, transparent 68%);
	}

	h1 {
		font-size: var(--text-3xl);
	}

	button {
		display: inline-flex;
		align-items: center;
		gap: var(--space-xs);
		min-height: 2.75rem;
		padding: 0;
		border: 0;
		border-bottom: 1px solid currentColor;
		background: transparent;
		color: inherit;
		cursor: pointer;
	}

	button span {
		font-size: var(--text-base);
	}
</style>
