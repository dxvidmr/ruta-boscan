<!--
	Barra fija de toda la web: el título lleva al principio y «Índice» abre las secciones
	del recorrido para saltar a cualquiera de ellas dentro del mismo scroll.
-->
<script lang="ts">
	import { resolve } from '$app/paths';
	import { secciones, type Seccion } from '#lib/content/secciones.ts';

	let dialog: HTMLDialogElement;
	let abierto = $state(false);
	let actual = $state<Seccion | undefined>();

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

<nav class="bar" aria-label="Navegación principal">
	<a class="home label" href={resolve('/')}>Boscán y la Barcelona del Renacimiento</a>
	<button class="label" onclick={abrir} aria-haspopup="dialog" aria-expanded={abierto}>
		Índice
	</button>
</nav>

<!-- Un clic en el fondo (fuera del panel) también cierra; con teclado, Esc -->
<dialog
	bind:this={dialog}
	class="indice"
	aria-label="Índice"
	onclose={() => (abierto = false)}
	onclick={(e) => e.target === dialog && cerrar()}
>
	<div class="panel">
		<button class="cerrar label" onclick={cerrar}>Cerrar</button>
		<ol>
			{#each secciones as s (s.id)}
				<li>
					<a
						href="{resolve('/')}#{s.id}"
						aria-current={actual === s.id ? 'location' : undefined}
						onclick={cerrar}
					>
						<span class="numero antigua">{s.numero}</span>
						<span class="texto">
							<span class="nombre">{s.titulo}</span>
							<span class="resumen">{s.resumen}</span>
						</span>
					</a>
				</li>
			{/each}
		</ol>
		<footer class="pie caption">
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
		display: flex;
		justify-content: space-between;
		align-items: baseline;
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
		text-decoration: none;
	}

	/* En el móvil el título cabe en una línea con algo menos de espaciado */
	@media (max-width: 40rem) {
		.home {
			min-width: 0;
			overflow: hidden;
			white-space: nowrap;
			text-overflow: ellipsis;
			font-size: 0.6875rem;
			letter-spacing: 0.06em;
		}
	}

	.bar button {
		padding: 0;
		border: 0;
		background: none;
		cursor: pointer;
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

	.cerrar {
		justify-self: end;
		padding: 0;
		border: 0;
		background: none;
		color: var(--ink-soft);
		cursor: pointer;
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
		gap: var(--space-s);
		text-decoration: none;
	}

	.numero {
		font-size: var(--text-xl);
		line-height: 1.2;
		color: var(--rubric);
	}

	.texto {
		display: grid;
		gap: var(--space-3xs);
	}

	.nombre {
		font-size: var(--text-lg);
		line-height: var(--leading-snug);
		transition: color var(--duration-fast) var(--ease-out);
	}

	.resumen {
		font-size: var(--text-sm);
		color: var(--ink-soft);
	}

	/* El pie queda al fondo del panel */
	.pie {
		align-self: end;
		display: grid;
		gap: var(--space-3xs);
		color: var(--ink-soft);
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
