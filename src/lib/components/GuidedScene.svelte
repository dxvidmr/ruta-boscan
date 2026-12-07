<!--
	Escena guiada: una o varias imágenes a pantalla completa cuyo encuadre cambia con
	cada paso de la narración. Base de la panorámica y del facsímil.
-->
<script lang="ts" module>
	import type { Focus } from './FocusImage.svelte';
	import type { Nivel } from './Certeza.svelte';
	import type { MediaKey } from '#lib/content/media.ts';

	export type Paso = {
		imagen: MediaKey;
		focus: Focus;
		titulo?: string;
		texto: string;
		/** Cita literal de la fuente, en letra antigua */
		cita?: string;
		certeza?: Nivel;
	};
</script>

<script lang="ts">
	import Scrolly from './Scrolly.svelte';
	import FocusImage from './FocusImage.svelte';
	import Credit from './Credit.svelte';
	import Certeza from './Certeza.svelte';
	import { getMedia } from '#lib/content/media.ts';

	let {
		pasos,
		tone = 'dark',
		align = 'left'
	}: { pasos: Paso[]; tone?: 'light' | 'dark'; align?: 'left' | 'right' | 'center' } = $props();

	let active = $state(0);
	const actual = $derived(pasos[active]);
	const imagenes = $derived([...new Set(pasos.map((p) => p.imagen))]);
</script>

<Scrolly steps={pasos} bind:active {tone} {align}>
	{#snippet graphic()}
		{#each imagenes as key (key)}
			{@const m = getMedia(key)}
			<div class="layer" class:visible={actual.imagen === key}>
				<FocusImage
					src={m.src}
					alt={m.title}
					width={m.width}
					height={m.height}
					focus={actual.imagen === key ? actual.focus : { x: 0.5, y: 0.5, z: 1 }}
					offset={align === 'right' ? -0.2 : align === 'left' ? 0.2 : 0}
				/>
			</div>
		{/each}
		<Credit
			media={getMedia(actual.imagen)}
			class="graphic-credit {align === 'right' ? 'izquierda' : 'derecha'}"
		/>
	{/snippet}

	{#snippet step(p: Paso)}
		{#if p.titulo}<h2>{p.titulo}</h2>{/if}
		{#if p.cita}<blockquote class="antigua">«{p.cita}»</blockquote>{/if}
		<p>{p.texto}</p>
		{#if p.certeza}<Certeza nivel={p.certeza} />{/if}
	{/snippet}
</Scrolly>

<style>
	.layer {
		position: absolute;
		inset: 0;
		opacity: 0;
		transition: opacity var(--duration-slow) var(--ease-out);
	}

	.layer.visible {
		opacity: 1;
	}

	h2 {
		font-size: var(--text-xl);
		margin-bottom: var(--space-2xs);
	}

	blockquote {
		margin-block: var(--space-xs);
		font-size: var(--text-lg);
		line-height: var(--leading-snug);
		color: var(--rubric);
	}

	:global(.dark) blockquote {
		color: #e08a72;
	}

	p + :global(.certeza) {
		margin-top: var(--space-xs);
	}

	/* Cartela sobre la imagen: franja de noche para que se lea sobre cualquier fondo,
	   en el lado contrario al de las tarjetas. */
	:global(.graphic-credit) {
		position: absolute;
		bottom: var(--space-s);
		max-width: min(44ch, calc(100% - 2 * var(--gutter)));
		padding: 0.35em 0.75em;
		background: color-mix(in oklab, var(--night) 85%, transparent);
		color: var(--night-ink-soft);
	}

	:global(.graphic-credit a) {
		color: var(--night-ink);
	}

	:global(.graphic-credit.derecha) {
		right: var(--gutter);
		text-align: right;
	}

	:global(.graphic-credit.izquierda) {
		left: var(--gutter);
	}

	/* En pantallas estrechas las tarjetas suben por abajo: la cartela va arriba, bajo la cabecera */
	@media (max-width: 50rem) {
		:global(.graphic-credit.derecha),
		:global(.graphic-credit.izquierda) {
			top: calc(var(--space-s) * 2 + 1.25rem);
			bottom: auto;
			left: var(--gutter);
			right: auto;
			text-align: left;
		}
	}
</style>
