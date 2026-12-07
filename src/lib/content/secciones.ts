/**
 * Secciones del recorrido de la portada, en el orden en que se leen. El índice salta a
 * cada una dentro del mismo scroll; el `id` es el ancla del paso donde empieza.
 */
export const secciones = [
	{
		id: 'barcelona',
		numero: 'I',
		titulo: 'Barcelona desde el mar',
		resumen: 'La ciudad que conoció Boscán, en la vista de Anton van den Wyngaerde de 1563.'
	},
	{
		id: 'mediterraneo',
		numero: 'II',
		titulo: 'De Granada a Nápoles',
		resumen: 'La conversación con Navagero en 1526 y la amistad con Garcilaso.'
	},
	{
		id: 'ciudad',
		numero: 'III',
		titulo: 'Por las calles de Boscán',
		resumen: 'Lledó, Regomir, Montcada, la Casa Gralla y la Llibreteria, sobre el plano de 1806.'
	},
	{
		id: 'libro',
		numero: 'IV',
		titulo: 'En el taller de Carles Amorós',
		resumen:
			'El acuerdo con el librero Joan Bages, la muerte del poeta y el privilegio de Ana Girón de Rebolledo.'
	},
	{
		id: 'soneto',
		numero: 'V',
		titulo: 'Dulce soñar',
		resumen: 'Un soneto del segundo libro, junto a su página de 1543.'
	}
] as const;

export type Seccion = (typeof secciones)[number]['id'];
