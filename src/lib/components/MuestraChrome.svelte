<!--
	Marco común de cada muestra: barra superior mínima y, al final, el paso a la siguiente.
-->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import { resolve } from '$app/paths';
	import { muestras, siguiente } from '#lib/content/muestras.ts';

	let { slug, children }: { slug: string; children: Snippet } = $props();

	const actual = $derived(muestras.find((m) => m.slug === slug)!);
	const next = $derived(siguiente(slug));
</script>

<svelte:head>
	<title>{actual.titulo} · Boscán y la Barcelona del Renacimiento</title>
</svelte:head>

<header class="bar">
	<a class="home label" href={resolve('/')}>Boscán y la Barcelona del Renacimiento</a>
	<span class="label">Muestra {actual.numero} · {actual.recurso}</span>
</header>

<main>
	{@render children()}
</main>

<footer class="next">
	{#if next}
		<a href={resolve(`/${next.slug}`)}>
			<span class="label">Siguiente muestra · {next.numero}</span>
			<span class="title">{next.titulo}</span>
		</a>
	{:else}
		<a href={resolve('/')}>
			<span class="label">Fin de las muestras</span>
			<span class="title">Volver al inicio</span>
		</a>
	{/if}
</footer>

<style>
	.bar {
		position: fixed;
		inset: 0 0 auto;
		z-index: 10;
		display: flex;
		justify-content: space-between;
		gap: var(--space-s);
		padding: var(--space-s) var(--gutter);
		color: var(--night-ink);
		mix-blend-mode: difference;
		pointer-events: none;
	}

	.bar .label {
		color: inherit;
		pointer-events: auto;
	}

	.home {
		text-decoration: none;
	}

	@media (max-width: 40rem) {
		.bar span {
			display: none;
		}
	}

	.next a {
		display: grid;
		gap: var(--space-2xs);
		justify-items: center;
		padding: var(--space-3xl) var(--gutter);
		text-decoration: none;
		text-align: center;
	}

	.next .title {
		font-size: var(--text-2xl);
		transition: color var(--duration-fast) var(--ease-out);
	}

	.next a:hover .title {
		color: var(--rubric);
	}
</style>
