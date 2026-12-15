/**
 * Registro de imágenes. Cada recurso lleva su procedencia y licencia: así el pie de
 * imagen y los créditos se generan desde aquí y nunca se pierden.
 * (Más adelante pasará a ficheros YAML validados en el build.)
 */
import { asset } from '$app/paths';
import type { Idioma } from '#lib/i18n/index.ts';

export type Media = {
	file: string;
	width: number;
	height: number;
	title: string;
	author?: string;
	date?: string;
	source: { label: string; url: string };
	license: string;
};

const media = {
	wyngaerde: {
		file: '/media/vistas/wyngaerde-1563.jpg',
		width: 5623,
		height: 1515,
		title: 'Vista de Barcelona',
		author: 'Anton van den Wyngaerde',
		date: '1563',
		source: {
			label: 'Wikimedia Commons',
			url: 'https://commons.wikimedia.org/wiki/File:Barcelona_el_1563,_Anthonis_van_den_Wyngaerde.jpg'
		},
		license: 'Dominio público'
	},
	wyngaerdeDibujo: {
		file: '/media/vistas/wyngaerde-1563-dibujo.jpg',
		width: 4558,
		height: 546,
		title: 'Dibujo preparatorio para la vista de Barcelona',
		author: 'Anton van den Wyngaerde',
		date: '1563',
		source: {
			label: 'Wikimedia Commons',
			url: 'https://commons.wikimedia.org/wiki/File:Dibuix_preparatori_per_a_la_vista_de_Barcelona,_1563,_Antoni_van_den_Wijngaerde.jpg'
		},
		license: 'Dominio público'
	},
	braun: {
		file: '/media/vistas/braun-hogenberg-1572.jpg',
		width: 2054,
		height: 760,
		title: 'Barcelona, en Civitates orbis terrarum',
		author: 'Georg Braun y Frans Hogenberg',
		date: '1572',
		source: {
			label: 'Universitätsbibliothek Heidelberg, vía Wikimedia Commons',
			url: 'https://commons.wikimedia.org/wiki/File:Braun_Barcelona_UBHD.jpg'
		},
		license: 'Dominio público'
	},
	napoles: {
		file: '/media/vistas/braun-napoles-1572.jpg',
		width: 2104,
		height: 1507,
		title: 'Nápoles, en Civitates orbis terrarum',
		author: 'Georg Braun y Frans Hogenberg',
		date: '1572',
		source: {
			label: 'Universitätsbibliothek Heidelberg, vía Wikimedia Commons',
			url: 'https://commons.wikimedia.org/wiki/File:Braun_Napoli_UBHD.jpg'
		},
		license: 'Dominio público'
	},
	granada: {
		file: '/media/vistas/braun-granada-1572.jpg',
		width: 1400,
		height: 914,
		title: 'Granada, en Civitates orbis terrarum',
		// REVISAR: la cartela firma el dibujo Joris Hoefnagel y parece fecharlo en 1563
		author: 'Georg Braun y Frans Hogenberg',
		date: '1572',
		source: {
			label: 'Universitätsbibliothek Heidelberg, vía Wikimedia Commons',
			url: 'https://commons.wikimedia.org/wiki/File:Braun_Granada_UBHD.jpg'
		},
		license: 'Dominio público'
	},
	// REVISAR: la ficha de Internet Archive describe este ejemplar como facsímil de 1936
	// (Madrid, Biblioteca Nueva), pero lleva el exlibris del legado de George Ticknor (m. 1871)
	// y una nota manuscrita «Esta edición es la primera»: probablemente es un original de 1543.
	// Confirmar con la Boston Public Library (signatura D.154.25) antes de publicar los créditos.
	portada1543: {
		file: '/media/obras-1543/portada.jpg',
		width: 2370,
		height: 3506,
		title: 'Las obras de Boscán y algunas de Garcilasso de la Vega, portada',
		author: 'Barcelona, Carles Amorós',
		date: '1543',
		source: {
			label: 'Boston Public Library, vía Internet Archive',
			url: 'https://archive.org/details/lasobrasdeboscan00bosc_2/page/n14/mode/1up'
		},
		// REVISAR: condiciones de reproducción de la Boston Public Library
		license: 'Dominio público'
	},
	privilegio1543: {
		file: '/media/obras-1543/privilegio.jpg',
		width: 2395,
		height: 3531,
		title: 'Las obras de Boscán…, privilegio real',
		author: 'Barcelona, Carles Amorós',
		date: '1543',
		source: {
			label: 'Boston Public Library, vía Internet Archive',
			url: 'https://archive.org/details/lasobrasdeboscan00bosc_2/page/n24/mode/1up'
		},
		// REVISAR: condiciones de reproducción de la Boston Public Library
		license: 'Dominio público'
	},
	folio1: {
		file: '/media/obras-1543/folio-1.jpg',
		width: 2395,
		height: 3531,
		title: 'Las obras de Boscán…, folio I',
		author: 'Barcelona, Carles Amorós',
		date: '1543',
		source: {
			label: 'Boston Public Library, vía Internet Archive',
			url: 'https://archive.org/details/lasobrasdeboscan00bosc_2/page/n28/mode/1up'
		},
		// REVISAR: condiciones de reproducción de la Boston Public Library
		license: 'Dominio público'
	},
	soneto1543: {
		file: '/media/obras-1543/soneto-dulce-sonar.jpg',
		width: 2206,
		height: 3624,
		title: 'Las obras de Boscán…, f. LIIII v: soneto «Dulce soñar y dulce congoxarme»',
		author: 'Barcelona, Carles Amorós',
		date: '1543',
		source: {
			label: 'Boston Public Library, vía Internet Archive',
			url: 'https://archive.org/details/lasobrasdeboscan00bosc_2/page/n139/mode/1up'
		},
		// REVISAR: condiciones de reproducción de la Boston Public Library
		license: 'Dominio público'
	},
	plano1806: {
		file: '/media/planos/barcelona-1806.jpg',
		width: 2871,
		height: 2014,
		title: 'Plano de la ciudad y del puerto de Barcelona',
		author: 'Pierre Lartigue y Jacques Moulinier',
		date: 'h. 1806',
		source: {
			label: 'Biblioteca Nacional de España, vía Wikimedia Commons',
			url: 'https://commons.wikimedia.org/wiki/File:BNE.Barcelona.planos.1806.jpg'
		},
		license: 'Dominio público'
	},
	casaGralla: {
		file: '/media/arquitectura/casa-gralla-1850.jpg',
		width: 2509,
		height: 3000,
		title: 'Fachada de la Casa Gralla, calle de la Portaferrissa',
		date: 'h. 1850',
		source: {
			label: 'Museu Nacional d’Art de Catalunya, vía Wikimedia Commons',
			url: 'https://commons.wikimedia.org/wiki/File:Casa_Gralla_MNAC.jpg'
		},
		license: 'Dominio público'
	}
} satisfies Record<string, Media>;

export type MediaKey = keyof typeof media;

const titulosCa: Record<MediaKey, string> = {
	wyngaerde: 'Vista de Barcelona',
	wyngaerdeDibujo: 'Dibuix preparatori per a la vista de Barcelona',
	braun: 'Barcelona, a Civitates orbis terrarum',
	napoles: 'Nàpols, a Civitates orbis terrarum',
	granada: 'Granada, a Civitates orbis terrarum',
	portada1543: 'Las obras de Boscán y algunas de Garcilasso de la Vega, portada',
	privilegio1543: 'Las obras de Boscán…, privilegi reial',
	folio1: 'Las obras de Boscán…, foli I',
	soneto1543: 'Las obras de Boscán…, f. LIIII v: sonet «Dulce soñar y dulce congoxarme»',
	plano1806: 'Plànol de la ciutat i del port de Barcelona',
	casaGralla: 'Façana de la Casa Gralla, carrer de la Portaferrissa'
};

/**
 * Páginas interiores del segundo libro (sonetos de Boscán), del mismo ejemplar de 1543.
 * Se muestran juntas, en cuadrícula, antes de llegar al soneto «Dulce soñar». La página n de
 * Internet Archive y el folio impreso se corresponden: n = 112 + 2 × (folio − 41), +1 si es
 * vuelto.
 */
const folios: [n: number, folio: string][] = [
	[112, 'XLI'],
	[118, 'XLIIII'],
	[124, 'XLVII'],
	[130, 'L'],
	[133, 'LI v'],
	[136, 'LIII'],
	[142, 'LVI'],
	[145, 'LVII v'],
	[160, 'LXV'],
	[163, 'LXVI v'],
	[166, 'LXVIII']
];

export const paginasInteriores = folios.map(
	([n, folio]): Media & { src: string; folio: string } => {
		const m: Media = {
			file: `/media/obras-1543/interior/n${n}.jpg`,
			width: 600,
			height: 986,
			title: `Las obras de Boscán…, f. ${folio}`,
			author: 'Barcelona, Carles Amorós',
			date: '1543',
			source: {
				label: 'Boston Public Library, vía Internet Archive',
				url: `https://archive.org/details/lasobrasdeboscan00bosc_2/page/n${n}/mode/1up`
			},
			// REVISAR: condiciones de reproducción de la Boston Public Library
			license: 'Dominio público'
		};
		return { ...m, folio, src: asset(m.file.slice(1) as Parameters<typeof asset>[0]) };
	}
);

export function getMedia(key: MediaKey, idioma: Idioma = 'es') {
	const m: Media = media[key];
	const src = asset(m.file.slice(1) as Parameters<typeof asset>[0]);
	if (idioma === 'ca') {
		return {
			...m,
			src,
			title: titulosCa[key],
			author: m.author?.replace(' y ', ' i '),
			date: m.date?.replace(/^h\. /, 'c. '),
			source: { ...m.source, label: m.source.label.replace('vía ', 'via ') },
			license: m.license === 'Dominio público' ? 'Domini públic' : m.license
		};
	}
	return { ...m, src };
}

export function credit(m: Media) {
	return [m.author, m.title, m.date].filter(Boolean).join(', ');
}
