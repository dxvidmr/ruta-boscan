<!--
	Imagen con encuadre guiado: centra el punto (x, y) —fracciones 0–1 de la imagen—
	con un zoom z, y anima el paso de un encuadre a otro. Sirve para recorrer una
	panorámica o acercarse a los detalles de una página.
-->
<script lang="ts" module>
	/**
	 * libre: el encuadre puede dejar ver fondo junto a la imagen, para poner un detalle del
	 * borde lejos de la tarjeta de texto.
	 */
	export type Focus = { x: number; y: number; z: number; libre?: boolean };
	/** Zona de la imagen (fracciones 0–1) que se subraya como con rotulador */
	export type Resalte = { x: number; y: number; w: number; h: number };
	/**
	 * Rótulo con línea sobre un punto de la imagen (x, y). El texto se coloca a la altura
	 * `texto` (también fracción de la imagen), encima o debajo del punto.
	 */
	export type Etiqueta = { x: number; y: number; texto: number; nombre: string };
</script>

<script lang="ts">
	let {
		src,
		alt,
		width,
		height,
		focus = { x: 0.5, y: 0.5, z: 1 },
		fit = 'contain',
		duration = 1600,
		offset = 0,
		resaltes = [],
		etiquetas = []
	}: {
		src: string;
		alt: string;
		/** Dimensiones naturales de la imagen, en píxeles */
		width: number;
		height: number;
		focus?: Focus;
		/** contain: se ve entera · cover: llena el marco · height: ocupa la altura (panorámicas) */
		fit?: 'contain' | 'cover' | 'height';
		duration?: number;
		/** Desplaza el punto de enfoque en horizontal (fracción del marco) para dejar sitio al texto */
		offset?: number;
		/** Zonas subrayadas; se pintan al terminar el zoom */
		resaltes?: Resalte[];
		/** Rótulos con línea; aparecen al terminar el zoom */
		etiquetas?: Etiqueta[];
	} = $props();

	let cw = $state(0);
	let ch = $state(0);

	// En pantallas estrechas las tarjetas suben por la parte baja: el detalle se coloca
	// en el tercio superior.
	const estrecho = $derived(cw <= 800);
	// Una panorámica en un marco vertical quedaría como una franja: se le da altura
	// suficiente y el encuadre la recorre en horizontal.
	const panoramica = $derived(fit === 'contain' && ch > cw && width / height > 2);

	const base = $derived(
		fit === 'height'
			? ch / height
			: panoramica
				? Math.max(cw / width, (ch * 0.5) / height)
				: fit === 'cover'
					? Math.max(cw / width, ch / height)
					: Math.min(cw / width, ch / height)
	);

	const transform = $derived.by(() => {
		const W = width * base * focus.z;
		const H = height * base * focus.z;
		const place = (size: number, frame: number, at: number, target: number) => {
			if (focus.libre) return target - at * size;
			// Vista general que cabe entera: centrada en el punto objetivo, sin salirse del marco
			if (focus.z === 1 && size <= frame)
				return Math.min(frame - size, Math.max(0, target - size / 2));
			return Math.min(
				Math.max(0, frame - size),
				Math.max(Math.min(0, frame - size), target - at * size)
			);
		};
		// En pantallas anchas el texto va a un lado: el foco se desplaza al otro.
		const shift = !estrecho && focus.z > 1 ? offset : 0;
		const tx = place(W, cw, focus.x, cw * (0.5 + shift));
		const ty = place(H, ch, focus.y, ch * (estrecho ? 0.32 : 0.5));
		return `translate(${tx}px, ${ty}px) scale(${focus.z})`;
	});
</script>

<div class="frame" bind:clientWidth={cw} bind:clientHeight={ch}>
	{#if cw && ch}
		<div
			class="lienzo"
			style:width="{width * base}px"
			style:height="{height * base}px"
			style:transform
			style:transition-duration="{duration}ms"
			style:--retardo="{duration * 0.8}ms"
		>
			<img {src} {alt} draggable="false" />
			{#each resaltes as r, i (i)}
				<span
					class="resalte"
					aria-hidden="true"
					style:left="{r.x * 100}%"
					style:top="{r.y * 100}%"
					style:width="{r.w * 100}%"
					style:height="{r.h * 100}%"
				></span>
			{/each}
			{#each etiquetas as e (e.nombre)}
				{@const abajo = e.texto > e.y}
				<span
					class="etiqueta"
					class:abajo
					style:left="{e.x * 100}%"
					style:top="{Math.min(e.y, e.texto) * 100}%"
					style:height="{Math.abs(e.y - e.texto) * 100}%"
					style:--z={focus.z}
				>
					<span class="nombre">{e.nombre}</span>
				</span>
			{/each}
		</div>
	{/if}
</div>

<style>
	.frame {
		position: absolute;
		inset: 0;
		overflow: hidden;
	}

	.lienzo {
		position: absolute;
		top: 0;
		left: 0;
		transform-origin: 0 0;
		transition-property: transform;
		transition-timing-function: var(--ease-in-out);
	}

	img {
		display: block;
		width: 100%;
		height: 100%;
		max-width: none;
		user-select: none;
	}

	/* Trazo de rotulador: tiñe el papel y deja la tinta negra encima. Se pinta de izquierda
	   a derecha cuando el zoom casi ha llegado. */
	.resalte {
		position: absolute;
		background: color-mix(in oklab, var(--rubric) 70%, #e8a33a);
		mix-blend-mode: multiply;
		opacity: 0.6;
		border-radius: 0.3em 0.15em 0.35em 0.2em;
		transform-origin: left center;
		animation: pintar 900ms var(--ease-out) var(--retardo) both;
	}

	/* Línea fina desde el edificio hasta el rótulo. El texto no crece con el zoom. */
	.etiqueta {
		position: absolute;
		width: 0;
		border-left: 1px solid color-mix(in oklab, var(--ink) 80%, transparent);
		/* Bajo la portada (--intro, de Scrolly) no se ven: aparecen con la primera tarjeta */
		opacity: clamp(0, (var(--intro, 1) - 0.55) * 3, 1);
		animation: aparecer 700ms var(--ease-out) var(--retardo) both;
		pointer-events: none;
	}

	.etiqueta::after {
		content: '';
		position: absolute;
		left: -3.5px;
		bottom: -3.5px;
		width: 6px;
		height: 6px;
		border-radius: 50%;
		background: var(--rubric);
		box-shadow: 0 0 0 1.5px var(--paper);
	}

	.etiqueta.abajo::after {
		top: -3.5px;
		bottom: auto;
	}

	.nombre {
		position: absolute;
		bottom: 100%;
		left: 0;
		translate: -50% 0;
		padding-bottom: 0.3rem;
		scale: calc(1 / var(--z));
		transform-origin: center bottom;
		font-family: var(--font-sans);
		font-size: var(--text-sm);
		font-weight: 600;
		letter-spacing: 0.03em;
		white-space: nowrap;
		color: var(--ink);
		text-shadow:
			0 0 3px var(--paper),
			0 0 8px var(--paper),
			0 0 14px var(--paper);
	}

	.abajo .nombre {
		top: 100%;
		bottom: auto;
		padding: 0.3rem 0 0;
		transform-origin: center top;
	}

	@keyframes aparecer {
		from {
			opacity: 0;
		}
	}

	@keyframes pintar {
		from {
			transform: scaleX(0);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.lienzo {
			transition-duration: 0ms !important;
		}

		.resalte,
		.etiqueta {
			animation: none;
		}
	}
</style>
