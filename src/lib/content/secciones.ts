/**
 * Secciones del recorrido de la portada, en el orden en que se leen. El índice salta a
 * cada una dentro del mismo scroll; el `id` es el ancla del paso donde empieza.
 */
export const secciones = [
	{
		id: 'barcelona',
		numero: 'I',
		titulo: { es: 'Barcelona desde el mar', ca: 'Barcelona des del mar' }
	},
	{
		id: 'mediterraneo',
		numero: 'II',
		titulo: { es: 'De Granada a Nápoles', ca: 'De Granada a Nàpols' }
	},
	{
		id: 'ciudad',
		numero: 'III',
		titulo: { es: 'Por las calles de Boscán', ca: 'Pels carrers de Boscà' }
	},
	{
		id: 'libro',
		numero: 'IV',
		titulo: { es: 'En el taller de Carles Amorós', ca: 'Al taller de Carles Amorós' }
	},
	{
		id: 'soneto',
		numero: 'V',
		titulo: { es: 'Dulce soñar', ca: 'Dulce soñar' }
	}
] as const;

export type Seccion = (typeof secciones)[number]['id'];
