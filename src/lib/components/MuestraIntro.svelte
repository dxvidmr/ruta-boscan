<script lang="ts">
	import type { Snippet } from 'svelte';

	let { numero, titulo, children }: { numero: string; titulo: string; children?: Snippet } =
		$props();
</script>

<section class="intro">
	<p class="label">Muestra {numero}</p>
	<h1>{titulo}</h1>
	{#if children}<div class="lead">{@render children()}</div>{/if}
</section>

<style>
	.intro {
		min-height: 80svh;
		display: grid;
		align-content: end;
		gap: var(--space-s);
		max-width: var(--measure-wide);
		padding: var(--space-3xl) var(--gutter) var(--space-2xl);
	}

	h1 {
		font-size: var(--text-3xl);
	}

	.lead {
		max-width: var(--measure);
		font-size: var(--text-lg);
		color: var(--ink-soft);
	}
</style>
