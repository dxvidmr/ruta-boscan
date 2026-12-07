<!--
	El soneto «Dulce soñar». Al llegar se ven juntas varias páginas de sonetos del segundo
	libro; al bajar, la cámara se acerca a la del folio LIIII vuelto, que queda a la
	izquierda, y a la derecha aparece la transcripción con la lectura grabada.
-->
<script lang="ts">
	import { onMount } from 'svelte';
	import { asset } from '$app/paths';
	import PoemPlayer from './PoemPlayer.svelte';
	import Credit from './Credit.svelte';
	import { getMedia, paginasInteriores } from '#lib/content/media.ts';

	let { id }: { id?: string } = $props();

	const pagina = getMedia('soneto1543');

	// Cuadrícula en orden de folios: las seis primeras antes del soneto, que abre la segunda fila
	const antes = paginasInteriores.slice(0, 6);
	const despues = paginasInteriores.slice(6);

	// Transcripción modernizada provisional del texto de 1543 (f. LIIII v): deberá ajustarse a la
	// edición que elijan los investigadores.
	const versos = [
		'Dulce soñar y dulce congojarme,',
		'cuando estaba soñando que soñaba;',
		'dulce gozar con lo que me engañaba,',
		'si un poco más durara el engañarme;',
		'dulce no estar en mí, que figurarme',
		'podía cuanto bien yo deseaba;',
		'dulce placer, aunque me importunaba',
		'que alguna vez llegaba a despertarme.',
		'¡Oh sueño, cuánto más leve y sabroso',
		'me fueras si vinieras tan pesado',
		'que asentaras en mí con más reposo!',
		'Durmiendo, en fin, fui bienaventurado,',
		'y es justo en la mentira ser dichoso',
		'quien siempre en la verdad fue desdichado.'
	];

	// Se rellenan tras grabar, con el modo ?marcar
	const tiempos: number[] = [];

	let seccion: HTMLElement;
	let escena: HTMLElement;
	let objetivo: HTMLImageElement;
	/** 0: cuadrícula · 1: el soneto a la izquierda y la transcripción a la derecha */
	let estado = $state(0);
	let camara = $state('none');

	/** Encuadre que lleva la página del soneto a la mitad izquierda, a casi toda la altura */
	function medir() {
		const W = escena.clientWidth;
		const H = escena.clientHeight;
		const ancho = W > 800 ? W * 0.46 : W;
		const alto = (W > 800 ? 0.84 : 0.26) * H;
		const s = alto / objetivo.offsetHeight;
		const w = objetivo.offsetWidth * s;
		const x = Math.max(16, (ancho - w) / 2);
		const y = W > 800 ? (H - alto) / 2 + H * 0.02 : H * 0.07;
		camara = `translate(${x - objetivo.offsetLeft * s}px, ${y - objetivo.offsetTop * s}px) scale(${s})`;
	}

	onMount(() => {
		const actualizar = () => {
			const recorrido = -seccion.getBoundingClientRect().top;
			estado = recorrido > innerHeight * 0.45 ? 1 : 0;
		};
		medir();
		actualizar();
		const ro = new ResizeObserver(medir);
		ro.observe(escena);
		addEventListener('scroll', actualizar, { passive: true });
		return () => {
			ro.disconnect();
			removeEventListener('scroll', actualizar);
		};
	});
</script>

<section
	class="soneto"
	class:cerca={estado === 1}
	{id}
	aria-label="Soneto «Dulce soñar y dulce congojarme»"
	bind:this={seccion}
>
	<div class="escena" bind:this={escena}>
		<div class="mesa" style:transform={estado === 1 ? camara : 'none'}>
			{#each antes as p (p.src)}
				<img
					class="hoja"
					src={p.src}
					alt="Página del segundo libro, f. {p.folio}"
					width={p.width}
					height={p.height}
					loading="lazy"
				/>
			{/each}
			<img
				class="hoja objetivo"
				bind:this={objetivo}
				src={pagina.src}
				alt="El soneto «Dulce soñar y dulce congoxarme» en la edición de Barcelona de 1543, folio LIIII vuelto"
				width={pagina.width}
				height={pagina.height}
				onload={medir}
			/>
			{#each despues as p (p.src)}
				<img
					class="hoja"
					src={p.src}
					alt="Página del segundo libro, f. {p.folio}"
					width={p.width}
					height={p.height}
					loading="lazy"
				/>
			{/each}
		</div>

		<p class="rotulo">
			El segundo libro reúne los sonetos y las canciones que Boscán escribió siguiendo los modelos
			italianos.
		</p>

		<div class="lectura" inert={estado === 0}>
			<PoemPlayer
				{versos}
				{tiempos}
				estrofas={[3, 7, 10]}
				audio={asset('media/audio/dulce-sonar.m4a' as Parameters<typeof asset>[0])}
			/>
			<div class="fuente caption">
				<p>
					<i>Las obras de Boscán y algunas de Garcilasso de la Vega</i>, Barcelona, Carles Amorós,
					1543, f. LIIII v. Texto con grafía modernizada.
				</p>
				<Credit media={pagina} />
			</div>
		</div>
	</div>
</section>

<style>
	/* Alto de la sección: el recorrido de scroll durante el que la escena queda fija */
	.soneto {
		position: relative;
		height: 260svh;
		background: var(--night);
		color: var(--night-ink);
	}

	.escena {
		position: sticky;
		top: 0;
		height: 100svh;
		overflow: hidden;
	}

	/* Las páginas, sobre la mesa: seis por fila */
	.mesa {
		position: absolute;
		inset: 0;
		display: grid;
		grid-template-columns: repeat(6, auto);
		place-content: center;
		gap: 1.4svh;
		padding: 6svh var(--gutter) 12svh;
		transform-origin: 0 0;
		transition: transform 1800ms var(--ease-in-out);
	}

	/* Altas como para que quepan dos filas y, a lo ancho, las seis columnas */
	.hoja {
		height: min(36svh, calc((100vw - 2 * var(--gutter) - 7svh) / 6 / 0.609));
		width: auto;
		max-width: none;
		box-shadow: 0 0.6rem 1.4rem -0.6rem rgb(0 0 0 / 0.6);
		transition: opacity 900ms var(--ease-out);
	}

	.cerca .hoja:not(.objetivo) {
		opacity: 0;
	}

	.rotulo {
		position: absolute;
		left: 50%;
		bottom: 4svh;
		translate: -50% 0;
		width: min(42rem, calc(100% - 2 * var(--gutter)));
		text-align: center;
		font-size: var(--text-lg);
		line-height: var(--leading-snug);
		transition: opacity 600ms var(--ease-out);
	}

	.cerca .rotulo {
		opacity: 0;
	}

	/* La transcripción, a la derecha del soneto: aparece cuando la cámara ha llegado */
	.lectura {
		/* El cuerpo de los versos se ajusta a la altura de la pantalla para que el soneto
		   quepa entero */
		--text-xl: clamp(1rem, 2.7svh, 1.5rem);
		--space-xl: clamp(1rem, 3svh, 2.5rem);
		position: absolute;
		inset: 0 var(--gutter) 0 46%;
		display: grid;
		align-content: center;
		justify-items: start;
		gap: var(--space-l);
		padding-block: 5rem var(--space-l);
		overflow-y: auto;
		opacity: 0;
		translate: 1.5rem 0;
		transition:
			opacity 700ms var(--ease-out),
			translate 700ms var(--ease-out);
	}

	.cerca .lectura {
		opacity: 1;
		translate: 0 0;
		transition-delay: 1300ms;
	}

	.fuente {
		max-width: var(--measure);
		color: var(--night-ink-soft);
	}

	.fuente :global(.credit) {
		margin-top: 0.3em;
		color: inherit;
	}

	.fuente :global(.credit a) {
		color: var(--night-ink);
	}

	/* En pantallas estrechas el soneto queda arriba y la transcripción debajo */
	@media (max-width: 50rem) {
		.mesa {
			grid-template-columns: repeat(4, auto);
		}

		.hoja {
			height: min(22svh, calc((100vw - 2 * var(--gutter) - 4.2svh) / 4 / 0.609));
		}

		.lectura {
			/* Los catorce versos tienen que caber bajo la página sin deslizar */
			--text-xl: clamp(0.95rem, 2svh, 1.2rem);
			--space-xl: var(--space-s);
			inset: 34svh var(--gutter) 0;
			align-content: start;
			gap: var(--space-s);
			padding-block: 0 var(--space-m);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.mesa,
		.hoja,
		.lectura {
			transition-duration: 0ms !important;
			transition-delay: 0ms !important;
		}
	}
</style>
