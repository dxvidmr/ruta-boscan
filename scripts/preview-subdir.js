// Sirve `build/` bajo un subdirectorio arbitrario para comprobar que la web
// funciona como la colgará la universidad (p. ej. /departamento/boscan/).
// Uso: npm run build && npm run preview:subdir [-- /otra/ruta/]
import { createReadStream, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize, resolve } from 'node:path';

const root = resolve('build');
const prefix = (process.argv[2] ?? '/departamento/boscan/').replace(/\/?$/, '/');
const port = Number(process.env.PORT ?? 4180);

/** @type {Record<string, string>} */
const types = {
	'.html': 'text/html; charset=utf-8',
	'.js': 'text/javascript',
	'.mjs': 'text/javascript',
	'.css': 'text/css',
	'.json': 'application/json',
	'.svg': 'image/svg+xml',
	'.png': 'image/png',
	'.jpg': 'image/jpeg',
	'.jpeg': 'image/jpeg',
	'.webp': 'image/webp',
	'.avif': 'image/avif',
	'.woff2': 'font/woff2',
	'.mp3': 'audio/mpeg',
	'.m4a': 'audio/mp4',
	'.mp4': 'video/mp4',
	'.vtt': 'text/vtt',
	'.dzi': 'application/xml',
	'.txt': 'text/plain'
};

createServer((req, res) => {
	const url = decodeURIComponent(new URL(req.url ?? '/', 'http://x').pathname);
	if (!url.startsWith(prefix)) {
		res.writeHead(302, { Location: prefix }).end();
		return;
	}
	let file = join(root, normalize(url.slice(prefix.length)));
	if (!file.startsWith(root)) {
		res.writeHead(403).end();
		return;
	}
	try {
		if (statSync(file).isDirectory()) file = join(file, 'index.html');
		const { size } = statSync(file);
		const type = types[extname(file)] ?? 'application/octet-stream';
		// Soporte de Range, como Apache: lo necesitan audio, vídeo y PMTiles.
		const range = /bytes=(\d*)-(\d*)/.exec(req.headers.range ?? '');
		if (range) {
			const start = range[1] ? Number(range[1]) : size - Number(range[2]);
			const end = range[1] && range[2] ? Number(range[2]) : size - 1;
			res.writeHead(206, {
				'Content-Type': type,
				'Content-Range': `bytes ${start}-${end}/${size}`,
				'Content-Length': end - start + 1,
				'Accept-Ranges': 'bytes'
			});
			createReadStream(file, { start, end }).pipe(res);
		} else {
			res.writeHead(200, {
				'Content-Type': type,
				'Content-Length': size,
				'Accept-Ranges': 'bytes'
			});
			createReadStream(file).pipe(res);
		}
	} catch {
		res.writeHead(404, { 'Content-Type': 'text/plain' }).end('404');
	}
}).listen(port, () => console.log(`Sirviendo build/ en http://localhost:${port}${prefix}`));
