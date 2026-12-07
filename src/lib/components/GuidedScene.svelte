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
		documento?: MediaKey;
		titulo?: string;
		texto: string;
		/** Cita literal de la fuente, en letra antigua */
		cita?: string;
		certeza?: Nivel;
	};
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import Scrolly from './Scrolly.svelte';
	import FocusImage from './FocusImage.svelte';
	import Credit from './Credit.svelte';
	import Certeza from './Certeza.svelte';
	import { getMedia } from '#lib/content/media.ts';

	let {
		pasos,
		tone = 'dark',
		align = 'left',
		fit = 'contain',
		intro
	}: {
		pasos: Paso[];
		tone?: 'light' | 'dark';
		align?: 'left' | 'right' | 'center';
		fit?: 'contain' | 'cover';
		intro?: Snippet<[() => void, boolean]>;
	} = $props();

	let active = $state(0);
	const actual = $derived(pasos[active]);
	const imagenes = $derived([...new Set(pasos.map((p) => p.imagen))]);
	const documento = $derived(actual.documento ? getMedia(actual.documento) : undefined);
</script>

<Scrolly steps={pasos} bind:active {tone} {align} {intro}>
	{#snippet graphic()}
		{#each imagenes as key (key)}
			{@const m = getMedia(key)}
			<div
				class="layer"
				class:visible={actual.imagen === key}
				class:behind-document={actual.documento}
				aria-hidden={actual.imagen !== key}
			>
				<FocusImage
					src={m.src}
					alt={m.title}
					width={m.width}
					height={m.height}
					{fit}
					focus={actual.imagen === key ? actual.focus : { x: 0.5, y: 0.5, z: 1 }}
					offset={align === 'right' ? -0.2 : align === 'left' ? 0.2 : 0}
				/>
			</div>
		{/each}
		{#if documento}
			<div class="document" class:on-left={align === 'right'}>
				<img src={documento.src} alt={documento.title} width={documento.width} height={documento.height} />
			</div>
		{/if}
		<div class="graphic-credit" class:izquierda={align === 'right'}>
			<Credit media={getMedia(actual.imagen)} />
			{#if documento}<Credit media={documento} />{/if}
		</div>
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

	.layer.visible.behind-document {
		opacity: 0.4;
	}

	.document {
		position: absolute;
		inset: 10svh var(--gutter) 11svh 39%;
		display: grid;
		grid-template: minmax(0, 1fr) / minmax(0, 1fr);
		place-items: center;
		pointer-events: none;
		animation: reveal-document var(--duration) var(--ease-out) both;
	}

	.document.on-left {
		inset-inline: var(--gutter) 39%;
	}

	.document img {
		width: auto;
		height: 100%;
		min-height: 0;
		max-height: 100%;
		object-fit: contain;
		transform: rotate(2deg);
		filter: drop-shadow(0 1rem 2rem rgb(0 0 0 / 0.45));
	}

	@keyframes reveal-document {
		from {
			opacity: 0;
		}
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
	.graphic-credit {
		position: absolute;
		bottom: var(--space-s);
		right: var(--gutter);
		max-width: min(44ch, calc(100% - 2 * var(--gutter)));
		padding: 0.35em 0.75em;
		background: color-mix(in oklab, var(--night) 85%, transparent);
		text-align: right;
	}

	.graphic-credit :global(.credit) {
		color: var(--night-ink-soft);
	}

	.graphic-credit :global(a) {
		color: var(--night-ink);
	}

	.graphic-credit.izquierda {
		left: var(--gutter);
		right: auto;
		text-align: left;
	}

	/* En pantallas estrechas las tarjetas suben por abajo: la cartela va arriba, bajo la cabecera */
	@media (max-width: 50rem) {
		.document,
		.document.on-left {
			inset: 23svh var(--gutter) 39svh;
		}

		.graphic-credit,
		.graphic-credit.izquierda {
			top: calc(var(--space-s) * 2 + 1.25rem);
			bottom: auto;
			left: var(--gutter);
			right: auto;
			text-align: left;
		}
	}
</style>
