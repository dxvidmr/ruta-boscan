/**
 * Secciones del recorrido de la portada, en el orden en que se leen. El índice salta a
 * cada una dentro del mismo scroll; el `id` es el ancla del paso donde empieza.
 */
export const secciones = [
	{
		id: 'barcelona',
		numero: 'I',
		titulo: 'Barcelona desde el mar'
	},
	{
		id: 'mediterraneo',
		numero: 'II',
		titulo: 'De Granada a Nápoles'
	},
	{
		id: 'ciudad',
		numero: 'III',
		titulo: 'Por las calles de Boscán'
	},
	{
		id: 'libro',
		numero: 'IV',
		titulo: 'En el taller de Carles Amorós'
	},
	{
		id: 'soneto',
		numero: 'V',
		titulo: 'Dulce soñar'
	}
] as const;

export type Seccion = (typeof secciones)[number]['id'];
