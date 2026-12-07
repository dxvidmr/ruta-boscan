<script lang="ts">
	import { resolve } from '$app/paths';
	import { muestras } from '#lib/content/muestras.ts';
	import { getMedia } from '#lib/content/media.ts';

	const vista = getMedia('wyngaerde');
</script>

<header class="hero">
	<div class="pan" aria-hidden="true">
		<img src={vista.src} alt="" />
	</div>
	<div class="titulo">
		<p class="label">Una web documental</p>
		<h1>Boscán y la Barcelona<br />del Renacimiento</h1>
	</div>
</header>

<main>
	<section class="presentacion">
		<p>
			Historias que se cruzan: de un edificio a un libro, de una figura literaria a una relación
			familiar, de una calle de Barcelona a los ambientes cortesanos italianos.
		</p>
		<p class="caption">
			Demostración de recursos para la reunión del grupo. Los textos son provisionales y deberán
			revisarse con los investigadores.
		</p>
	</section>

	<ol class="muestras">
		{#each muestras as m (m.slug)}
			<li>
				<a href={resolve(`/${m.slug}`)}>
					<span class="numero antigua">{m.numero}</span>
					<span class="texto">
						<span class="label">{m.recurso}</span>
						<span class="nombre">{m.titulo}</span>
						<span class="resumen">{m.resumen}</span>
					</span>
				</a>
			</li>
		{/each}
	</ol>
</main>

<footer class="pie caption">
	<p>
		Vista de portada: Anton van den Wyngaerde, Barcelona, 1563 (dominio público). Proyecto en
		desarrollo.
	</p>
</footer>

<style>
	.hero {
		position: relative;
		height: 100svh;
		overflow: hidden;
		background: var(--night);
		color: var(--night-ink);
	}

	.pan {
		position: absolute;
		inset: 0;
	}

	.pan img {
		height: 100%;
		width: auto;
		max-width: none;
		opacity: 0.75;
		animation: pan 90s linear infinite alternate;
	}

	@keyframes pan {
		from {
			transform: translateX(0);
		}
		to {
			transform: translateX(calc(-100% + 100vw));
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.pan img {
			animation: none;
		}
	}

	.hero::after {
		content: '';
		position: absolute;
		inset: 0;
		background: linear-gradient(to top, rgb(18 17 15 / 0.85), transparent 55%);
	}

	.titulo {
		position: absolute;
		inset: auto var(--gutter) var(--space-2xl);
		z-index: 1;
		display: grid;
		gap: var(--space-s);
	}

	.titulo .label {
		color: var(--night-ink-soft);
	}

	h1 {
		font-size: var(--text-3xl);
	}

	main {
		max-width: var(--measure-wide);
		margin-inline: auto;
		padding: var(--space-3xl) var(--gutter);
	}

	.presentacion {
		display: grid;
		gap: var(--space-m);
		max-width: var(--measure);
		margin-bottom: var(--space-3xl);
	}

	.presentacion p:first-child {
		font-size: var(--text-xl);
		line-height: var(--leading-snug);
	}

	.muestras {
		list-style: none;
		padding: 0;
		display: grid;
		gap: var(--space-xl);
	}

	.muestras a {
		display: grid;
		grid-template-columns: 4rem 1fr;
		gap: var(--space-m);
		text-decoration: none;
	}

	.numero {
		font-size: var(--text-2xl);
		line-height: 1;
		color: var(--rubric);
	}

	.texto {
		display: grid;
		gap: var(--space-3xs);
	}

	.nombre {
		font-size: var(--text-xl);
		line-height: var(--leading-snug);
		transition: color var(--duration-fast) var(--ease-out);
	}

	.resumen {
		color: var(--ink-soft);
		max-width: var(--measure);
	}

	.muestras a:hover .nombre {
		color: var(--rubric);
	}

	.pie {
		padding: var(--space-xl) var(--gutter);
		text-align: center;
	}
</style>
