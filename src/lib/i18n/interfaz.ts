import type { Idioma } from './index.ts';

const es = {
	titulo: 'Boscán y la Barcelona del Renacimiento',
	portada: ['Boscán y la Barcelona', 'del Renacimiento'],
	inicio: 'Inicio',
	navegacion: 'Navegación principal',
	idioma: 'Cambiar idioma',
	indice: 'Índice',
	cerrar: 'Cerrar',
	empezar: 'Empezar el recorrido',
	cargando: 'Cargando',
	cargado: 'Cargado',
	hoy: 'Hoy',
	calles: 'Calles de hoy sobre el plano de 1806',
	fuente: 'Fuente de la imagen',
	mapa: 'Mapa',
	atribucion: 'Mostrar u ocultar la atribución',
	biografia: 'Su biografía en el Diccionario Biográfico de la Real Academia de la Historia',
	soneto: 'Soneto «Dulce soñar y dulce congojarme»',
	paginaSoneto:
		'El soneto «Dulce soñar y dulce congoxarme» en la edición de Barcelona de 1543, folio LIIII vuelto',
	folio: 'Página del segundo libro, f.',
	libroSegundo:
		'El segundo libro reúne los sonetos y las canciones que Boscán escribió siguiendo los modelos italianos.',
	grafia: 'Texto con grafía modernizada.',
	pausarLectura: 'Pausar lectura',
	escucharPoema: 'Escuchar el poema',
	pausar: 'Pausar',
	escuchar: 'Escuchar',
	marcar: 'Modo marcar: barra espaciadora al empezar cada verso',
	certeza: {
		documentado: 'Documentado',
		probable: 'Probable',
		comparable: 'Por comparación',
		ilustrativo: 'Ilustrativo'
	}
};

const ca: typeof es = {
	titulo: 'Boscà i la Barcelona del Renaixement',
	portada: ['Boscà i la Barcelona', 'del Renaixement'],
	inicio: 'Inici',
	navegacion: 'Navegació principal',
	idioma: 'Canvia d’idioma',
	indice: 'Índex',
	cerrar: 'Tanca',
	empezar: 'Comença el recorregut',
	cargando: 'S’està carregant',
	cargado: 'Càrrega completada',
	hoy: 'Avui',
	calles: 'Carrers d’avui sobre el plànol de 1806',
	fuente: 'Font de la imatge',
	mapa: 'Mapa',
	atribucion: 'Mostra o amaga l’atribució',
	biografia: 'La seva biografia al Diccionario Biográfico de la Real Academia de la Historia',
	soneto: 'Sonet «Dulce soñar y dulce congojarme»',
	paginaSoneto:
		'El sonet «Dulce soñar y dulce congoxarme» a l’edició de Barcelona de 1543, foli LIIII verso',
	folio: 'Pàgina del segon llibre, f.',
	libroSegundo:
		'El segon llibre aplega els sonets i les cançons que Boscà va escriure seguint els models italians.',
	grafia: 'Text amb grafia modernitzada.',
	pausarLectura: 'Posa en pausa la lectura',
	escucharPoema: 'Escolta el poema',
	pausar: 'Pausa',
	escuchar: 'Escolta',
	marcar: 'Mode de marcatge: prem la barra espaiadora a l’inici de cada vers',
	certeza: {
		documentado: 'Documentat',
		probable: 'Probable',
		comparable: 'Per comparació',
		ilustrativo: 'Il·lustratiu'
	}
};

export const interfaz = { es, ca } satisfies Record<Idioma, typeof es>;
