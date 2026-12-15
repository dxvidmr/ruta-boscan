import { writable } from 'svelte/store';
import { relatoEs } from './relato-es.ts';
import { relatoCa } from './relato-ca.ts';

export const idiomas = { es: 'Castellano', ca: 'Català' } as const;
export type Idioma = keyof typeof idiomas;
export type MensajeRelato = keyof typeof relatoEs;
export const idioma = writable<Idioma>('es');
export const relato = { es: relatoEs, ca: relatoCa } satisfies Record<Idioma, typeof relatoEs>;

const preferencia = 'ruta-boscan.idioma';

function esIdioma(valor: string | null): valor is Idioma {
	return valor !== null && Object.hasOwn(idiomas, valor);
}

export function idiomaGuardado(): Idioma {
	const enlace = new URLSearchParams(location.search).get('lang');
	if (esIdioma(enlace)) return enlace;
	try {
		const guardado = localStorage.getItem(preferencia);
		if (esIdioma(guardado)) return guardado;
	} catch {
		// El selector funciona en esta visita si el navegador bloquea el almacenamiento.
	}
	return 'es';
}

export function cambiarIdioma(nuevo: Idioma) {
	idioma.set(nuevo);
	document.documentElement.lang = nuevo;
	try {
		localStorage.setItem(preferencia, nuevo);
	} catch {
		// El cambio ya se ha aplicado.
	}
}
