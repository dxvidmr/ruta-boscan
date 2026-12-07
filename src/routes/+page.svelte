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
				'Desde el mar se distinguían las murallas de Barcelona, los campanarios de sus iglesias y las grandes casas de sus mercaderes y caballeros. En el interior de la ciudad trabajaban impresores, pintores y escultores, y comenzaban a difundirse los gustos literarios y artísticos del Renacimiento italiano. Esta era, en buena medida, la Barcelona que conoció Juan Boscán.'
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
				'En 1526, después de casarse en Sevilla, Carlos V e Isabel de Portugal se instalaron durante varios meses en Granada. Gracias a una carta de Boscán a la duquesa de Soma, sabemos que en esa ciudad el embajador veneciano Andrea Navagero le sugirió que probara a escribir sonetos en castellano, a la manera de los poetas italianos.'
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
				'En 1532, Garcilaso se instaló en Nápoles, donde entró al servicio del virrey Pedro de Toledo. Fue Garcilaso quien envió a Boscán un ejemplar de <i>El cortesano</i>, de Baltasar de Castiglione. Boscán lo tradujo al castellano y lo publicó en Barcelona en 1534, acompañado de una carta de su amigo.'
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
				'Así aparece Nápoles en un atlas de ciudades que Georg Braun y Frans Hogenberg comenzaron a publicar en 1572. Es una imagen posterior a la estancia de Garcilaso, en la que podemos distinguir, como en Barcelona, el puerto, las fortificaciones y las calles de la ciudad.'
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
			texto:
				'Volvamos ahora a Barcelona y recorramos algunas de las calles en las que vivió Boscán.'
		},

		// La ciudad, sobre el plano de 1806
		{
			ancla: 'ciudad',
			mapa: { centro: [2.1765, 41.3835], zoom: 14.6, plano: 1 },
			titulo: 'La ciudad amurallada',
			texto:
				'Este plano de Barcelona se publicó en 1806, cuando la ciudad todavía estaba rodeada de murallas. Aunque habían pasado más de dos siglos desde la muerte de Boscán, muchas de las calles que conoció seguían allí. A partir de mediados del siglo XIX, Barcelona creció más allá de sus murallas con la construcción del Eixample, pero buena parte del trazado de la ciudad antigua se ha conservado hasta nuestros días. Por eso todavía podemos recorrer muchas de las calles por las que caminó el poeta.'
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
			texto:
				'Boscán pudo vivir durante algún tiempo en la casa de su familia paterna, en la calle de Lledó. Muy cerca de allí, en la calle del Regomir, se encontraba otra casa que había pertenecido a su familia materna y de la que pasó a ser propietario en 1536.'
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
				'En 1539, Boscán se casó con Ana Girón de Rebolledo, quien aportó al matrimonio una casa en la calle Montcada. Probablemente vivieron allí durante los últimos años de vida del poeta. Todavía se conservan en esta calle algunas de las grandes casas que pertenecieron a las familias acomodadas de Barcelona.'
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
				'En la calle de la Portaferrissa se encontraba una de las casas más singulares de la Barcelona del Renacimiento. Pertenecía a las familias Desplà y Gralla, que reformaron el antiguo edificio medieval a principios del siglo XVI y lo dotaron de una fachada ricamente decorada. La casa fue derribada en 1856.'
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
				'No sabemos con exactitud qué aspecto tenían las casas en las que vivió Boscán, pero podemos acercarnos a ellas a través de otros edificios de la época. Esta imagen de la Casa Gralla nos permite conocer cómo era la fachada de una de las residencias más destacadas de la Barcelona del siglo XVI.'
		},
		{
			imagen: 'casaGralla',
			focus: { x: 0.47, y: 0.74, z: 2 },
			// REVISAR: descripción de la portada
			texto:
				'La entrada principal estaba enmarcada por columnas, a la manera de un arco de triunfo romano. Sobre la puerta, dos ángeles sostenían los escudos de las familias Gralla y Desplà. Las guirnaldas y otros motivos tallados en piedra recuerdan la decoración de los edificios del Renacimiento italiano.'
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
			texto:
				'El nombre de esta calle se debe a la actividad de los libreros que tenían aquí sus negocios. Uno de ellos era Jaume Manescal, cuya tienda estaba frente a la plaza de Sant Jaume. Los libreros no se limitaban a vender libros, sino que también financiaban las ediciones y encargaban su impresión a los talleres de la ciudad.'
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
				'En marzo de 1542, Boscán y su esposa llegaron a un acuerdo con el librero Joan Bages para publicar los poemas que el escritor había ido reuniendo. Boscán murió aquel mismo año, pero Ana Girón de Rebolledo se encargó de continuar el proyecto. El libro salió del taller de Carles Amorós el 20 de marzo de 1543 e incluía también las poesías de Garcilaso.'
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
				'En las primeras páginas del libro aparece el nombre de Ana Girón de Rebolledo. El documento que vemos aquí es el privilegio que obtuvo de Carlos V el 18 de febrero de 1543. Gracias a él, durante diez años nadie podía imprimir ni vender estas obras en los reinos mencionados en el documento sin su autorización.',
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
