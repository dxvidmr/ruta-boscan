<script lang="ts">
	import MuestraChrome from '#lib/components/MuestraChrome.svelte';
	import MuestraIntro from '#lib/components/MuestraIntro.svelte';
	import Scrolly from '#lib/components/Scrolly.svelte';
	import MapScene from '#lib/components/MapScene.svelte';
	import Certeza from '#lib/components/Certeza.svelte';
	import { lugares, type Lugar } from '#lib/content/lugares.ts';

	let active = $state(0);
</script>

<MuestraChrome slug="lugares">
	<MuestraIntro numero="II" titulo="Los lugares de Boscán">
		El mapa acompaña a la narración: se desplaza, se acerca y gira cuando la historia cambia de
		escenario. Las localizaciones son aproximadas y deberán revisarse.
	</MuestraIntro>

	<Scrolly steps={lugares} bind:active>
		{#snippet graphic(i: number)}
			<MapScene lugar={lugares[i]} />
		{/snippet}

		{#snippet step(l: Lugar)}
			<h2>{l.nombre}</h2>
			<p>{l.texto}</p>
			{#if l.certeza}<Certeza nivel={l.certeza} />{/if}
		{/snippet}
	</Scrolly>
</MuestraChrome>

<style>
	h2 {
		font-size: var(--text-xl);
		margin-bottom: var(--space-2xs);
	}

	p + :global(.certeza) {
		margin-top: var(--space-xs);
		display: inline-flex;
	}
</style>
