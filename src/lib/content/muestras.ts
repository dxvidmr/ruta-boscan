/**
 * Los recorridos de la web, en el orden en que se leen. El primero es la portada: la web
 * empieza en la Barcelona del Renacimiento y cada recorrido lleva al siguiente.
 */
export const muestras = [
	{
		slug: '',
		numero: 'I',
		titulo: 'Barcelona y el mundo de Boscán',
		resumen: 'Una panorámica de la ciudad, un viaje a Nápoles y un regreso a la imprenta barcelonesa.'
	},
	{
		slug: 'lugares',
		numero: 'II',
		titulo: 'Los lugares de Boscán',
		resumen: 'Las calles de Barcelona donde vivió Boscán.'
	},
	{
		slug: 'obras-1543',
		numero: 'III',
		titulo: 'Un libro de 1543',
		resumen:
			'La portada y el privilegio de las Obras de Boscán y Garcilaso, impresas en Barcelona tras la muerte del poeta.'
	},
	{
		slug: 'casa-gralla',
		numero: 'IV',
		titulo: 'Una casa desaparecida',
		resumen:
			'La Casa Gralla, un palacio renacentista de la Portaferrissa derribado en el siglo XIX.'
	},
	{
		slug: 'poema',
		numero: 'V',
		titulo: 'Dulce soñar',
		resumen: 'El soneto «Dulce soñar y dulce congojarme» en la edición de 1543.'
	}
] as const;

export type Muestra = (typeof muestras)[number];

export function siguiente(slug: string) {
	const i = muestras.findIndex((m) => m.slug === slug);
	return muestras[i + 1];
}
