/**
 * Los recorridos de la web, en el orden en que se leen. El primero es la portada: la web
 * empieza contando Barcelona desde el mar y cada recorrido lleva al siguiente.
 */
export const muestras = [
	{
		slug: '',
		numero: 'I',
		titulo: 'Barcelona desde el mar',
		resumen: 'La vista de Wyngaerde de 1563 y los lazos de Barcelona con Italia.'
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
