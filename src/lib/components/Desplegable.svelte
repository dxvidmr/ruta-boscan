<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		etiqueta,
		disparador,
		opciones
	}: {
		etiqueta: string;
		disparador: Snippet;
		opciones: Snippet<[() => void]>;
	} = $props();

	let desplegable: HTMLDetailsElement;
	let boton: HTMLElement;
	let abierto = $state(false);

	function cerrar() {
		abierto = false;
		boton.focus();
	}

	function cerrarFuera(e: PointerEvent | FocusEvent) {
		const destino = e instanceof FocusEvent ? e.relatedTarget : e.target;
		if (abierto && destino instanceof Node && !desplegable.contains(destino)) abierto = false;
	}

	function alPulsar(e: KeyboardEvent) {
		if (
			abierto &&
			e.key === 'Escape' &&
			e.target instanceof Node &&
			desplegable.contains(e.target)
		) {
			e.preventDefault();
			cerrar();
		}
	}
</script>

<svelte:document onpointerdown={cerrarFuera} onkeydown={alPulsar} />

<details bind:this={desplegable} bind:open={abierto} onfocusout={cerrarFuera}>
	<summary
		class="boton-barra boton-barra--sin-marco"
		bind:this={boton}
		aria-label={etiqueta}
		title={etiqueta}
	>
		{@render disparador()}
		<svg class="flecha" viewBox="0 0 12 12" fill="none" stroke="currentColor" aria-hidden="true">
			<path d="m3 4.5 3 3 3-3" />
		</svg>
	</summary>
	<div class="opciones">{@render opciones(cerrar)}</div>
</details>

<style>
	details {
		position: relative;
	}

	details[open] {
		z-index: 1;
	}

	summary {
		list-style: none;
	}

	summary::-webkit-details-marker {
		display: none;
	}

	.flecha {
		width: 0.75rem;
		height: 0.75rem;
	}

	details[open] .flecha {
		rotate: 180deg;
	}

	.opciones {
		position: absolute;
		inset-block-start: calc(100% + var(--space-3xs));
		inset-inline: var(--desplegable-inicio, auto) var(--desplegable-fin, 0);
		width: max-content;
		min-width: 100%;
		padding: var(--space-3xs);
		border: 1px solid var(--hairline);
		border-radius: 0.2rem;
		background: var(--paper);
		color: var(--ink);
		box-shadow: 0 0.5rem 1.5rem rgb(0 0 0 / 22%);
	}
</style>
