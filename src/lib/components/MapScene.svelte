<!--
	Mapa vinculado al scroll (MapLibre). Cada paso vuela a un lugar.
	DEMO: usa las teselas públicas de OpenFreeMap. En la versión final el mapa base irá
	en un archivo PMTiles dentro de la propia carpeta, sin depender de servicios externos.
-->
<script lang="ts">
	import { onMount } from 'svelte';
	import { asset } from '$app/paths';
	import 'maplibre-gl/dist/maplibre-gl.css';
	import { ciudades, lugares, type Lugar } from '#lib/content/lugares.ts';

	let { lugar }: { lugar: Lugar } = $props();

	let host: HTMLDivElement;
	let map: import('maplibre-gl').Map | undefined;
	let marcadores: { el: HTMLElement; escala: Lugar['escala']; id?: string }[] = [];
	let listo = $state(false);

	const reducido = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

	onMount(() => {
		let cancelled = false;
		void import('maplibre-gl').then((maplibregl) => {
			if (cancelled) return;
			// El worker se sirve desde static/vendor (ver scripts/copy-vendor.js)
			maplibregl.setWorkerUrl(
				new URL(asset('vendor/maplibre/maplibre-gl-worker.js'), location.href).href
			);
			map = new maplibregl.Map({
				container: host,
				style: 'https://tiles.openfreemap.org/styles/positron',
				center: lugar.coord,
				zoom: lugar.zoom,
				interactive: false,
				attributionControl: { compact: true }
			});

			map.on('style.load', () => {
				if (!map) return;
				// Paleta de papel y tinta sobre el estilo base
				for (const layer of map.getStyle().layers) {
					if (layer.type === 'background')
						map.setPaintProperty(layer.id, 'background-color', '#f6f3ec');
					if (layer.id.includes('water') && layer.type === 'fill')
						map.setPaintProperty(layer.id, 'fill-color', '#dcd6c8');
					// Minimal: fuera rótulos de países, ciudades y puntos de interés; quedan las calles
					if (
						layer.type === 'symbol' &&
						/^label_|water_name|waterway|shield|airport/.test(layer.id)
					)
						map.setLayoutProperty(layer.id, 'visibility', 'none');
				}
				listo = true;
			});

			const crear = (
				texto: string,
				coord: [number, number],
				escala: Lugar['escala'],
				id?: string
			) => {
				const el = document.createElement('div');
				el.className = 'marcador';
				// MapLibre fija `opacity` en línea sobre el elemento del marcador: la visibilidad
				// se controla en un envoltorio interior para que no la anule.
				el.innerHTML = `<span class="contenido"><span class="punto"></span><span class="nombre">${texto}</span></span>`;
				new maplibregl.Marker({ element: el, anchor: 'left', offset: [-6, 0] })
					.setLngLat(coord)
					.addTo(map!);
				marcadores.push({ el, escala, id });
			};
			for (const c of ciudades) crear(c.nombre, c.coord, 'mediterraneo');
			for (const l of lugares.filter((l) => l.escala === 'ciudad' && l.zoom > 16))
				crear(l.nombre, l.coord, 'ciudad', l.id);
			actualizar();
		});
		return () => {
			cancelled = true;
			map?.remove();
		};
	});

	function actualizar() {
		for (const m of marcadores) {
			m.el.classList.toggle('visible', m.escala === lugar.escala);
			m.el.classList.toggle('activo', m.id === lugar.id);
		}
	}

	$effect(() => {
		const l = lugar;
		if (!map) return;
		actualizar();
		map.flyTo({
			center: l.coord,
			zoom: l.zoom,
			pitch: l.pitch ?? 0,
			bearing: l.bearing ?? 0,
			duration: reducido() ? 0 : 3200,
			essential: false
		});
	});
</script>

<div class="mapa" class:listo bind:this={host}></div>

<style>
	.mapa {
		position: absolute;
		inset: 0;
		opacity: 0;
		transition: opacity var(--duration-slow) var(--ease-out);
	}

	.mapa.listo {
		opacity: 1;
	}

	.mapa :global(.marcador) {
		pointer-events: none;
	}

	.mapa :global(.contenido) {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		opacity: 0;
		visibility: hidden;
		transition:
			opacity var(--duration) var(--ease-out),
			visibility 0s linear var(--duration);
	}

	.mapa :global(.marcador.visible .contenido) {
		opacity: 1;
		visibility: visible;
		transition:
			opacity var(--duration) var(--ease-out),
			visibility 0s;
	}

	.mapa :global(.punto) {
		width: 0.7rem;
		height: 0.7rem;
		border-radius: 50%;
		background: var(--paper);
		box-shadow: inset 0 0 0 2px var(--rubric);
		transition: transform var(--duration) var(--ease-out);
	}

	.mapa :global(.nombre) {
		font-family: var(--font-sans);
		font-size: var(--text-xs);
		font-weight: 500;
		letter-spacing: 0.04em;
		color: var(--ink-soft);
		text-shadow:
			0 0 3px var(--paper),
			0 0 6px var(--paper);
		white-space: nowrap;
	}

	.mapa :global(.activo .punto) {
		background: var(--rubric);
		transform: scale(1.5);
	}

	.mapa :global(.activo .nombre) {
		color: var(--ink);
		font-size: var(--text-sm);
	}
</style>
