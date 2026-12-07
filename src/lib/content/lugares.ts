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
	/** Marcadores que se muestran en este paso */
	escala: 'mediterraneo' | 'ciudad';
};

export const ciudades: { nombre: string; coord: [number, number] }[] = [
	{ nombre: 'Barcelona', coord: [2.1734, 41.3851] },
	{ nombre: 'Valencia', coord: [-0.3763, 39.4699] },
	{ nombre: 'Granada', coord: [-3.5986, 37.1773] },
	{ nombre: 'Nápoles', coord: [14.2681, 40.8518] },
	{ nombre: 'Venecia', coord: [12.3155, 45.4408] }
];

export const lugares: Lugar[] = [
	{
		id: 'mediterraneo',
		nombre: 'Un mundo mediterráneo',
		coord: [7.5, 41],
		zoom: 4.3,
		escala: 'mediterraneo',
		texto:
			'Las relaciones de Boscán llevan de Barcelona a Valencia, Granada, Nápoles o Venecia. El mapa solo viaja cuando el relato lo justifica, precisando siempre la naturaleza de cada vínculo.'
	},
	{
		id: 'ciutat-vella',
		nombre: 'La ciudad de Boscán',
		coord: [2.1768, 41.3828],
		zoom: 15.4,
		escala: 'ciudad',
		texto:
			'Dentro de las murallas, unas pocas calles concentran casi todo lo que sabemos de su vida en Barcelona.'
	},
	{
		id: 'lledo-regomir',
		nombre: 'Calles Lledó y Regomir',
		coord: [2.1781, 41.3815],
		zoom: 17.6,
		pitch: 50,
		bearing: -20,
		escala: 'ciudad',
		texto:
			'Residencias, relaciones familiares y patrimonio. La documentación permite situar a la familia en la zona; la localización exacta de las casas sigue en discusión.',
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
		texto: 'La parroquia del barrio: geografía parroquial y vínculos familiares de la zona.'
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
			'Una residencia señorial de comienzos del siglo XVI. Su patio sirve para imaginar, por comparación, cómo pudieron ser las casas del círculo de Boscán.',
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
			'Ejemplo de reformas y continuidad de la arquitectura doméstica. No todo lo que hoy se ve pertenece a la misma fase.',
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
		texto:
			'El comercio del libro y la geografía editorial de la ciudad, sin asignar talleres a direcciones que no estén verificadas.',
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
		texto:
			'Aquí se levantaba la Casa Gralla, un palacio renacentista derribado en el siglo XIX. Lo recuperamos en la muestra IV.'
	},
	{
		id: 'montcada',
		nombre: 'Calle Montcada',
		coord: [2.1811, 41.3847],
		zoom: 17.4,
		pitch: 55,
		bearing: 20,
		escala: 'ciudad',
		texto:
			'Otra residencia mencionada en la bibliografía, y una calle de palacios que ofrece patios y galerías para grabar.',
		certeza: 'probable'
	}
];
