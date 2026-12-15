<script lang="ts">
	import { onMount } from 'svelte';
	import { writable } from 'svelte/store';
	import '@fontsource-variable/eb-garamond';
	import '@fontsource-variable/eb-garamond/wght-italic.css';
	import '@fontsource-variable/open-sans';
	import '@fontsource/im-fell-english/400.css';
	import '@fontsource/im-fell-english/400-italic.css';
	import '#lib/styles/tokens.css';
	import '#lib/styles/base.css';
	import Navegacion from '#lib/components/Navegacion.svelte';
	import Cargando from '#lib/components/Cargando.svelte';
	import { setControlPlano } from '#lib/content/control-plano.ts';
	import { cambiarIdioma, idioma, idiomaGuardado } from '#lib/i18n/index.ts';
	import { interfaz } from '#lib/i18n/interfaz.ts';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	setControlPlano(writable());
	onMount(() => cambiarIdioma(idiomaGuardado()));
</script>

<svelte:head>
	<title>{interfaz[$idioma].titulo}</title>
</svelte:head>

<Cargando />
<Navegacion />

{@render children()}
