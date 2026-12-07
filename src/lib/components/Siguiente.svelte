<!-- Final de cada recorrido: el paso al siguiente, o la vuelta al principio tras el último. -->
<script lang="ts">
	import { resolve } from '$app/paths';
	import { siguiente } from '#lib/content/muestras.ts';

	let { slug }: { slug: string } = $props();

	const next = $derived(siguiente(slug));
</script>

<footer class="next">
	{#if next}
		<a href={resolve(`/${next.slug}`)}>
			<span class="label">Siguiente</span>
			<span class="title">{next.titulo}</span>
		</a>
	{:else}
		<a href={resolve('/')}>
			<span class="label">Volver al principio</span>
			<span class="title">Barcelona desde el mar</span>
		</a>
	{/if}
</footer>

<style>
	.next a {
		display: grid;
		gap: var(--space-2xs);
		justify-items: center;
		padding: var(--space-3xl) var(--gutter);
		text-decoration: none;
		text-align: center;
	}

	.title {
		font-size: var(--text-2xl);
		transition: color var(--duration-fast) var(--ease-out);
	}

	a:hover .title {
		color: var(--rubric);
	}
</style>
