/**
 * Secciones del recorrido de la portada, en el orden en que se leen. El índice salta a
 * cada una dentro del mismo scroll; el `id` es el ancla del paso donde empieza.
 */
export const secciones = [
	{
		id: 'barcelona',
		numero: 'I',
		titulo: 'Barcelona y su puerto',
		resumen: 'La ciudad en la vista de Anton van den Wyngaerde, de 1563.'
	},
	{
		id: 'mediterraneo',
		numero: 'II',
		titulo: 'El Mediterráneo',
		resumen: 'Boscán, Navagero y Garcilaso, entre Barcelona, Granada y Nápoles.'
	},
	{
		id: 'ciudad',
		numero: 'III',
		titulo: 'Las calles de Boscán',
		resumen: 'La ciudad vieja sobre un plano de hacia 1806.'
	},
	{
		id: 'libro',
		numero: 'IV',
		titulo: 'El libro de 1543',
		resumen: 'Las obras de Boscán y Garcilaso, y el privilegio que pidió Ana Girón de Rebolledo.'
	},
	{
		id: 'soneto',
		numero: 'V',
		titulo: 'Dulce soñar',
		resumen: 'El soneto, junto a su página de 1543.'
	}
] as const;

export type Seccion = (typeof secciones)[number]['id'];
