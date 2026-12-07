<!--
	Barra fija de toda la web: el título lleva al principio y «Índice» abre la lista de
	recorridos para saltar de uno a otro. La lectura normal sigue el scroll y el «Siguiente»
	del final de cada recorrido.
-->
<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { muestras } from '#lib/content/muestras.ts';

	let dialog: HTMLDialogElement;
	let abierto = $state(false);

	const actual = $derived(page.route.id);

	function abrir() {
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
	aria-label="Índice de recorridos"
	onclose={() => (abierto = false)}
	onclick={(e) => e.target === dialog && cerrar()}
>
	<div class="panel">
		<button class="cerrar label" onclick={cerrar}>Cerrar</button>
		<ol>
			{#each muestras as m (m.slug)}
				{@const ruta = `/${m.slug}`}
				<li>
					<a
						href={resolve(`/${m.slug}`)}
						aria-current={actual === ruta ? 'page' : undefined}
						onclick={cerrar}
					>
						<span class="numero antigua">{m.numero}</span>
						<span class="texto">
							<span class="nombre">{m.titulo}</span>
							<span class="resumen">{m.resumen}</span>
						</span>
					</a>
				</li>
			{/each}
		</ol>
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
		padding: var(--space-s) var(--gutter);
		color: var(--night-ink);
		mix-blend-mode: difference;
		pointer-events: none;
	}

	.bar > * {
		color: inherit;
		pointer-events: auto;
	}

	.home {
		text-decoration: none;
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
		align-content: start;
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

	ol a:hover .nombre,
	[aria-current='page'] .nombre {
		color: var(--rubric);
	}
</style>
