/**
 * Planos históricos que se superponen al mapa actual.
 *
 * Las esquinas se calculan con una transformación afín ajustada a cuatro puntos de control
 * (extremos de la Rambla, el arsenal de la Ciutadella —hoy Parlament— y el castillo de
 * Montjuïc). El error es de unos 20–40 m: sirve para reconocer calles, no para medir.
 */
export type Plano = {
	/** Clave en media.ts */
	media: 'plano1806';
	/** Esquinas [lng, lat] en el orden de MapLibre: sup. izq., sup. der., inf. der., inf. izq. */
	esquinas: [[number, number], [number, number], [number, number], [number, number]];
};

export const plano1806: Plano = {
	media: 'plano1806',
	esquinas: [
		[2.144402, 41.373719],
		[2.177155, 41.401885],
		[2.201606, 41.383383],
		[2.168853, 41.355218]
	]
};
