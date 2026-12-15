<script lang="ts">
	import GuidedScene, { type Paso } from '#lib/components/GuidedScene.svelte';
	import Soneto from '#lib/components/Soneto.svelte';
	import { lugares, vistaDe } from '#lib/content/lugares.ts';
	import { idioma, relato, type MensajeRelato } from '#lib/i18n/index.ts';
	import { interfaz } from '#lib/i18n/interfaz.ts';

	const lugar = (id: string) => lugares.find((l) => l.id === id)!;

	// Un solo recorrido: la ciudad en el grabado, el Mediterráneo en el mapa, las calles
	// sobre el plano de 1806 y, al final, el libro de 1543 hasta la página del soneto.
	const escenas: (Omit<Paso, 'texto' | 'enlace'> & {
		mensaje: MensajeRelato;
		biografia?: string;
	})[] = [
		// La ciudad en la vista de Wyngaerde
		{
			mensaje: 'barcelona',
			ancla: 'barcelona',
			imagen: 'wyngaerde',
			fit: 'cover',
			focus: { x: 0.53, y: 0.5, z: 1 },
			// Montjuïc, las Drassanes y Santa Maria del Mar llevan rótulo del propio Wyngaerde;
			// la Llotja también («La lonja»).
			// REVISAR: identificación de la catedral (las dos torres del centro)
			etiquetas: [
				{ nombre: 'Catedral', x: 0.521, y: 0.27, texto: 0.1 },
				{ nombre: 'Santa Maria del Mar', x: 0.584, y: 0.33, texto: 0.13 },
				{ nombre: 'Llotja', x: 0.527, y: 0.5, texto: 0.64 }
			]
		},
		{
			mensaje: 'puerto',
			imagen: 'wyngaerde',
			fit: 'cover',
			focus: { x: 0.55, y: 0.62, z: 2.4 }
			// REVISAR: fechas de los embarques de Carlos V (1529) y de la armada de Túnez (1535)
		},

		// El Mediterráneo
		{
			mensaje: 'mediterraneo',
			ancla: 'mediterraneo',
			mapa: {
				centro: [5.4, 40.4],
				zoom: 4.6,
				marcadores: 'mediterraneo',
				ciudades: ['Barcelona', 'Cagliari', 'Palermo', 'Nápoles'],
				rutas: ['Cagliari', 'Palermo', 'Nápoles']
			}
			// REVISAR: la llegada de libros italianos por mar a Barcelona
		},
		{
			mensaje: 'boscan',
			mapa: {
				centro: [2.1734, 41.3851],
				zoom: 6.4,
				marcadores: 'mediterraneo',
				activo: 'Barcelona'
			},
			documento: 'portada1543'
			// REVISAR: fecha de nacimiento (las propuestas van de 1487 a 1492)
		},
		{
			mensaje: 'granada',
			mapa: {
				centro: [-0.7, 39.3],
				zoom: 5.6,
				marcadores: 'mediterraneo',
				activo: 'Granada',
				rutas: ['Granada'],
				// Navagero era embajador de Venecia
				ciudades: ['Barcelona', 'Venecia']
			},
			miniatura: 'granada'
		},
		{
			mensaje: 'garcilaso',
			mapa: {
				centro: [8.2, 41.1],
				zoom: 5.2,
				marcadores: 'mediterraneo',
				activo: 'Nápoles',
				ciudades: ['Barcelona'],
				rutas: ['Nápoles']
			}
			// REVISAR: años de Garcilaso en Nápoles y alcance de su intervención en El cortesano
		},
		{
			mensaje: 'napoles',
			imagen: 'napoles',
			acercamiento: {
				centro: [14.2681, 40.8518],
				zoom: 12.5,
				marcadores: 'mediterraneo',
				activo: 'Nápoles',
				rutas: ['Nápoles']
			},
			fit: 'cover',
			focus: { x: 0.57, y: 0.54, z: 1 }
		},

		// De vuelta a Barcelona: el mapa sale de Nápoles y cruza el Mediterráneo
		{
			mensaje: 'regreso',
			mapa: {
				centro: [2.1734, 41.3851],
				zoom: 12,
				marcadores: 'mediterraneo',
				activo: 'Barcelona',
				rutas: ['Nápoles']
			}
		},

		// La ciudad, sobre el plano de 1806
		{
			mensaje: 'murallas',
			ancla: 'ciudad',
			mapa: { centro: [2.1765, 41.3835], zoom: 14.6, plano: 1 }
		},
		{
			mensaje: 'lledo',
			mapa: {
				...vistaDe(lugar('lledo-regomir')),
				pitch: 0,
				bearing: 0,
				zoom: 17,
				plano: 1,
				calles: 0.5
			}
		},
		{
			mensaje: 'montcada',
			mapa: {
				...vistaDe(lugar('montcada')),
				pitch: 0,
				bearing: 0,
				zoom: 17.2,
				plano: 1,
				calles: 0.5
			}
			// REVISAR: fuente que sitúa la casa en el actual número 13
		},
		{
			mensaje: 'casaGralla',
			mapa: {
				...vistaDe(lugar('portaferrissa')),
				pitch: 0,
				bearing: 0,
				zoom: 17,
				plano: 1,
				calles: 0.5
			}
			// REVISAR: fecha de construcción (primera mitad del siglo XVI) y del derribo
		},
		{
			mensaje: 'fachada',
			mapa: {
				...vistaDe(lugar('portaferrissa')),
				pitch: 0,
				bearing: 0,
				zoom: 17,
				plano: 1,
				calles: 0.5
			},
			documento: 'casaGralla'
		},
		{
			mensaje: 'portadaGralla',
			imagen: 'casaGralla',
			focus: { x: 0.47, y: 0.74, z: 2 }
			// REVISAR: descripción de la portada
		},
		{
			mensaje: 'llibreteria',
			mapa: {
				...vistaDe(lugar('llibreteria')),
				pitch: 0,
				bearing: 0,
				zoom: 17,
				plano: 1,
				calles: 0.5
			}
		},

		// El libro de 1543: la portada aparece primero sobre el mapa, en la misma calle
		{
			mensaje: 'obras',
			ancla: 'libro',
			mapa: {
				...vistaDe(lugar('llibreteria')),
				pitch: 0,
				bearing: 0,
				zoom: 16.4,
				plano: 1,
				calles: 0.5
			},
			documento: 'portada1543'
			// REVISAR: el convenio de 27 de marzo de 1542 (Joan Bages y los Amorós) y si Boscán intervino
		},
		{
			mensaje: 'ana',
			imagen: 'privilegio1543',
			// La página se desplaza a la derecha: el texto ocupa el margen negro y el nombre,
			// subrayado, queda a la vista
			focus: { x: 0.22, y: 0.47, z: 1.8, libre: true },
			sinTarjeta: true,
			resaltes: [{ x: 0.055, y: 0.457, w: 0.43, h: 0.027 }],
			cita: 'por parte de vos doña Anna Girón de Rebolledo, viuda del quondam Juan Boscán, caballero de Barcelona',
			biografia: 'https://historia-hispanica.rah.es/biografias/52517-ana-giron-de-rebolledo'
		}
	];

	const ui = $derived(interfaz[$idioma]);
	const pasos: Paso[] = $derived(
		escenas.map(({ mensaje, biografia, ...escena }) => ({
			...escena,
			...relato[$idioma][mensaje],
			enlace: biografia ? { href: biografia, texto: ui.biografia } : undefined
		}))
	);
</script>

<main>
	<GuidedScene {pasos}>
		{#snippet intro(enter, atStart)}
			<header class="portada">
				<h1>{ui.portada[0]}<br />{ui.portada[1]}</h1>
				<!-- Un ratón con la rueda en movimiento: invita a bajar; al pulsarlo, baja solo -->
				<button
					type="button"
					class="raton"
					onclick={enter}
					inert={!atStart}
					aria-label={ui.empezar}
				>
					<span class="rueda" aria-hidden="true"></span>
				</button>
			</header>
		{/snippet}
	</GuidedScene>

	<Soneto id="soneto" />
</main>

<style>
	.portada {
		display: flex;
		min-height: 100%;
		flex-direction: column;
		align-items: flex-start;
		justify-content: flex-end;
		gap: var(--space-m);
		/* Abajo deja sitio al ratón */
		padding: var(--space-2xl) var(--gutter) calc(var(--space-l) * 2 + 2.4rem);
	}

	h1 {
		font-size: var(--text-3xl);
	}

	.raton {
		position: absolute;
		left: 50%;
		bottom: var(--space-l);
		translate: -50% 0;
		display: grid;
		justify-items: center;
		width: 1.5rem;
		height: 2.4rem;
		padding: 0;
		border: 1.5px solid currentColor;
		border-radius: 0.75rem;
		background: transparent;
		color: var(--night-ink);
		opacity: 0.85;
		cursor: pointer;
		transition: opacity var(--duration-fast) var(--ease-out);
	}

	.raton:hover {
		opacity: 1;
	}

	.rueda {
		width: 2px;
		height: 0.45rem;
		margin-top: 0.4rem;
		border-radius: 1px;
		background: currentColor;
		animation: rueda 2.2s var(--ease-in-out) infinite;
	}

	@keyframes rueda {
		0% {
			opacity: 0;
			translate: 0 -0.15rem;
		}
		25% {
			opacity: 1;
		}
		70% {
			opacity: 0;
			translate: 0 0.7rem;
		}
		100% {
			opacity: 0;
			translate: 0 0.7rem;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.rueda {
			animation: none;
		}
	}
</style>
