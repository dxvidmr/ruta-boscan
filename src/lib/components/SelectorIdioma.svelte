<script lang="ts">
	import { replaceState } from '$app/navigation';
	import { page } from '$app/state';
	import { cambiarIdioma, idioma, idiomas, type Idioma } from '#lib/i18n/index.ts';
	import { interfaz } from '#lib/i18n/interfaz.ts';
	import Desplegable from './Desplegable.svelte';

	const etiqueta = $derived(interfaz[$idioma].idioma);

	function seleccionar(nuevo: Idioma) {
		const url = new URL(location.href);
		url.searchParams.set('lang', nuevo);
		replaceState(url, page.state);
		cambiarIdioma(nuevo);
	}
</script>

<Desplegable {etiqueta}>
	{#snippet disparador()}
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			stroke-width="1.5"
			stroke-linecap="round"
			stroke-linejoin="round"
			aria-hidden="true"
		>
			<path d="M3 5h11M8.5 3v2M5 8c1.4 2.8 3.8 5 6.5 6M12 5c-.6 4-4.1 8-8.5 10" />
			<path d="m13 21 4-9 4 9m-6.7-3h5.4" />
		</svg>
		<span class="codigo">{$idioma}</span>
	{/snippet}
	{#snippet opciones(cerrar)}
		{#each Object.entries(idiomas) as [codigo, nombre] (codigo)}
			<button
				type="button"
				lang={codigo}
				aria-pressed={codigo === $idioma}
				onclick={() => {
					seleccionar(codigo as Idioma);
					cerrar();
				}}
			>
				{nombre}
			</button>
		{/each}
	{/snippet}
</Desplegable>

<style>
	svg {
		width: 1.125rem;
		height: 1.125rem;
	}

	.codigo {
		text-transform: uppercase;
	}

	button {
		display: block;
		width: 100%;
		min-height: 2rem;
		padding-inline: var(--space-2xs);
		border: 0;
		background: transparent;
		text-align: start;
		font-family: var(--font-sans);
		font-size: var(--text-xs);
		cursor: pointer;
	}

	button:hover {
		background: var(--paper-deep);
	}

	button[aria-pressed='true'] {
		color: var(--rubric);
	}
</style>
