// Copia a static/vendor/ los archivos de librerías que deben servirse tal cual
// (p. ej. el worker de MapLibre, que Vite no puede empaquetar). Se ejecuta antes de dev y build.
// Se guardan como .js y no .mjs: muchos servidores (Apache antiguos) sirven .mjs con un tipo
// MIME genérico y el navegador rechaza el módulo.
import { cpSync, mkdirSync } from 'node:fs';

const files = [
	[
		'node_modules/maplibre-gl/dist/maplibre-gl-worker.mjs',
		'static/vendor/maplibre/maplibre-gl-worker.js'
	]
];

mkdirSync('static/vendor/maplibre', { recursive: true });
for (const [from, to] of files) cpSync(from, to);
console.log(`vendor: ${files.length} archivo(s) copiado(s)`);
