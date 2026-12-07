/** Las muestras de la demo, en el orden en que se presentan. */
export const muestras = [
	{
		slug: 'vista-1563',
		numero: 'I',
		titulo: 'Barcelona desde el mar',
		resumen:
			'Recorrer la vista de Wyngaerde como un travelling y compararla con otras imágenes de la ciudad.',
		recurso: 'Panorámica histórica guiada'
	},
	{
		slug: 'lugares',
		numero: 'II',
		titulo: 'Los lugares de Boscán',
		resumen: 'De la calle Lledó a la Llibreteria: un mapa que se mueve con la narración.',
		recurso: 'Mapa vinculado al scroll'
	},
	{
		slug: 'obras-1543',
		numero: 'III',
		titulo: 'Un libro de 1543',
		resumen:
			'La portada de las Obras de Boscán y Garcilaso, detalle a detalle, y el privilegio que nombra a Ana Girón.',
		recurso: 'Facsímil ampliable'
	},
	{
		slug: 'casa-gralla',
		numero: 'IV',
		titulo: 'Una casa desaparecida',
		resumen: 'La Casa Gralla de la Portaferrissa, antes y ahora.',
		recurso: 'Comparación de imágenes'
	},
	{
		slug: 'poema',
		numero: 'V',
		titulo: 'Escuchar a Boscán',
		resumen: 'Un soneto para leer y escuchar, verso a verso.',
		recurso: 'Texto con audio'
	}
] as const;

export type Muestra = (typeof muestras)[number];

export function siguiente(slug: string) {
	const i = muestras.findIndex((m) => m.slug === slug);
	return muestras[i + 1];
}
