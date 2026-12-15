<!--
	Mapa vinculado al scroll (MapLibre). Cada paso le da una vista: encuadre, marcadores,
	rutas por el Mediterráneo y opacidad del plano de 1806 superpuesto.
	DEMO: usa las teselas públicas de OpenFreeMap. En la versión final el mapa base irá
	en un archivo PMTiles dentro de la propia carpeta, sin depender de servicios externos.
-->
<script lang="ts">
	import { onMount, untrack } from 'svelte';
	import { asset } from '$app/paths';
	import 'maplibre-gl/dist/maplibre-gl.css';
	import { ciudades, lugares, rotuloLugar, type Vista } from '#lib/content/lugares.ts';
	import { plano1806 } from '#lib/content/planos.ts';
	import { getMedia } from '#lib/content/media.ts';
	import { idioma } from '#lib/i18n/index.ts';
	import { interfaz } from '#lib/i18n/interfaz.ts';

	let {
		vista,
		/** Si es false, el mapa está oculto: se coloca sin animación en la vista que viene */
		activa = true,
		/** Intensidad de las calles actuales elegida por el lector; si falta, la del paso */
		mezcla,
		listo = $bindable(false)
	}: { vista: Vista; activa?: boolean; mezcla?: number; listo?: boolean } = $props();

	let host: HTMLDivElement;
	let map: import('maplibre-gl').Map | undefined;
	const marcadores: {
		el: HTMLElement;
		rotulo: HTMLElement;
		nombre: string;
		escala: Vista['marcadores'];
		id: string;
	}[] = [];

	const reducido = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
	const barcelona = ciudades[0].coord;

	/** Arco suave entre dos puntos, para que las rutas no parezcan rectas de regla */
	function arco(a: [number, number], b: [number, number], n = 48) {
		const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
		const c: [number, number] = [a[0] + dx / 2 - dy * 0.18, a[1] + dy / 2 + dx * 0.18];
		return Array.from({ length: n + 1 }, (_, i) => {
			const t = i / n;
			const u = 1 - t;
			return [
				u * u * a[0] + 2 * u * t * c[0] + t * t * b[0],
				u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]
			];
		});
	}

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
				center: vista.centro,
				zoom: vista.zoom,
				interactive: false,
				attributionControl: { compact: true },
				locale: {
					'Map.Title': interfaz[$idioma].mapa,
					'AttributionControl.ToggleAttribution': interfaz[$idioma].atribucion
				}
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

				map.addSource('rutas', {
					type: 'geojson',
					data: {
						type: 'FeatureCollection',
						features: ciudades.slice(1).map((c) => ({
							type: 'Feature',
							properties: { nombre: c.nombre },
							geometry: { type: 'LineString', coordinates: arco(barcelona, c.coord) }
						}))
					}
				});
				map.addLayer({
					id: 'rutas',
					type: 'line',
					source: 'rutas',
					filter: ['in', ['get', 'nombre'], ['literal', []]],
					layout: { 'line-cap': 'round' },
					paint: { 'line-color': '#9b2c1f', 'line-width': 1.5, 'line-dasharray': [2, 3] }
				});

				map.addSource('plano', {
					type: 'image',
					url: getMedia(plano1806.media).src,
					coordinates: plano1806.esquinas
				});
				map.addLayer({
					id: 'plano',
					type: 'raster',
					source: 'plano',
					paint: {
						'raster-opacity': 0,
						'raster-opacity-transition': { duration: 1400, delay: 0 },
						'raster-fade-duration': 0
					}
				});

				// Las calles de hoy, en trazo fino de rúbrica, por encima del plano antiguo
				map.addLayer({
					id: 'calles-hoy',
					type: 'line',
					source: 'openmaptiles',
					'source-layer': 'transportation',
					// Calles con tráfico y calles peatonales; fuera aceras, pasajes y servicios
					filter: [
						'any',
						[
							'in',
							['get', 'class'],
							['literal', ['minor', 'tertiary', 'secondary', 'primary', 'trunk']]
						],
						['==', ['get', 'subclass'], 'pedestrian']
					],
					layout: { 'line-join': 'round', 'line-cap': 'round' },
					paint: {
						'line-color': '#9b2c1f',
						'line-width': ['interpolate', ['linear'], ['zoom'], 14, 0.5, 18, 1.4],
						'line-opacity': 0,
						'line-opacity-transition': { duration: 1400, delay: 0 }
					}
				});

				// Calles marcadas enteras cuando no se sabe el punto exacto de la casa
				map.addLayer({
					id: 'trazos',
					type: 'line',
					source: 'openmaptiles',
					'source-layer': 'transportation_name',
					filter: ['in', ['get', 'name'], ['literal', []]],
					layout: { 'line-join': 'round', 'line-cap': 'round' },
					paint: {
						'line-color': '#9b2c1f',
						'line-width': ['interpolate', ['linear'], ['zoom'], 14, 4, 18, 14],
						'line-opacity': 0.7
					}
				});

				listo = true;
				aplicar(vista, false);
			});

			const crear = (
				texto: string,
				coord: [number, number],
				escala: Vista['marcadores'],
				id: string
			) => {
				const el = document.createElement('div');
				el.className = 'marcador';
				// MapLibre fija `opacity` en línea sobre el elemento del marcador: la visibilidad
				// se controla en un envoltorio interior para que no la anule.
				el.innerHTML =
					'<span class="contenido"><span class="punto"></span><span class="nombre"></span></span>';
				const rotulo = el.querySelector<HTMLElement>('.nombre')!;
				rotulo.textContent = rotuloLugar(id, texto, $idioma);
				new maplibregl.Marker({ element: el, anchor: 'left', offset: [-6, 0] })
					.setLngLat(coord)
					.addTo(map!);
				marcadores.push({ el, rotulo, nombre: texto, escala, id });
			};
			for (const c of ciudades) crear(c.nombre, c.coord, 'mediterraneo', c.nombre);
			// Solo llevan punto los lugares cuya posición se conoce; los demás se marcan por la calle
			for (const l of lugares.filter(
				(l) => l.escala === 'ciudad' && l.zoom > 16 && (!l.trazado || l.exacto)
			))
				crear(l.nombre, l.coord, 'ciudad', l.id);
		});
		return () => {
			cancelled = true;
			map?.remove();
		};
	});

	$effect(() => {
		const actual = $idioma;
		for (const { id, nombre, rotulo } of marcadores) {
			rotulo.textContent = rotuloLugar(id, nombre, actual);
		}
		if (!listo) return;
		const ui = interfaz[actual];
		map?.getCanvas().setAttribute('aria-label', ui.mapa);
		const atribucion = host.querySelector('.maplibregl-ctrl-attrib-button');
		atribucion?.setAttribute('aria-label', ui.atribucion);
		atribucion?.setAttribute('title', ui.atribucion);
	});

	function aplicar(v: Vista, animar: boolean) {
		if (!map) return;
		for (const m of marcadores) {
			// En la ciudad solo se ve el punto del paso: los demás, sobre un plano que no
			// coincide del todo con el actual, despistan
			m.el.classList.toggle(
				'visible',
				activa &&
					m.escala === v.marcadores &&
					(m.id === v.activo || (v.ciudades ?? []).includes(m.id))
			);
			m.el.classList.toggle('activo', m.id === v.activo);
		}
		if (map.getLayer('rutas')) {
			map.setFilter('rutas', ['in', ['get', 'nombre'], ['literal', v.rutas ?? []]]);
			map.setFilter('trazos', ['in', ['get', 'name'], ['literal', v.trazos ?? []]]);
			pintar(v, mezcla, false);
		}
		// Las tarjetas tapan un lado (en móvil, la parte baja): el encuadre se centra en el resto
		const ancho = host.clientWidth;
		const alto = host.clientHeight;
		const padding =
			ancho > 800
				? { top: 0, bottom: 0, right: 0, left: Math.min(ancho * 0.38, 30 * 16) }
				: { top: 64, left: 0, right: 0, bottom: alto * 0.42 };
		// Las vistas del Mediterráneo están pensadas para unos 800 px libres de ancho: en
		// pantallas más estrechas se aleja el zoom para que sigan cabiendo las ciudades (en
		// móvil, algo más, porque los nombres quedan a la derecha de cada punto).
		const libre = ancho - padding.left;
		const ajuste =
			v.marcadores === 'mediterraneo' && libre > 0
				? Math.max(-2, Math.min(0, Math.log2(libre / (ancho > 800 ? 800 : 1100))))
				: ancho < 640
					? -0.7 // en el móvil, las calles con algo más de contexto alrededor
					: 0;
		const destino = {
			center: v.centro,
			zoom: v.zoom + ajuste,
			pitch: v.pitch ?? 0,
			bearing: v.bearing ?? 0,
			padding
		};
		if (animar && !reducido()) map.flyTo({ ...destino, duration: 3200, essential: false });
		else map.jumpTo(destino);
	}

	/**
	 * Mezcla del plano de 1806 con las calles actuales: con c = 0 solo se ve el plano; al
	 * subir, las calles de hoy se marcan más fuertes y el plano se aclara.
	 */
	function pintar(v: Vista, m: number | undefined, inmediato: boolean) {
		if (!map?.getLayer('plano')) return;
		const c = m ?? v.calles ?? 0;
		const plano = (v.plano ?? 0) * (1 - 0.55 * c);
		const duracion = { duration: inmediato ? 0 : 1400, delay: 0 };
		map.setPaintProperty('plano', 'raster-opacity-transition', duracion);
		map.setPaintProperty('calles-hoy', 'line-opacity-transition', duracion);
		map.setPaintProperty('plano', 'raster-opacity', plano);
		map.setPaintProperty('calles-hoy', 'line-opacity', v.plano ? c * 0.8 : 0);
		map.setPaintProperty('calles-hoy', 'line-width', [
			'interpolate',
			['linear'],
			['zoom'],
			14,
			0.5 + c,
			18,
			1.4 + 2 * c
		]);
	}

	$effect(() => {
		const v = vista;
		const a = activa;
		// La mezcla se lee dentro, pero cambiarla no debe volver a encuadrar el mapa
		untrack(() => aplicar(v, a));
	});

	// Al mover el control solo cambian las capas, sin volver a encuadrar
	let mezclaPrevia: number | undefined;
	$effect(() => {
		const m = mezcla;
		if (m === mezclaPrevia) return;
		mezclaPrevia = m;
		if (m !== undefined) pintar(vista, m, true);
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
