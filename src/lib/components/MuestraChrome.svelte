<!--
	Marco común de cada recorrido: título de la pestaña, contenido y, al final, el paso al
	siguiente. La barra con el índice está en el layout.
-->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import Siguiente from './Siguiente.svelte';
	import { muestras } from '#lib/content/muestras.ts';

	let { slug, children }: { slug: string; children: Snippet } = $props();

	const actual = $derived(muestras.find((m) => m.slug === slug)!);
</script>

<svelte:head>
	<title>{actual.titulo} · Boscán y la Barcelona del Renacimiento</title>
</svelte:head>

<main>
	{@render children()}
</main>

<Siguiente {slug} />
