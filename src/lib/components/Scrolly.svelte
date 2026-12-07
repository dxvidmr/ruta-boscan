<!--
	Escena de scrollytelling: un fondo fijo (graphic) y pasos de texto que se desplazan
	por encima. `active` indica el paso visible; el fondo reacciona a él.
-->
<script lang="ts" generics="T">
	import { onMount, type Snippet } from 'svelte';
	import scrollama from 'scrollama';

	let {
		steps,
		active = $bindable(0),
		graphic,
		step,
		intro,
		anclas = [],
		sinTarjeta = [],
		tone = 'light',
		align = 'left'
	}: {
		steps: T[];
		active?: number;
		graphic: Snippet<[number]>;
		step: Snippet<[T, number]>;
		intro?: Snippet<[() => void, boolean]>;
		/** id de cada paso, para que el índice pueda saltar a él */
		anclas?: (string | undefined)[];
		/** Pasos cuyo texto va directamente sobre el fondo, sin tarjeta */
		sinTarjeta?: (boolean | undefined)[];
		tone?: 'light' | 'dark';
		align?: 'left' | 'right' | 'center';
	} = $props();

	let container: HTMLElement;
	/** Paso de la portada al primer paso, de 0 a 1, ligado al scroll */
	let progreso = $state(0);
	const atStart = $derived(progreso < 0.5);

	// Distancia de scroll (en alturas de pantalla) a lo largo de la cual la portada se desvanece
	// y aparece la primera tarjeta. Coincide con el scroll-margin del primer paso.
	const RECORRIDO_INTRO = 0.75;

	function enter() {
		const top = container.getBoundingClientRect().top + window.scrollY;
		const reducido = matchMedia('(prefers-reduced-motion: reduce)').matches;
		window.scrollTo({
			top: top + innerHeight * RECORRIDO_INTRO,
			behavior: reducido ? 'instant' : 'smooth'
		});
		const card = container.querySelector<HTMLElement>('[data-step] .card');
		card?.setAttribute('tabindex', '-1');
		card?.focus({ preventScroll: true });
	}

	onMount(() => {
		const updateIntro = () => {
			const recorrido = -container.getBoundingClientRect().top / (innerHeight * RECORRIDO_INTRO);
			progreso = Math.min(1, Math.max(0, recorrido));
		};
		if (intro) {
			updateIntro();
			window.addEventListener('scroll', updateIntro, { passive: true });
		}
		const scroller = scrollama()
			.setup({
				step: Array.from(container.querySelectorAll<HTMLElement>('[data-step]')),
				offset: 0.6
			})
			.onStepEnter(({ index }) => (active = index));
		const onResize = () => scroller.resize();
		window.addEventListener('resize', onResize);
		return () => {
			if (intro) window.removeEventListener('scroll', updateIntro);
			window.removeEventListener('resize', onResize);
			scroller.destroy();
		};
	});
</script>

<section
	class="scrolly {tone}"
	class:with-intro={Boolean(intro)}
	class:at-start={intro && atStart}
	style:--intro={intro ? progreso : undefined}
	bind:this={container}
>
	{#if intro}
		<div class="intro-shell">
			<div class="intro">
				{@render intro(enter, atStart)}
			</div>
		</div>
	{/if}
	<div class="graphic">
		{@render graphic(active)}
		{#if intro}<div class="sombra-intro" aria-hidden="true"></div>{/if}
	</div>
	<div class="steps {align}">
		{#each steps as s, i (i)}
			<div class="step" id={anclas[i]} data-step class:is-active={i === active}>
				<div class="card" class:desnuda={sinTarjeta[i]}>
					{@render step(s, i)}
				</div>
			</div>
		{/each}
	</div>
</section>

<style>
	.scrolly {
		position: relative;
	}

	.dark {
		background: var(--night);
		color: var(--night-ink);
	}

	/* Alto de la pantalla con la barra del navegador móvil oculta: al esconderse al bajar,
	   la imagen sigue llegando hasta el borde (con la barra visible, queda algo por debajo) */
	.graphic {
		position: sticky;
		top: 0;
		height: 100lvh;
		overflow: hidden;
	}

	.steps {
		position: relative;
		z-index: 1;
		margin-top: -100lvh;
		padding-inline: var(--gutter);
		padding-bottom: 40svh;
		pointer-events: none;
	}

	.step {
		min-height: 95svh;
		display: flex;
		align-items: center;
	}

	.step:first-child {
		padding-top: 20svh;
	}

	/* La primera tarjeta llega desde abajo mientras la portada se desvanece */
	/* La primera tarjeta sube mientras se desvanece la portada y llega al tercio superior
	   justo cuando termina (a 0,75 pantallas de scroll). Ahí se queda fija durante media
	   pantalla de scroll, para leerla, y luego sigue subiendo como las demás. */
	.with-intro .step:first-child {
		flex-direction: column;
		align-items: flex-start;
		min-height: 0;
		padding-top: 105svh;
		/* Al saltar aquí desde el índice se llega con la portada ya desvanecida */
		scroll-margin-top: -75svh;
	}

	.with-intro .step:first-child::after {
		content: '';
		height: 55svh;
	}

	.with-intro .step:first-child .card {
		position: sticky;
		top: 30svh;
	}

	.intro-shell {
		position: absolute;
		inset: 0 0 auto;
		height: 100svh;
		z-index: 2;
		pointer-events: none;
	}

	/* Portada y primera tarjeta se funden siguiendo el scroll (--intro, de 0 a 1) */
	.intro {
		position: absolute;
		inset: 0;
		opacity: clamp(0, 1 - var(--intro, 1) * 1.5, 1);
		transform: translateY(calc(var(--intro, 1) * -8svh));
		will-change: opacity, transform;
	}

	/* Oscurece la imagen bajo el título. Va en la capa fija del fondo y solo se desvanece:
	   si se desplazara con el título se le vería el borde. */
	.sombra-intro {
		position: absolute;
		inset: 0;
		background: linear-gradient(0deg, var(--night), rgb(18 17 15 / 0.62) 30%, transparent 68%);
		opacity: clamp(0, 1 - var(--intro, 1) * 1.1, 1);
		pointer-events: none;
	}

	.at-start .intro {
		pointer-events: auto;
	}

	.with-intro .step:first-child .card {
		opacity: clamp(0, (var(--intro, 1) - 0.3) * 1.8, 1);
		transition: none;
	}

	.at-start .step:first-child .card {
		pointer-events: none;
	}

	.right .step {
		justify-content: flex-end;
	}

	.center .step {
		justify-content: center;
	}

	.card {
		position: relative;
		pointer-events: auto;
		max-width: 27rem;
		padding: var(--space-m) var(--space-l);
		background: color-mix(in oklab, var(--paper) 92%, transparent);
		backdrop-filter: blur(6px);
		box-shadow: 0 1.5rem 3rem -1.5rem rgb(0 0 0 / 0.35);
		opacity: 0.35;
		transition: opacity var(--duration) var(--ease-out);
	}

	.dark .card {
		background: color-mix(in oklab, var(--night) 82%, transparent);
	}

	/* Texto directamente sobre una zona oscura del fondo */
	.card.desnuda {
		background: none;
		box-shadow: none;
		backdrop-filter: none;
	}

	.is-active .card {
		opacity: 1;
	}

	/* Pantallas estrechas: la tarjeta ocupa la parte baja y deja libre el tercio
	   superior, donde FocusImage coloca el detalle del que habla. */
	@media (max-width: 50rem) {
		.step,
		.right .step,
		.center .step {
			justify-content: center;
			align-items: flex-end;
		}

		.card {
			max-width: 32rem;
		}
	}

	/* En el móvil, la misma composición que en escritorio a escala: tarjeta estrecha a un
	   lado y letra más pequeña, para que la imagen siga mandando */
	@media (max-width: 40rem) {
		.step,
		.right .step,
		.center .step {
			justify-content: flex-start;
		}

		.right .step {
			justify-content: flex-end;
		}

		.card {
			--text-base: 0.9375rem;
			--text-lg: 1.0625rem;
			--text-xl: 1.25rem;
			max-width: 84%;
			padding: var(--space-xs) var(--space-s);
			font-size: var(--text-base);
			line-height: 1.45;
		}

		/* En el móvil el texto pasa por encima del documento: necesita su fondo */
		.dark .card.desnuda {
			background: color-mix(in oklab, var(--night) 82%, transparent);
			backdrop-filter: blur(6px);
		}
	}
</style>
