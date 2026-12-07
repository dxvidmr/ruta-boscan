/**
 * Planos históricos que se superponen al mapa actual.
 *
 * Las esquinas de partida salieron de una transformación afín ajustada a cuatro puntos de
 * control (extremos de la Rambla, el arsenal de la Ciutadella —hoy Parlament— y el castillo
 * de Montjuïc). Después se ajustaron a mano sobre las calles con la página de desarrollo
 * /alinear/ (2026-12-07). Encaja bien en torno a la Rambla y se desvía algo más lejos de
 * ella: sirve para reconocer calles, no para medir.
 * REVISAR: mejorar el ajuste lejos de la Rambla (pares de puntos o deformación por zonas).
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
		[2.145232, 41.373924],
		[2.17746, 41.40106],
		[2.200984, 41.382883],
		[2.168755, 41.355748]
	]
};
