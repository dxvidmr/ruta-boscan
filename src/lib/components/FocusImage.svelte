<!--
	Imagen con encuadre guiado: centra el punto (x, y) —fracciones 0–1 de la imagen—
	con un zoom z, y anima el paso de un encuadre a otro. Sirve para recorrer una
	panorámica o acercarse a los detalles de una página.
-->
<script lang="ts" module>
	export type Focus = { x: number; y: number; z: number };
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
		offset = 0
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
		<img
			{src}
			{alt}
			style:width="{width * base}px"
			style:height="{height * base}px"
			style:transform
			style:transition-duration="{duration}ms"
			draggable="false"
		/>
	{/if}
</div>

<style>
	.frame {
		position: absolute;
		inset: 0;
		overflow: hidden;
	}

	img {
		position: absolute;
		top: 0;
		left: 0;
		max-width: none;
		transform-origin: 0 0;
		transition-property: transform;
		transition-timing-function: var(--ease-in-out);
		user-select: none;
	}

	@media (prefers-reduced-motion: reduce) {
		img {
			transition-duration: 0ms !important;
		}
	}
</style>
