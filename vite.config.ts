import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},

			// Salida 100 % estática: una carpeta `build/` que se puede colgar en
			// cualquier subdirectorio (Apache/Nginx/IIS) sin configuración. Sin opciones
			// para que Vercel active su modo zero-config en las vistas previas.
			adapter: adapter(),

			prerender: {
				// Los audios se graban más tarde: su ausencia avisa, pero no rompe el build.
				// Cualquier otro enlace roto sí lo rompe.
				handleHttpError: ({ path, message }) => {
					if (path.startsWith('/media/audio/')) return console.warn(`Audio pendiente: ${path}`);
					throw new Error(message);
				}
			},

			paths: {
				// Rutas relativas en el HTML generado: la web funciona igual en
				// https://dominio/ que en https://universidad.es/departamento/boscan/
				relative: true
			}
		})
	]
});
