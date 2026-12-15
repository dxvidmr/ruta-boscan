<!--
	Marca el grado de certeza de lo que se muestra: la distinción entre lo documentado,
	lo probable y lo comparable debe verse siempre, no solo leerse.
-->
<script lang="ts" module>
	export type Nivel = 'documentado' | 'probable' | 'comparable' | 'ilustrativo';
</script>

<script lang="ts">
	import { idioma } from '#lib/i18n/index.ts';
	import { interfaz } from '#lib/i18n/interfaz.ts';

	let { nivel }: { nivel: Nivel } = $props();
</script>

<span class="certeza label {nivel}">{interfaz[$idioma].certeza[nivel]}</span>

<style>
	.certeza {
		display: inline-flex;
		align-items: center;
		gap: 0.5em;
		color: inherit;
		opacity: 0.8;
	}

	.certeza::before {
		content: '';
		width: 0.55em;
		height: 0.55em;
		border-radius: 50%;
		background: currentColor;
	}

	.documentado::before {
		background: var(--rubric);
	}

	.probable::before {
		background: transparent;
		box-shadow: inset 0 0 0 1.5px var(--rubric);
	}

	.comparable::before,
	.ilustrativo::before {
		background: transparent;
		box-shadow: inset 0 0 0 1.5px currentColor;
	}
</style>
