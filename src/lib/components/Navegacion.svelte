<!--
	Barra fija de toda la web: el título lleva al principio y «Índice» abre las secciones
	del recorrido para saltar a cualquiera de ellas dentro del mismo scroll.
-->
<script lang="ts">
	import { asset, resolve } from '$app/paths';
	import SelectorIdioma from './SelectorIdioma.svelte';
	import { getControlPlano } from '#lib/content/control-plano.ts';
	import { secciones, type Seccion } from '#lib/content/secciones.ts';
	import { idioma } from '#lib/i18n/index.ts';
	import { interfaz } from '#lib/i18n/interfaz.ts';

	let dialog: HTMLDialogElement;
	let abierto = $state(false);
	let actual = $state<Seccion | undefined>();
	const ui = $derived(interfaz[$idioma]);
	const inicio = $derived(resolve('/') + ($idioma === 'ca' ? '?lang=ca' : ''));
	const controlPlano = getControlPlano();

	/** La sección que se está leyendo: la última cuyo comienzo ya ha pasado por la pantalla */
	function seccionActual() {
		let ultima: Seccion | undefined;
		for (const s of secciones) {
			const el = document.getElementById(s.id);
			if (el && el.getBoundingClientRect().top <= innerHeight * 0.6) ultima = s.id;
		}
		return ultima;
	}

	function abrir() {
		actual = seccionActual();
		dialog.showModal();
		abierto = true;
	}

	function cerrar() {
		dialog.close();
	}
</script>

<nav class="bar" aria-label={ui.navegacion}>
	<a class="home label" href={inicio} aria-label={`${ui.inicio} · ${ui.titulo}`}>{ui.titulo}</a>
	{#if $controlPlano}
		<label class="plano">
			<span>1806</span>
			<input
				type="range"
				min="0"
				max="1"
				step="0.01"
				value={$controlPlano.valor}
				oninput={(e) => $controlPlano?.cambiar(e.currentTarget.valueAsNumber)}
				aria-label={ui.calles}
			/>
			<span>{ui.hoy}</span>
		</label>
	{/if}
	<div class="accesos">
		<SelectorIdioma />
		<button
			type="button"
			class="boton-barra boton-barra--sin-marco boton-indice"
			onclick={abrir}
			aria-haspopup="dialog"
			aria-expanded={abierto}
		>
			{ui.indice}
		</button>
	</div>
</nav>

<!-- Un clic en el fondo (fuera del panel) también cierra; con teclado, Esc -->
<dialog
	bind:this={dialog}
	class="indice"
	aria-label={ui.indice}
	onclose={() => (abierto = false)}
	onclick={(e) => e.target === dialog && cerrar()}
>
	<div class="panel">
		<div class="panel-cabecera">
			<SelectorIdioma />
			<button type="button" class="boton-barra boton-barra--sin-marco boton-indice" onclick={cerrar}>
				{ui.cerrar}
			</button>
		</div>
		<ol>
			{#each secciones as s (s.id)}
				<li>
					<a
						href="{inicio}#{s.id}"
						aria-current={actual === s.id ? 'location' : undefined}
						onclick={cerrar}
					>
						<span class="numero antigua">{s.numero}</span>
						<span class="nombre" lang={s.id === 'soneto' ? 'es' : undefined}>
							{s.titulo[$idioma]}
						</span>
					</a>
				</li>
			{/each}
		</ol>
		<footer class="pie caption">
			<img
				class="logo-departamento"
				src={asset('media/logodeptnegro.svg')}
				alt="Departament de Filologia Espanyola, Universitat Autònoma de Barcelona"
				lang="ca"
			/>
			<p>© 2026 David Merino Recalde</p>
			<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- enlace externo -->
			<p><a href="https://dfe.uab.cat/beyr/" target="_blank" rel="noopener">dfe.uab.cat/beyr</a></p>
		</footer>
	</div>
</dialog>

<style>
	.bar {
		position: fixed;
		inset: 0 0 auto;
		z-index: 10;
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto auto;
		align-items: center;
		gap: var(--space-s);
		padding: var(--space-s) var(--gutter) var(--space-m);
		color: var(--night-ink);
		pointer-events: none;
	}

	/* Fondo difuminado bajo el título y el índice: desenfoca y oscurece lo que pasa por
	   detrás y se desvanece hacia abajo, sin línea de corte. */
	.bar::before {
		content: '';
		position: absolute;
		inset: 0 0 -0.5rem;
		z-index: -1;
		background: linear-gradient(
			to bottom,
			color-mix(in oklab, var(--night) 60%, transparent),
			color-mix(in oklab, var(--night) 25%, transparent)
		);
		backdrop-filter: blur(10px);
		-webkit-backdrop-filter: blur(10px);
		mask-image: linear-gradient(to bottom, black 55%, transparent);
	}

	.bar > * {
		color: inherit;
		pointer-events: auto;
	}

	.home {
		grid-column: 1;
		color: inherit;
		text-decoration: none;
	}

	.accesos {
		grid-column: 3;
		display: flex;
		align-items: center;
		gap: var(--space-s);
	}

	.boton-indice {
		text-transform: uppercase;
		letter-spacing: var(--tracking-caps);
	}

	.plano {
		grid-column: 2;
		display: flex;
		align-items: center;
		gap: var(--space-2xs);
		min-height: 2rem;
		padding-inline: var(--space-2xs);
		border: 1px solid color-mix(in srgb, currentColor 32%, transparent);
		border-radius: 0.2rem;
		font-family: var(--font-sans);
		font-size: var(--text-xs);
	}

	.plano input {
		width: clamp(5rem, 11vw, 9rem);
		margin: 0;
		accent-color: var(--night-ink);
		cursor: pointer;
	}

	@media (max-width: 46rem) {
		.bar {
			grid-template-columns: minmax(0, 1fr) auto;
		}

		.accesos {
			grid-area: 1 / 2;
		}

		.plano {
			grid-area: 2 / 1 / auto / -1;
			justify-self: end;
		}

		.plano input {
			width: clamp(6rem, 28vw, 9rem);
		}
	}

	@media (max-width: 40rem) {
		.bar,
		.accesos {
			gap: var(--space-xs);
		}

		.home {
			white-space: nowrap;
			font-size: min(0.6875rem, 2.6vw);
			letter-spacing: 0.04em;
			min-width: 0;
			overflow: hidden;
			text-overflow: ellipsis;
		}
	}

	/* Panel lateral sobre papel */
	.indice {
		inset: 0 0 0 auto;
		width: min(30rem, 100vw);
		height: 100svh;
		max-width: none;
		max-height: none;
		margin: 0;
		padding: 0;
		border: 0;
		background: var(--paper);
		color: var(--ink);
	}

	.indice::backdrop {
		background: color-mix(in oklab, var(--night) 55%, transparent);
	}

	.indice[open] {
		animation: entrar var(--duration) var(--ease-out);
	}

	@keyframes entrar {
		from {
			transform: translateX(2rem);
			opacity: 0;
		}
	}

	.panel {
		display: grid;
		grid-template-rows: auto auto 1fr;
		gap: var(--space-xl);
		min-height: 100%;
		padding: var(--space-s) var(--gutter) var(--space-2xl);
	}

	.panel-cabecera {
		--desplegable-inicio: 0;
		--desplegable-fin: auto;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-xs);
	}

	ol {
		list-style: none;
		padding: 0;
		display: grid;
		gap: var(--space-l);
	}

	ol a {
		display: grid;
		grid-template-columns: 2.5rem 1fr;
		align-items: baseline;
		gap: var(--space-s);
		text-decoration: none;
	}

	.numero {
		font-size: var(--text-xl);
		line-height: 1.2;
		color: var(--rubric);
	}

	.nombre {
		font-size: var(--text-lg);
		line-height: var(--leading-snug);
		transition: color var(--duration-fast) var(--ease-out);
	}

	/* El pie queda al fondo del panel */
	.pie {
		align-self: end;
		display: grid;
		gap: var(--space-3xs);
		color: var(--ink-soft);
	}

	.logo-departamento {
		width: min(100%, 17rem);
		aspect-ratio: 857.8 / 156.24;
		margin-bottom: var(--space-xs);
	}

	.pie a {
		color: inherit;
	}

	.pie a:hover {
		color: var(--rubric);
	}

	ol a:hover .nombre,
	[aria-current='location'] .nombre {
		color: var(--rubric);
	}
</style>
