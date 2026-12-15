import type { Idioma } from '#lib/i18n/index.ts';

export type Lugar = {
	id: string;
	nombre: string;
	/** [longitud, latitud] — aproximadas hasta su revisión */
	coord: [number, number];
	zoom: number;
	pitch?: number;
	bearing?: number;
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
		escala: 'ciudad'
	},
	{
		id: 'lledo-regomir',
		nombre: 'Calles Lledó y Regomir',
		coord: [2.1791, 41.3819],
		zoom: 17.6,
		pitch: 50,
		bearing: -20,
		escala: 'ciudad',
		trazado: ['Carrer de Lledó', 'Carrer del Regomir']
	},
	{
		id: 'sant-just',
		nombre: 'Sant Just i Pastor',
		coord: [2.1775, 41.3825],
		zoom: 17.8,
		pitch: 50,
		bearing: 10,
		escala: 'ciudad'
	},
	{
		id: 'centelles',
		nombre: 'Palau Centelles',
		coord: [2.1767, 41.3821],
		zoom: 17.8,
		pitch: 55,
		bearing: 30,
		escala: 'ciudad'
	},
	{
		id: 'ardiaca',
		nombre: 'Casa de l’Ardiaca',
		coord: [2.1761, 41.384],
		zoom: 17.8,
		pitch: 50,
		bearing: -10,
		escala: 'ciudad'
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
		trazado: ['Baixada de la Llibreteria', 'Carrer de la Llibreteria']
	},
	{
		id: 'portaferrissa',
		nombre: 'Portaferrissa y la Casa Gralla',
		coord: [2.1731, 41.3831],
		zoom: 17.6,
		pitch: 50,
		bearing: -30,
		escala: 'ciudad',
		trazado: ['Carrer de la Portaferrissa']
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
		escala: 'ciudad'
	}
];
const rotulos: Record<Idioma, Readonly<Record<string, string | undefined>>> = {
	es: {},
	ca: {
		Valencia: 'València',
		Nápoles: 'Nàpols',
		Venecia: 'Venècia',
		'ciutat-vella': 'La ciutat de Boscà',
		'lledo-regomir': 'Carrers de Lledó i del Regomir',
		llibreteria: 'Entorn de la Llibreteria',
		portaferrissa: 'Portaferrissa i la Casa Gralla'
	}
};

export function rotuloLugar(id: string, nombre: string, idioma: Idioma) {
	return rotulos[idioma][id] ?? nombre;
}
