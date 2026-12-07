<script lang="ts">
	import GuidedScene, { type Paso } from '#lib/components/GuidedScene.svelte';
	import Soneto from '#lib/components/Soneto.svelte';
	import { lugares, vistaDe } from '#lib/content/lugares.ts';

	const lugar = (id: string) => lugares.find((l) => l.id === id)!;

	// Un solo recorrido: la ciudad en el grabado, el Mediterráneo en el mapa, las calles
	// sobre el plano de 1806 y, al final, el libro de 1543 hasta la página del soneto.
	const pasos: Paso[] = [
		// La ciudad en la vista de Wyngaerde
		{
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
			],
			titulo: 'Barcelona, ciudad del Renacimiento',
			texto:
				'Esta es la Barcelona que conoció Juan Boscán. En sus calles había talleres de impresión y librerías, y en su puerto recalaban barcos procedentes de distintos lugares del Mediterráneo. El dibujante flamenco Anton van den Wyngaerde realizó esta vista en 1563, apenas veintiún años después de la muerte del poeta.'
		},
		{
			imagen: 'wyngaerde',
			fit: 'cover',
			focus: { x: 0.55, y: 0.62, z: 2.4 },
			titulo: 'El puerto',
			// REVISAR: fechas de los embarques de Carlos V (1529) y de la armada de Túnez (1535)
			texto:
				'Barcelona era uno de los lugares de partida de la corte imperial hacia Italia. En 1529, Garcilaso de la Vega pasó por la ciudad antes de viajar a la coronación de Carlos V en Bolonia. Seis años después, el emperador volvió a Barcelona para preparar la expedición militar contra Túnez, en la que también participó Garcilaso.'
		},

		// El Mediterráneo
		{
			ancla: 'mediterraneo',
			mapa: {
				centro: [5.4, 40.4],
				zoom: 4.6,
				marcadores: 'mediterraneo',
				ciudades: ['Barcelona', 'Cagliari', 'Palermo', 'Nápoles'],
				rutas: ['Cagliari', 'Palermo', 'Nápoles']
			},
			titulo: 'Una monarquía en el Mediterráneo',
			// REVISAR: la llegada de libros italianos por mar a Barcelona
			texto:
				'En tiempos de Boscán, Cataluña, Cerdeña, Sicilia y el reino de Nápoles compartían un mismo soberano, Carlos V. A Barcelona llegaban mercancías de los puertos italianos y los libreros de la ciudad importaban libros impresos en lugares como Venecia. Con los libros, nuevas ideas.'
		},
		{
			mapa: {
				centro: [2.1734, 41.3851],
				zoom: 6.4,
				marcadores: 'mediterraneo',
				activo: 'Barcelona'
			},
			documento: 'portada1543',
			titulo: 'Juan Boscán',
			// REVISAR: fecha de nacimiento (las propuestas van de 1487 a 1492)
			texto:
				'Juan Boscán nació en Barcelona a finales del siglo XV, en el seno de una familia de la nobleza catalana. Pasó parte de su vida al servicio de la corte y fue preceptor de Fernando Álvarez de Toledo, el futuro gran duque de Alba. Murió en 1542, un año antes de que se publicaran sus poesías.'
		},
		{
			mapa: {
				centro: [-0.7, 39.3],
				zoom: 5.6,
				marcadores: 'mediterraneo',
				activo: 'Granada',
				rutas: ['Granada'],
				// Navagero era embajador de Venecia
				ciudades: ['Barcelona', 'Venecia']
			},
			titulo: 'Granada, 1526',
			texto:
				'En 1526, después de casarse en Sevilla, Carlos V e Isabel de Portugal se instalaron durante varios meses en Granada. Allí, mientras conversaba con Boscán sobre literatura, el embajador veneciano Andrea Navagero le sugirió que probara a escribir sonetos en castellano, como hacían los poetas italianos. Boscán recordó aquella conversación años después, en su carta a la duquesa de Soma.'
		},
		{
			mapa: {
				centro: [8.2, 41.1],
				zoom: 5.2,
				marcadores: 'mediterraneo',
				activo: 'Nápoles',
				ciudades: ['Barcelona'],
				rutas: ['Nápoles']
			},
			titulo: 'Garcilaso en Nápoles',
			// REVISAR: años de Garcilaso en Nápoles y alcance de su intervención en El cortesano
			texto:
				'Garcilaso vivió en Nápoles desde 1532. Cuando Boscán publicó en 1534 su traducción de El cortesano de Baltasar de Castiglione, puso al frente del libro una carta de Garcilaso.'
		},
		{
			imagen: 'napoles',
			acercamiento: {
				centro: [14.2681, 40.8518],
				zoom: 12.5,
				marcadores: 'mediterraneo',
				activo: 'Nápoles',
				rutas: ['Nápoles']
			},
			fit: 'cover',
			focus: { x: 0.57, y: 0.54, z: 1 },
			texto:
				'Así representaron Nápoles, vista desde su bahía, Georg Braun y Frans Hogenberg en su atlas de ciudades, publicado a partir de 1572.'
		},

		// De vuelta a Barcelona: el mapa sale de Nápoles y cruza el Mediterráneo
		{
			mapa: {
				centro: [2.1734, 41.3851],
				zoom: 12,
				marcadores: 'mediterraneo',
				activo: 'Barcelona',
				rutas: ['Nápoles']
			},
			texto: 'Volvamos a la ciudad de Barcelona.'
		},

		// La ciudad, sobre el plano de 1806
		{
			ancla: 'ciudad',
			mapa: { centro: [2.1765, 41.3835], zoom: 14.6, plano: 1 },
			titulo: 'La ciudad amurallada',
			texto:
				'Este plano se grabó hacia 1806, antes del derribo de las murallas. Dentro de ellas las calles habían cambiado poco desde el siglo XVI. La gran excepción es la Ciutadella, la fortaleza que se levantó después de 1714 sobre parte del barrio de la Ribera.'
		},
		{
			mapa: {
				...vistaDe(lugar('lledo-regomir')),
				pitch: 0,
				bearing: 0,
				zoom: 17,
				plano: 1,
				calles: 0.5
			},
			titulo: 'Lledó y Regomir',
			texto: lugar('lledo-regomir').texto
		},
		{
			mapa: {
				...vistaDe(lugar('montcada')),
				pitch: 0,
				bearing: 0,
				zoom: 17.2,
				plano: 1,
				calles: 0.5
			},
			titulo: 'La calle Montcada',
			// REVISAR: fuente que sitúa la casa en el actual número 13
			texto:
				'Según la bibliografía, Boscán tuvo también casa en la calle Montcada, en lo que hoy es el número 13. La calle conserva todavía varios palacios de esos años.'
		},
		{
			mapa: {
				...vistaDe(lugar('portaferrissa')),
				pitch: 0,
				bearing: 0,
				zoom: 17,
				plano: 1,
				calles: 0.5
			},
			titulo: 'La Casa Gralla',
			// REVISAR: fecha de construcción (primera mitad del siglo XVI) y del derribo
			texto:
				'En la calle de la Portaferrissa se levantaba la Casa Gralla, un palacio renacentista que se derribó en el siglo XIX.'
		},
		{
			mapa: {
				...vistaDe(lugar('portaferrissa')),
				pitch: 0,
				bearing: 0,
				zoom: 17,
				plano: 1,
				calles: 0.5
			},
			documento: 'casaGralla',
			texto:
				'De las casas de Boscán no ha quedado ninguna imagen. La Casa Gralla sirve para hacerse una idea de cómo era la casa de una familia noble en la Barcelona de entonces. Así era su fachada hacia 1850.'
		},
		{
			imagen: 'casaGralla',
			focus: { x: 0.47, y: 0.74, z: 2 },
			// REVISAR: descripción de la portada
			texto:
				'La puerta se abría bajo un arco de medio punto enmarcado por columnas, y sobre ella se levantaba un gran relieve con escudos. Las ventanas repetían la misma decoración tallada en piedra.'
		},
		{
			mapa: {
				...vistaDe(lugar('llibreteria')),
				pitch: 0,
				bearing: 0,
				zoom: 17,
				plano: 1,
				calles: 0.5
			},
			titulo: 'La Llibreteria',
			texto: lugar('llibreteria').texto
		},

		// El libro de 1543: la portada aparece primero sobre el mapa, en la misma calle
		{
			ancla: 'libro',
			mapa: {
				...vistaDe(lugar('llibreteria')),
				pitch: 0,
				bearing: 0,
				zoom: 16.4,
				plano: 1,
				calles: 0.5
			},
			documento: 'portada1543',
			titulo: 'Las obras, 1543',
			// REVISAR: el convenio de 27 de marzo de 1542 (Joan Bages y los Amorós) y si Boscán intervino
			texto:
				'Boscán murió en 1542, con la edición ya concertada con los impresores. Su viuda, Ana Girón de Rebolledo, siguió adelante, y en 1543 el libro salió del taller de Carles Amorós con los poemas de Boscán y los de Garcilaso.'
		},
		{
			imagen: 'privilegio1543',
			// La página se desplaza a la derecha: el texto ocupa el margen negro y el nombre,
			// subrayado, queda a la vista
			focus: { x: 0.22, y: 0.47, z: 1.8, libre: true },
			sinTarjeta: true,
			resaltes: [{ x: 0.055, y: 0.457, w: 0.43, h: 0.027 }],
			titulo: 'Ana Girón de Rebolledo',
			cita: 'por parte de vos doña Anna Girón de Rebolledo, viuda del quondam Juan Boscán, caballero de Barcelona',
			texto:
				'Fue ella quien pidió el privilegio para imprimir la obra de su marido. El documento, fechado en Madrid el 18 de febrero de 1543, se imprimió al comienzo del libro.',
			enlace: {
				href: 'https://historia-hispanica.rah.es/biografias/52517-ana-giron-de-rebolledo',
				texto: 'Su biografía en el Diccionario Biográfico de la Real Academia de la Historia'
			}
		}
	];
</script>

<svelte:head>
	<title>Boscán y la Barcelona del Renacimiento</title>
</svelte:head>

<main>
	<GuidedScene {pasos}>
		{#snippet intro(enter, atStart)}
			<header class="portada">
				<h1>Boscán y la Barcelona<br />del Renacimiento</h1>
				<!-- Un ratón con la rueda en movimiento: invita a bajar; al pulsarlo, baja solo -->
				<button
					type="button"
					class="raton"
					onclick={enter}
					inert={!atStart}
					aria-label="Empezar el recorrido"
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
