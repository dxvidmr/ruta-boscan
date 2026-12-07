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
		coord: [2.1781, 41.3815],
		zoom: 17.6,
		pitch: 50,
		bearing: -20,
		escala: 'ciudad',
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
		texto:
			'La calle de la Llibreteria debe su nombre a los libreros que tenían allí sus tiendas. Las direcciones de los talleres de imprenta de la época no están verificadas.',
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
		texto: 'En esta calle estaba la Casa Gralla, un palacio renacentista derribado en el siglo XIX.'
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
			'La bibliografía menciona otra residencia de Boscán en la calle Montcada, en el barrio de la Ribera.',
		certeza: 'probable'
	}
];
