<!--
	Comparación de dos imágenes con un deslizador (antes / ahora).
	`despues` puede omitirse: se muestra un hueco pendiente con su descripción.
-->
<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		antes,
		despues,
		ratio,
		etiquetaAntes,
		etiquetaDespues,
		pendiente
	}: {
		antes: { src: string; alt: string };
		despues?: { src: string; alt: string };
		/** ancho / alto */
		ratio: number;
		etiquetaAntes: string;
		etiquetaDespues: string;
		pendiente?: Snippet;
	} = $props();

	let pos = $state(45);
</script>

<div class="compare" style:aspect-ratio={ratio}>
	<div class="capa despues">
		{#if despues}
			<img src={despues.src} alt={despues.alt} />
		{:else}
			<div class="pendiente">{@render pendiente?.()}</div>
		{/if}
	</div>
	<div class="capa antes" style:clip-path="inset(0 {100 - pos}% 0 0)">
		<img src={antes.src} alt={antes.alt} />
	</div>

	<div class="linea" style:left="{pos}%" aria-hidden="true">
		<span class="tirador">↔</span>
	</div>

	<span class="label etiqueta izq">{etiquetaAntes}</span>
	<span class="label etiqueta der">{etiquetaDespues}</span>

	<input
		type="range"
		min="0"
		max="100"
		step="0.1"
		bind:value={pos}
		aria-label="Desliza para comparar {etiquetaAntes} y {etiquetaDespues}"
	/>
</div>

<style>
	.compare {
		position: relative;
		width: 100%;
		max-height: 88svh;
		margin-inline: auto;
		overflow: hidden;
		background: var(--paper-deep);
		user-select: none;
	}

	.capa {
		position: absolute;
		inset: 0;
	}

	img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.pendiente {
		height: 100%;
		display: grid;
		place-content: center;
		justify-items: center;
		gap: var(--space-xs);
		padding: var(--space-l) var(--space-l) var(--space-l) 50%;
		text-align: center;
		color: var(--ink-soft);
	}

	.linea {
		position: absolute;
		top: 0;
		bottom: 0;
		width: 1px;
		background: var(--paper);
		transform: translateX(-0.5px);
		pointer-events: none;
	}

	.tirador {
		position: absolute;
		top: 50%;
		left: 50%;
		display: grid;
		place-items: center;
		width: 2.75rem;
		height: 2.75rem;
		border-radius: 50%;
		background: var(--paper);
		color: var(--ink);
		font-family: var(--font-sans);
		transform: translate(-50%, -50%);
		box-shadow: 0 0.5rem 1.5rem -0.5rem rgb(0 0 0 / 0.4);
	}

	.etiqueta {
		position: absolute;
		top: var(--space-s);
		padding: var(--space-3xs) var(--space-2xs);
		background: color-mix(in oklab, var(--paper) 85%, transparent);
		color: var(--ink);
		pointer-events: none;
	}

	.izq {
		left: var(--space-s);
	}

	.der {
		right: var(--space-s);
	}

	input {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		margin: 0;
		opacity: 0;
		cursor: ew-resize;
	}

	.compare:has(input:focus-visible) .tirador {
		outline: 2px solid var(--rubric);
		outline-offset: 3px;
	}
</style>
