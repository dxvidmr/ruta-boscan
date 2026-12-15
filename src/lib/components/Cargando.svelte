<!--
	Pantalla de carga: tapa la web hasta que han llegado las imágenes y las fuentes, para que
	el recorrido no se abra con el fondo vacío. Va en el HTML prerenderizado, así que se ve
	desde el primer instante; si algo se retrasa demasiado, se retira igualmente.
-->
<script lang="ts">
	import { onMount } from 'svelte';
	import { idioma } from '#lib/i18n/index.ts';
	import { interfaz } from '#lib/i18n/interfaz.ts';

	const ui = $derived(interfaz[$idioma]);

	/** Pasado este tiempo se entra aunque falte algo por cargar */
	const ESPERA_MAXIMA = 15000;

	let cargado = $state(false);
	let retirado = $state(false);

	onMount(() => {
		document.documentElement.classList.add('cargando');

		const pagina = new Promise<void>((listo) => {
			if (document.readyState === 'complete') listo();
			else addEventListener('load', () => listo(), { once: true });
		});
		const limite = new Promise<void>((listo) => setTimeout(listo, ESPERA_MAXIMA));

		let cancelado = false;
		void Promise.race([Promise.all([pagina, document.fonts.ready]), limite]).then(() => {
			if (cancelado) return;
			cargado = true;
			document.documentElement.classList.remove('cargando');
			// Por si el fundido no llega a avisar (pestaña en segundo plano, movimiento reducido)
			setTimeout(() => (retirado = true), 1000);
		});
		return () => {
			cancelado = true;
			document.documentElement.classList.remove('cargando');
		};
	});
</script>

<svelte:head>
	<!-- Sin JavaScript no hay quien la retire: se oculta desde el principio -->
	<noscript>
		<style>
			.cargador {
				display: none !important;
			}
		</style>
	</noscript>
</svelte:head>

{#if !retirado}
	<div
		class="cargador"
		class:fuera={cargado}
		role="status"
		aria-live="polite"
		ontransitionend={() => cargado && (retirado = true)}
	>
		<p class="titulo">{ui.portada[0]}<br />{ui.portada[1]}</p>
		<span class="barra" aria-hidden="true"></span>
		<span class="visually-hidden">{cargado ? ui.cargado : ui.cargando}</span>
	</div>
{/if}

<style>
	.cargador {
		position: fixed;
		inset: 0;
		z-index: 100;
		display: grid;
		place-content: center;
		justify-items: center;
		gap: var(--space-l);
		background: var(--night);
		color: var(--night-ink);
		transition: opacity 700ms var(--ease-out);
	}

	.cargador.fuera {
		opacity: 0;
		pointer-events: none;
	}

	.titulo {
		font-size: var(--text-xl);
		line-height: var(--leading-snug);
		text-align: center;
	}

	/* Una línea fina en rojo de rúbrica que recorre el ancho una y otra vez */
	.barra {
		position: relative;
		width: 9rem;
		height: 1px;
		overflow: hidden;
		background: color-mix(in oklab, var(--night-ink) 18%, transparent);
	}

	.barra::after {
		content: '';
		position: absolute;
		inset: 0;
		width: 40%;
		background: var(--rubric);
		animation: recorrer 1.4s var(--ease-in-out) infinite;
	}

	@keyframes recorrer {
		from {
			translate: -100% 0;
		}
		to {
			translate: 250% 0;
		}
	}

	/* Mientras carga no se puede bajar por la página que hay debajo */
	:global(html.cargando) {
		overflow: hidden;
	}

	@media (prefers-reduced-motion: reduce) {
		.barra::after {
			animation-duration: 4s;
		}
	}
</style>
