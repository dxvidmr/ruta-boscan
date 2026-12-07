import type { Nivel } from '#lib/components/Certeza.svelte';

export type Lugar = {
	id: string;
	nombre: string;
	/** [longitud, latitud] — aproximadas hasta su revisión */
	coord: [number, number];
	zoom: number;
	pitch?: number;
	bearing?: number;
	texto: string;
	certeza?: Nivel;
	/**
	 * Si no se sabe en qué punto exacto estaba, la calle entera se marca en el mapa en lugar
	 * de un punto. Nombres tal como figuran en OpenStreetMap.
	 */
	trazado?: string[];
	/** Si se conoce el punto, se marca aunque la calle también lleve trazado */
	exacto?: boolean;
	/** Marcadores que se muestran en este paso */
	escala: 'mediterraneo' | 'ciudad';
};

/** Encuadre del mapa en un paso de la narración */
export type Vista = {
	centro: [number, number];
	zoom: number;
	pitch?: number;
	bearing?: number;
	/** Qué marcadores se muestran */
	marcadores?: 'mediterraneo' | 'ciudad';
	/** Lugar (id) o ciudad (nombre) resaltado */
	activo?: string;
	/** Ciudades unidas con Barcelona por una ruta */
	rutas?: string[];
	/** Ciudades del Mediterráneo que se muestran en este paso (por defecto, solo la activa) */
	ciudades?: string[];
	/** Opacidad del plano de 1806 sobre el mapa actual (0–1) */
	plano?: number;
	/** Intensidad inicial de las calles actuales dibujadas sobre el plano (0–1) */
	calles?: number;
	/** Calles marcadas enteras, por su nombre en OpenStreetMap */
	trazos?: string[];
};

/** Ciudades del mapa del Mediterráneo; cada paso elige cuáles se ven (`Vista.ciudades`) */
export const ciudades: { nombre: string; coord: [number, number] }[] = [
	{ nombre: 'Barcelona', coord: [2.1734, 41.3851] },
	{ nombre: 'Valencia', coord: [-0.3763, 39.4699] },
	{ nombre: 'Granada', coord: [-3.5986, 37.1773] },
	{ nombre: 'Cagliari', coord: [9.1217, 39.2238] },
	{ nombre: 'Palermo', coord: [13.3615, 38.1157] },
	{ nombre: 'Nápoles', coord: [14.2681, 40.8518] },
	{ nombre: 'Venecia', coord: [12.3155, 45.4408] }
];

export function vistaDe(l: Lugar): Vista {
	return {
		centro: l.coord,
		zoom: l.zoom,
		pitch: l.pitch,
		bearing: l.bearing,
		marcadores: l.escala,
		activo: l.id,
		trazos: l.trazado
	};
}

export const lugares: Lugar[] = [
	{
		id: 'ciutat-vella',
		nombre: 'La ciudad de Boscán',
		coord: [2.1768, 41.3828],
		zoom: 15.4,
		escala: 'ciudad',
		texto:
			'Casi todo lo que sabemos de Boscán en Barcelona se concentra en unas pocas calles de la ciudad vieja. El plano es el actual.'
	},
	{
		id: 'lledo-regomir',
		nombre: 'Calles Lledó y Regomir',
		coord: [2.1791, 41.3819],
		zoom: 17.6,
		pitch: 50,
		bearing: -20,
		escala: 'ciudad',
		trazado: ['Carrer de Lledó', 'Carrer del Regomir'],
		texto:
			'Los documentos sitúan a la familia Boscán entre la calle Lledó y la de Regomir. No se sabe con seguridad dónde estaba cada casa.',
		certeza: 'probable'
	},
	{
		id: 'sant-just',
		nombre: 'Sant Just i Pastor',
		coord: [2.1775, 41.3825],
		zoom: 17.8,
		pitch: 50,
		bearing: 10,
		escala: 'ciudad',
		// REVISAR: que Lledó y Regomir pertenecían a esta parroquia
		texto: 'Sant Just i Pastor era la parroquia de las calles Lledó y Regomir.'
	},
	{
		id: 'centelles',
		nombre: 'Palau Centelles',
		coord: [2.1767, 41.3821],
		zoom: 17.8,
		pitch: 55,
		bearing: 30,
		escala: 'ciudad',
		texto:
			'El Palau Centelles es una casa señorial de comienzos del siglo XVI que conserva su patio. Nada lo relaciona con Boscán. Es un ejemplo de cómo eran las casas de las familias de su posición.',
		certeza: 'comparable'
	},
	{
		id: 'ardiaca',
		nombre: 'Casa de l’Ardiaca',
		coord: [2.1761, 41.384],
		zoom: 17.8,
		pitch: 50,
		bearing: -10,
		escala: 'ciudad',
		texto:
			'La Casa de l’Ardiaca reúne obras de épocas muy distintas, y no todo lo que hoy se ve es del siglo XVI.',
		certeza: 'comparable'
	},
	{
		id: 'llibreteria',
		nombre: 'Entorno de la Llibreteria',
		coord: [2.1779, 41.3831],
		zoom: 17.6,
		pitch: 45,
		bearing: 0,
		escala: 'ciudad',
		// REVISAR: qué tramos actuales correspondían a la Llibreteria del siglo XVI
		trazado: ['Baixada de la Llibreteria', 'Carrer de la Llibreteria'],
		texto: 'La calle de la Llibreteria debe su nombre a los libreros que tenían allí sus tiendas.',
		// REVISAR: ubicación de los talleres de imprenta de la época (no verificada)
		certeza: 'ilustrativo'
	},
	{
		id: 'portaferrissa',
		nombre: 'Portaferrissa y la Casa Gralla',
		coord: [2.1731, 41.3831],
		zoom: 17.6,
		pitch: 50,
		bearing: -30,
		escala: 'ciudad',
		trazado: ['Carrer de la Portaferrissa'],
		texto: 'En esta calle estaba la Casa Gralla, un palacio renacentista derribado en el siglo XIX.'
	},
	{
		id: 'montcada',
		nombre: 'Montcada, 13',
		// Número 13 actual, según OpenStreetMap
		// REVISAR: fuente que sitúa la casa en el número 13 y si la numeración de entonces coincide
		coord: [2.1807, 41.3852],
		exacto: true,
		trazado: ['Carrer de Montcada'],
		zoom: 17.4,
		pitch: 55,
		bearing: 20,
		escala: 'ciudad',
		texto:
			'Según la bibliografía, Boscán tuvo también casa en la calle Montcada, en lo que hoy es el número 13.',
		certeza: 'probable'
	}
];
