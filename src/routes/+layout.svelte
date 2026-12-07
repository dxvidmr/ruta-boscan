<script lang="ts">
	import '@fontsource-variable/eb-garamond';
	import '@fontsource-variable/eb-garamond/wght-italic.css';
	import '@fontsource-variable/open-sans';
	import '@fontsource/im-fell-english/400.css';
	import '@fontsource/im-fell-english/400-italic.css';
	import '#lib/styles/tokens.css';
	import '#lib/styles/base.css';
	import Navegacion from '#lib/components/Navegacion.svelte';
	import Cargando from '#lib/components/Cargando.svelte';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<title>Boscán y la Barcelona del Renacimiento</title>
</svelte:head>

<Cargando />
<Navegacion />

{@render children()}
