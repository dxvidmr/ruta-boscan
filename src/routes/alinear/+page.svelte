<!--
	Herramienta de trabajo, solo en desarrollo (en el build la página queda vacía): ajustar
	a mano la superposición del plano de 1806 sobre el mapa actual.
	- Mover, girar y escalar con el teclado.
	- O marcar pares de puntos (primero en el plano, luego el mismo sitio en el mapa actual)
	  y ajustar con tres o más.
	Las esquinas resultantes se copian en src/lib/content/planos.ts. También quedan en
	window.__alineado y en localStorage ('alinear-1806').
-->
<script lang="ts">
	import { onMount } from 'svelte';
	import { asset } from '$app/paths';
	import 'maplibre-gl/dist/maplibre-gl.css';
	import type { Feature, FeatureCollection } from 'geojson';
	import { plano1806 } from '#lib/content/planos.ts';
	import { getMedia } from '#lib/content/media.ts';

	const dev = import.meta.env.DEV;

	type P = [number, number];
	type Esquinas = [P, P, P, P];

	const media = getMedia(plano1806.media);
	const W = media.width;
	const H = media.height;
	// Metros por grado a esta latitud
	const MX = 83500;
	const MY = 111200;

	let host = $state<HTMLDivElement>();
	let map: import('maplibre-gl').Map | undefined;
	const guardadas =
		dev && typeof localStorage !== 'undefined' ? localStorage.getItem('alinear-1806') : null;
	let esquinas = $state<Esquinas>(
		guardadas ? (JSON.parse(guardadas) as Esquinas) : structuredClone(plano1806.esquinas)
	);
	let opacidadPlano = $state(0.8);
	let opacidadCalles = $state(0.9);
	let modo = $state<'mover' | 'puntos'>('mover');
	/** Pares: punto del plano (en píxeles de la imagen) y su sitio real */
	let pares = $state<{ px: P; real?: P }[]>([]);
	let residuos = $state<number[]>([]);

	const texto = $derived(
		'[\n' +
			esquinas.map((e) => `\t\t[${e[0].toFixed(6)}, ${e[1].toFixed(6)}]`).join(',\n') +
			'\n\t]'
	);

	// Píxel de la imagen -> [lng, lat], con la afinidad definida por tres esquinas
	function aMapa(e: Esquinas, [u, v]: P): P {
		const [o, tr, , bl] = e;
		return [
			o[0] + ((tr[0] - o[0]) * u) / W + ((bl[0] - o[0]) * v) / H,
			o[1] + ((tr[1] - o[1]) * u) / W + ((bl[1] - o[1]) * v) / H
		];
	}

	function aPixel(e: Esquinas, [x, y]: P): P {
		const [o, tr, , bl] = e;
		const a = (tr[0] - o[0]) / W;
		const b = (bl[0] - o[0]) / H;
		const c = (tr[1] - o[1]) / W;
		const d = (bl[1] - o[1]) / H;
		const det = a * d - b * c;
		const [px, py] = [x - o[0], y - o[1]];
		return [(d * px - b * py) / det, (-c * px + a * py) / det];
	}

	/**
	 * Aplica una transformación en metros alrededor del centro de la pantalla: lo que ya
	 * encaja en el centro se queda en su sitio al girar o escalar.
	 */
	function transformar(f: (x: number, y: number) => P) {
		const centro = map?.getCenter();
		const cx = centro ? centro.lng : esquinas.reduce((s, e) => s + e[0], 0) / 4;
		const cy = centro ? centro.lat : esquinas.reduce((s, e) => s + e[1], 0) / 4;
		esquinas = esquinas.map(([lng, lat]) => {
			const [x, y] = f((lng - cx) * MX, (lat - cy) * MY);
			return [cx + x / MX, cy + y / MY];
		}) as Esquinas;
	}

	function teclado(ev: KeyboardEvent) {
		if (modo !== 'mover' || (ev.target as HTMLElement).closest('textarea, input')) return;
		const paso = ev.shiftKey ? 10 : 2;
		const giro = ((ev.shiftKey ? 0.5 : 0.1) * Math.PI) / 180;
		const escala = ev.shiftKey ? 0.005 : 0.001;
		const acciones: Record<string, () => void> = {
			ArrowUp: () => transformar((x, y) => [x, y + paso]),
			ArrowDown: () => transformar((x, y) => [x, y - paso]),
			ArrowLeft: () => transformar((x, y) => [x - paso, y]),
			ArrowRight: () => transformar((x, y) => [x + paso, y]),
			q: () => transformar((x, y) => rotar(x, y, giro)),
			e: () => transformar((x, y) => rotar(x, y, -giro)),
			'+': () => transformar((x, y) => [x * (1 + escala), y * (1 + escala)]),
			'-': () => transformar((x, y) => [x * (1 - escala), y * (1 - escala)])
		};
		const k = ev.key.length === 1 ? ev.key.toLowerCase() : ev.key;
		if (acciones[k]) {
			ev.preventDefault();
			acciones[k]();
		}
	}

	function rotar(x: number, y: number, a: number): P {
		return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
	}

	/** Mínimos cuadrados: lng y lat como funciones afines de (u, v) */
	function ajustar() {
		const ps = pares.filter((p): p is { px: P; real: P } => Boolean(p.real));
		if (ps.length < 3) return;
		const resolver = (z: number[]) => {
			// Ecuaciones normales 3x3
			const A = [
				[0, 0, 0],
				[0, 0, 0],
				[0, 0, 0]
			];
			const b = [0, 0, 0];
			ps.forEach((p, i) => {
				const f = [1, p.px[0], p.px[1]];
				for (let r = 0; r < 3; r++) {
					b[r] += f[r] * z[i];
					for (let c = 0; c < 3; c++) A[r][c] += f[r] * f[c];
				}
			});
			// Gauss
			for (let i = 0; i < 3; i++) {
				for (let j = i + 1; j < 3; j++) {
					const k = A[j][i] / A[i][i];
					for (let c = i; c < 3; c++) A[j][c] -= k * A[i][c];
					b[j] -= k * b[i];
				}
			}
			const x = [0, 0, 0];
			for (let i = 2; i >= 0; i--) {
				let r = b[i];
				for (let c = i + 1; c < 3; c++) r -= A[i][c] * x[c];
				x[i] = r / A[i][i];
			}
			return x;
		};
		const lng = resolver(ps.map((p) => p.real[0]));
		const lat = resolver(ps.map((p) => p.real[1]));
		const f = ([u, v]: P): P => [
			lng[0] + lng[1] * u + lng[2] * v,
			lat[0] + lat[1] * u + lat[2] * v
		];
		esquinas = [f([0, 0]), f([W, 0]), f([W, H]), f([0, H])];
		residuos = ps.map((p) => {
			const q = f(p.px);
			return Math.round(Math.hypot((q[0] - p.real[0]) * MX, (q[1] - p.real[1]) * MY));
		});
	}

	function geojsonPares(): FeatureCollection {
		return {
			type: 'FeatureCollection',
			features: pares.flatMap((p, i) => {
				const a = aMapa(esquinas, p.px);
				const fs: Feature[] = [
					{
						type: 'Feature',
						properties: { tipo: 'plano', n: String(i + 1) },
						geometry: { type: 'Point', coordinates: a }
					}
				];
				if (p.real)
					fs.push(
						{
							type: 'Feature',
							properties: { tipo: 'real', n: String(i + 1) },
							geometry: { type: 'Point', coordinates: p.real }
						},
						{
							type: 'Feature',
							properties: { tipo: 'union' },
							geometry: { type: 'LineString', coordinates: [a, p.real] }
						}
					);
				return fs;
			})
		};
	}

	onMount(() => {
		if (!dev) return;
		let cancelled = false;
		void import('maplibre-gl').then((maplibregl) => {
			if (cancelled) return;
			maplibregl.setWorkerUrl(
				new URL(asset('vendor/maplibre/maplibre-gl-worker.js'), location.href).href
			);
			map = new maplibregl.Map({
				container: host!,
				style: 'https://tiles.openfreemap.org/styles/positron',
				center: [2.1765, 41.3832],
				zoom: 15.5,
				keyboard: false,
				dragRotate: false,
				boxZoom: false
			});

			// En «Mover a mano», arrastrar mueve solo el plano; con Mayús se desplaza el mapa
			let arrastre: { ll: P; x: number; y: number; plano: boolean } | undefined;
			map.on('mousedown', (ev) => {
				if (modo !== 'mover') return;
				ev.preventDefault();
				arrastre = {
					ll: [ev.lngLat.lng, ev.lngLat.lat],
					x: ev.point.x,
					y: ev.point.y,
					plano: !ev.originalEvent.shiftKey
				};
			});
			map.on('mousemove', (ev) => {
				if (!arrastre) return;
				if (arrastre.plano) {
					const [dl, dp] = [ev.lngLat.lng - arrastre.ll[0], ev.lngLat.lat - arrastre.ll[1]];
					esquinas = esquinas.map(([x, y]) => [x + dl, y + dp]) as Esquinas;
					arrastre.ll = [ev.lngLat.lng, ev.lngLat.lat];
				} else {
					map!.panBy([arrastre.x - ev.point.x, arrastre.y - ev.point.y], { duration: 0 });
					arrastre.x = ev.point.x;
					arrastre.y = ev.point.y;
				}
			});
			const soltar = () => (arrastre = undefined);
			map.on('mouseup', soltar);
			map.on('mouseout', soltar);
			map.on('style.load', () => {
				if (!map) return;
				map.addSource('plano', { type: 'image', url: media.src, coordinates: esquinas });
				map.addLayer({
					id: 'plano',
					type: 'raster',
					source: 'plano',
					paint: { 'raster-opacity': opacidadPlano, 'raster-fade-duration': 0 }
				});
				map.addLayer({
					id: 'calles-hoy',
					type: 'line',
					source: 'openmaptiles',
					'source-layer': 'transportation',
					filter: [
						'any',
						[
							'in',
							['get', 'class'],
							['literal', ['minor', 'tertiary', 'secondary', 'primary', 'trunk']]
						],
						['==', ['get', 'subclass'], 'pedestrian']
					],
					paint: { 'line-color': '#9b2c1f', 'line-width': 1.6, 'line-opacity': opacidadCalles }
				});
				map.addSource('pares', { type: 'geojson', data: geojsonPares() });
				map.addLayer({
					id: 'pares-union',
					type: 'line',
					source: 'pares',
					filter: ['==', ['get', 'tipo'], 'union'],
					paint: { 'line-color': '#0070c0', 'line-width': 2, 'line-dasharray': [2, 2] }
				});
				map.addLayer({
					id: 'pares',
					type: 'circle',
					source: 'pares',
					filter: ['!=', ['get', 'tipo'], 'union'],
					paint: {
						'circle-radius': 6,
						'circle-color': ['match', ['get', 'tipo'], 'plano', '#0070c0', '#1a9e3a'],
						'circle-stroke-color': '#fff',
						'circle-stroke-width': 2
					}
				});
				(window as unknown as { __alinearMapa: unknown }).__alinearMapa = map;
			});
			map.on('click', (ev) => {
				if (modo !== 'puntos') return;
				const p: P = [ev.lngLat.lng, ev.lngLat.lat];
				const ultimo = pares.at(-1);
				if (ultimo && !ultimo.real) ultimo.real = p;
				else pares.push({ px: aPixel(esquinas, p) });
			});
		});
		return () => {
			cancelled = true;
			map?.remove();
		};
	});

	$effect(() => {
		const e = $state.snapshot(esquinas);
		localStorage.setItem('alinear-1806', JSON.stringify(e));
		(window as unknown as { __alineado: Esquinas }).__alineado = e;
		map?.getSource<import('maplibre-gl').ImageSource>('plano')?.setCoordinates(e);
		void pares.length;
		void map?.getSource<import('maplibre-gl').GeoJSONSource>('pares')?.setData(geojsonPares());
	});

	$effect(() => {
		if (!map?.getLayer('plano')) return;
		map.setPaintProperty('plano', 'raster-opacity', opacidadPlano);
		map.setPaintProperty('calles-hoy', 'line-opacity', opacidadCalles);
	});
</script>

<svelte:window onkeydown={teclado} />

<svelte:head>
	<title>Alinear el plano de 1806</title>
	<meta name="robots" content="noindex" />
</svelte:head>

{#if dev}
	<div class="mapa" class:mover={modo === 'mover'} bind:this={host}></div>
	<aside>
		<div class="modos">
			<button class:on={modo === 'mover'} onclick={() => (modo = 'mover')}>Mover a mano</button>
			<button class:on={modo === 'puntos'} onclick={() => (modo = 'puntos')}>Marcar puntos</button>
		</div>
		{#if modo === 'mover'}
			<p>
				Flechas: mover 2 m (con Mayús, 10 m). Q / E: girar 0,1° (0,5°). + / −: escalar 0,1 % (0,5
				%). El giro y la escala se hacen alrededor del centro de la pantalla. Arrastrar con el ratón
				mueve el plano; con Mayús pulsada, desplaza el mapa. La rueda acerca y aleja.
			</p>
		{:else}
			<p>
				Haz clic en un punto del plano (azul) y luego en el mismo sitio del mapa actual (verde). Con
				tres pares o más, pulsa Ajustar. Cuanto más repartidos, mejor.
			</p>
			<p>
				Pares: {pares.filter((p) => p.real).length}
				{#if pares.at(-1) && !pares.at(-1)?.real}· falta el sitio actual del último{/if}
			</p>
			<div class="modos">
				<button onclick={ajustar} disabled={pares.filter((p) => p.real).length < 3}>Ajustar</button>
				<button onclick={() => pares.pop()}>Deshacer</button>
				<button onclick={() => ((pares = []), (residuos = []))}>Borrar puntos</button>
			</div>
			{#if residuos.length}<p>Error por punto (m): {residuos.join(', ')}</p>{/if}
		{/if}
		<label>
			Plano <input type="range" min="0" max="1" step="0.05" bind:value={opacidadPlano} />
		</label>
		<label>
			Calles <input type="range" min="0" max="1" step="0.05" bind:value={opacidadCalles} />
		</label>
		<textarea readonly rows="6">{texto}</textarea>
		<button onclick={() => (esquinas = structuredClone(plano1806.esquinas))}>
			Volver a las esquinas guardadas en el código
		</button>
	</aside>
{/if}

<style>
	.mapa {
		position: fixed;
		inset: 0;
	}

	.mapa.mover :global(canvas) {
		cursor: move;
	}

	aside {
		position: fixed;
		top: 4rem;
		right: 1rem;
		width: 20rem;
		display: grid;
		gap: 0.6rem;
		padding: 1rem;
		background: #fffdf8;
		box-shadow: 0 0.5rem 2rem rgb(0 0 0 / 0.3);
		font-family: var(--font-sans);
		font-size: 0.8rem;
		color: #222;
	}

	.modos {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
	}

	button {
		padding: 0.3em 0.7em;
		border: 1px solid #999;
		background: #fff;
		cursor: pointer;
	}

	button.on {
		background: #9b2c1f;
		border-color: #9b2c1f;
		color: #fff;
	}

	label {
		display: flex;
		justify-content: space-between;
		gap: 0.5rem;
	}

	textarea {
		font-family: monospace;
		font-size: 0.75rem;
	}
</style>
