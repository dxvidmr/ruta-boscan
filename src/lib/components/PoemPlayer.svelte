<!--
	Poema para leer y escuchar: el verso que suena se destaca. El texto se lee igual sin audio.
	Modo «marcar» (?marcar en la URL): mientras suena la grabación, pulsa la barra espaciadora
	al comienzo de cada verso y copia los tiempos resultantes en `tiempos`.
-->
<script lang="ts">
	import { onMount } from 'svelte';

	let {
		versos,
		tiempos = [],
		audio: audioSrc,
		estrofas = []
	}: {
		versos: string[];
		/** Segundo en que empieza cada verso */
		tiempos?: number[];
		audio: string;
		/** Índices de verso tras los que va un blanco de estrofa */
		estrofas?: number[];
	} = $props();

	let audio: HTMLAudioElement;
	let disponible = $state(false);
	let sonando = $state(false);
	let t = $state(0);
	let marcar = $state(false);
	let marcas = $state<number[]>([]);

	const actual = $derived.by(() => {
		if (!sonando && t === 0) return -1;
		let i = -1;
		for (let k = 0; k < tiempos.length; k++) if (t >= tiempos[k]) i = k;
		return i;
	});

	onMount(() => {
		// El audio puede haber cargado antes de la hidratación
		if (audio.readyState >= 1) disponible = true;
		marcar = new URLSearchParams(location.search).has('marcar');
		if (!marcar) return;
		const onKey = (e: KeyboardEvent) => {
			if (e.code !== 'Space' || !sonando) return;
			e.preventDefault();
			marcas = [...marcas, Math.round(audio.currentTime * 100) / 100];
		};
		addEventListener('keydown', onKey);
		return () => removeEventListener('keydown', onKey);
	});

	function alternar() {
		if (audio.paused) void audio.play();
		else audio.pause();
	}

	function irA(i: number) {
		if (!disponible || tiempos[i] === undefined) return;
		audio.currentTime = tiempos[i];
		void audio.play();
	}
</script>

<audio
	bind:this={audio}
	src={audioSrc}
	preload="metadata"
	bind:currentTime={t}
	onloadedmetadata={() => (disponible = true)}
	onplay={() => (sonando = true)}
	onpause={() => (sonando = false)}
	onended={() => {
		sonando = false;
		t = 0;
	}}
></audio>

<div class="poema" class:sonando>
	<div class="control">
		{#if disponible}
			<button onclick={alternar} aria-label={sonando ? 'Pausar lectura' : 'Escuchar el poema'}>
				<span class="icono" aria-hidden="true">{sonando ? '❚❚' : '▶'}</span>
				<span>{sonando ? 'Pausar' : 'Escuchar'}</span>
			</button>
		{:else}
			<span class="label">Grabación pendiente</span>
		{/if}
	</div>

	<div class="versos">
		{#each versos as verso, i (i)}
			<p class="verso" class:activo={i === actual} class:leido={i < actual}>
				{#if disponible && tiempos[i] !== undefined}
					<button class="saltar" onclick={() => irA(i)}>{verso}</button>
				{:else}
					{verso}
				{/if}
			</p>
			{#if estrofas.includes(i)}<div class="blanco"></div>{/if}
		{/each}
	</div>

	{#if marcar}
		<div class="marcas caption">
			<p>Modo marcar: barra espaciadora al empezar cada verso ({marcas.length}/{versos.length}).</p>
			<code>tiempos={JSON.stringify(marcas)}</code>
		</div>
	{/if}
</div>

<style>
	.poema {
		display: grid;
		justify-items: center;
		gap: var(--space-xl);
	}

	.control button {
		display: inline-flex;
		align-items: center;
		gap: var(--space-2xs);
		padding: var(--space-xs) var(--space-m);
		border: 0;
		border-radius: 999px;
		background: var(--ink);
		color: var(--paper);
		font-family: var(--font-sans);
		font-size: var(--text-sm);
		cursor: pointer;
		transition: background var(--duration-fast) var(--ease-out);
	}

	.control button:hover {
		background: var(--rubric);
	}

	.icono {
		font-size: 0.75em;
	}

	.versos {
		font-size: var(--text-xl);
		line-height: 1.55;
	}

	.verso {
		transition:
			color var(--duration) var(--ease-out),
			transform var(--duration) var(--ease-out);
	}

	.sonando .verso {
		color: var(--ink-faint);
	}

	.sonando .verso.leido {
		color: var(--ink-soft);
	}

	.sonando .verso.activo {
		color: var(--ink);
		transform: translateX(0.4em);
	}

	.verso.activo::before {
		content: '¶';
		position: absolute;
		margin-left: -1.4em;
		color: var(--rubric);
		font-size: 0.8em;
		line-height: 2;
	}

	.saltar {
		all: unset;
		cursor: pointer;
	}

	.saltar:focus-visible {
		outline: 2px solid var(--rubric);
		outline-offset: 2px;
	}

	.blanco {
		height: 0.9em;
	}

	.marcas {
		max-width: var(--measure);
		word-break: break-all;
	}
</style>
