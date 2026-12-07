<!--
	Escena guiada: imágenes a pantalla completa cuyo encuadre cambia con cada paso de la
	narración y, si algún paso lo pide, un mapa que se muestra en su lugar. Un documento
	puede flotar sobre cualquiera de los dos.
-->
<script lang="ts" module>
	import type { Etiqueta, Focus, Resalte } from './FocusImage.svelte';
	import type { Nivel } from './Certeza.svelte';
	import type { MediaKey } from '#lib/content/media.ts';
	import type { Vista } from '#lib/content/lugares.ts';

	export type Paso = {
		/** Imagen de fondo con su encuadre… */
		imagen?: MediaKey;
		focus?: Focus;
		fit?: 'contain' | 'cover';
		/** …o, en su lugar, el mapa */
		mapa?: Vista;
		/**
		 * Para una imagen que representa un lugar del mapa: el mapa vuela primero hasta esta
		 * vista y la imagen aparece encima; al salir, se descubre el mapa en el mismo sitio.
		 */
		acercamiento?: Vista;
		documento?: MediaKey;
		/** Comienzo de una sección del índice (id del ancla) */
		ancla?: string;
		titulo?: string;
		texto: string;
		/** Cita literal de la fuente, en letra antigua */
		cita?: string;
		/** Zonas de la imagen subrayadas en este paso */
		resaltes?: Resalte[];
		/** Rótulos con línea sobre edificios de la imagen */
		etiquetas?: Etiqueta[];
		/** El texto va directamente sobre el fondo (una zona oscura de la imagen), sin tarjeta */
		sinTarjeta?: boolean;
		/** Enlace para seguir leyendo, al pie de la tarjeta */
		enlace?: { href: string; texto: string };
		certeza?: Nivel;
	};
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import Scrolly from './Scrolly.svelte';
	import FocusImage from './FocusImage.svelte';
	import Credit from './Credit.svelte';
	import Certeza from './Certeza.svelte';
	import MapScene from './MapScene.svelte';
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
	const imagenes = $derived([...new Set(pasos.flatMap((p) => (p.imagen ? [p.imagen] : [])))]);
	const documento = $derived(actual.documento ? getMedia(actual.documento) : undefined);

	// El mapa sigue montado aunque no se vea: mientras está oculto espera en la vista del
	// siguiente paso de mapa, para entrar ya encuadrado.
	const conMapa = $derived(pasos.some((p) => p.mapa));
	const vistaMapa = $derived(
		actual.mapa ??
			actual.acercamiento ??
			pasos.slice(active + 1).find((p) => p.mapa)?.mapa ??
			pasos.findLast((p) => p.mapa)?.mapa
	);

	/** Encuadre y ajuste de cada imagen: los del paso actual si es suya, si no los de su primer paso */
	// Imágenes a las que se llega desde el mapa: van por encima de él
	const sobreMapa = $derived(
		new Set(pasos.flatMap((p) => (p.acercamiento && p.imagen ? [p.imagen] : [])))
	);

	function encuadre(key: MediaKey) {
		const propio = actual.imagen === key && !actual.mapa;
		const p = propio ? actual : pasos.find((p) => p.imagen === key)!;
		return { propio, fit: p.fit ?? fit };
	}

	// Mezcla elegida con el control entre el plano de 1806 y las calles de hoy. Cada paso
	// empieza con la suya.
	let mezcla = $state<number | undefined>();
	$effect(() => {
		void active;
		mezcla = undefined;
	});

	const creditos = $derived(
		[
			actual.mapa
				? actual.mapa.plano
					? getMedia('plano1806')
					: undefined
				: actual.imagen && getMedia(actual.imagen),
			documento
		].filter((m) => m !== undefined)
	);
</script>

<Scrolly
	steps={pasos}
	anclas={pasos.map((p) => p.ancla)}
	sinTarjeta={pasos.map((p) => p.sinTarjeta)}
	bind:active
	{tone}
	{align}
	{intro}
>
	{#snippet graphic()}
		{#each imagenes as key (key)}
			{@const m = getMedia(key)}
			{@const e = encuadre(key)}
			<div
				class="layer"
				class:visible={!actual.mapa && actual.imagen === key}
				class:behind-document={actual.documento}
				class:sobre-mapa={sobreMapa.has(key)}
				class:tras-vuelo={Boolean(actual.acercamiento)}
				aria-hidden={Boolean(actual.mapa) || actual.imagen !== key}
			>
				<FocusImage
					src={m.src}
					alt={m.title}
					width={m.width}
					height={m.height}
					fit={e.fit}
					focus={(e.propio && actual.focus) || { x: 0.5, y: 0.5, z: 1 }}
					offset={align === 'right' ? -0.2 : align === 'left' ? 0.2 : 0}
					resaltes={(e.propio && actual.resaltes) || []}
					etiquetas={(e.propio && actual.etiquetas) || []}
				/>
			</div>
		{/each}
		{#if conMapa && vistaMapa}
			<div
				class="layer"
				class:visible={actual.mapa || actual.acercamiento}
				aria-hidden={!actual.mapa}
			>
				<MapScene vista={vistaMapa} activa={Boolean(actual.mapa || actual.acercamiento)} {mezcla} />
				{#if actual.mapa && actual.documento}<div class="velo"></div>{/if}
			</div>
		{/if}
		{#if actual.mapa?.plano && !actual.documento}
			<label class="mezcla">
				<span>1806</span>
				<input
					type="range"
					min="0"
					max="1"
					step="0.01"
					value={mezcla ?? actual.mapa.calles ?? 0}
					oninput={(e) => (mezcla = e.currentTarget.valueAsNumber)}
					aria-label="Calles de hoy sobre el plano de 1806"
				/>
				<span>Hoy</span>
			</label>
		{/if}
		{#if documento}
			{#key documento.src}
				<div class="document" class:on-left={align === 'right'}>
					<img
						src={documento.src}
						alt={documento.title}
						width={documento.width}
						height={documento.height}
					/>
				</div>
			{/key}
		{/if}
		{#if creditos.length}
			<div
				class="graphic-credit"
				class:izquierda={align === 'right'}
				class:sobre-mapa={actual.mapa}
			>
				{#each creditos as c (c.src)}<Credit media={c} />{/each}
			</div>
		{/if}
	{/snippet}

	{#snippet step(p: Paso)}
		{#if p.titulo}<h2>{p.titulo}</h2>{/if}
		{#if p.cita}<blockquote class="antigua">«{p.cita}»</blockquote>{/if}
		<p>{p.texto}</p>
		{#if p.certeza}<Certeza nivel={p.certeza} />{/if}
		{#if p.enlace}
			<!-- Enlace externo: no pasa por resolve() -->
			<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
			<a class="enlace" href={p.enlace.href} target="_blank" rel="noopener">{p.enlace.texto}</a>
		{/if}
	{/snippet}
</Scrolly>

<style>
	.layer {
		position: absolute;
		inset: 0;
		opacity: 0;
		/* Más lento que el resto de la interfaz: el cambio de fondo no debe notarse como un corte */
		transition: opacity calc(var(--duration-slow) * 1.6) var(--ease-in-out);
	}

	.layer.visible {
		opacity: 1;
	}

	.layer.sobre-mapa {
		z-index: 1;
	}

	/* La imagen espera a que el mapa casi haya llegado al lugar */
	.layer.visible.tras-vuelo {
		transition-delay: 2.2s;
	}

	.layer.visible.behind-document {
		opacity: 0.4;
	}

	/* Sobre el mapa claro, un velo de noche para que el documento destaque */
	.velo {
		position: absolute;
		inset: 0;
		background: color-mix(in oklab, var(--night) 55%, transparent);
		animation: reveal-document var(--duration) var(--ease-out) both;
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

	.enlace {
		display: inline-block;
		margin-top: var(--space-xs);
		font-family: var(--font-sans);
		font-size: var(--text-xs);
		letter-spacing: 0.02em;
		color: var(--rubric);
		text-underline-offset: 0.2em;
	}

	:global(.dark) .enlace {
		color: #e08a72;
	}

	.enlace::after {
		content: ' ↗';
	}

	p + :global(.certeza) {
		margin-top: var(--space-xs);
	}

	/* Control para mezclar el plano de 1806 con las calles actuales */
	.mezcla {
		position: absolute;
		top: 4.5rem;
		right: var(--gutter);
		display: flex;
		align-items: center;
		gap: var(--space-xs);
		padding: 0.5em 0.9em;
		background: color-mix(in oklab, var(--paper) 90%, transparent);
		box-shadow: 0 0.5rem 1.5rem -0.75rem rgb(0 0 0 / 0.35);
		font-family: var(--font-sans);
		font-size: var(--text-xs);
		letter-spacing: 0.04em;
		color: var(--ink-soft);
		animation: reveal-document var(--duration) var(--ease-out) both;
	}

	.mezcla input {
		width: 9rem;
		accent-color: var(--rubric);
		cursor: pointer;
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

	/* Sobre el mapa deja sitio a la atribución de MapLibre, en la esquina */
	.graphic-credit.sobre-mapa {
		bottom: 2.75rem;
	}

	/* En pantallas estrechas las tarjetas suben por abajo: la cartela va arriba, bajo la cabecera */
	@media (max-width: 50rem) {
		.document,
		.document.on-left {
			inset: 23svh var(--gutter) 39svh;
		}

		.graphic-credit,
		.graphic-credit.izquierda,
		.graphic-credit.sobre-mapa {
			top: calc(var(--space-s) * 2 + 2.75rem); /* bajo la barra, que en móvil ocupa dos líneas */
			bottom: auto;
			left: var(--gutter);
			right: auto;
			text-align: left;
		}
	}
</style>
