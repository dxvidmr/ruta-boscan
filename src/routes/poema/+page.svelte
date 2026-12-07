<script lang="ts">
	import { asset } from '$app/paths';
	import MuestraChrome from '#lib/components/MuestraChrome.svelte';
	import MuestraIntro from '#lib/components/MuestraIntro.svelte';
	import PoemPlayer from '#lib/components/PoemPlayer.svelte';
	import Credit from '#lib/components/Credit.svelte';
	import { getMedia } from '#lib/content/media.ts';

	const pagina = getMedia('soneto1543');

	// Transcripción modernizada provisional del texto de 1543 (f. LIIII v): deberá ajustarse a la
	// edición que elijan los investigadores.
	const versos = [
		'Dulce soñar y dulce congojarme,',
		'cuando estaba soñando que soñaba;',
		'dulce gozar con lo que me engañaba,',
		'si un poco más durara el engañarme;',
		'dulce no estar en mí, que figurarme',
		'podía cuanto bien yo deseaba;',
		'dulce placer, aunque me importunaba',
		'que alguna vez llegaba a despertarme.',
		'¡Oh sueño, cuánto más leve y sabroso',
		'me fueras si vinieras tan pesado',
		'que asentaras en mí con más reposo!',
		'Durmiendo, en fin, fui bienaventurado,',
		'y es justo en la mentira ser dichoso',
		'quien siempre en la verdad fue desdichado.'
	];

	// Se rellenan tras grabar, con el modo ?marcar
	const tiempos: number[] = [];
</script>

<MuestraChrome slug="poema">
	<MuestraIntro titulo="Dulce soñar">
		En este soneto Boscán habla de un sueño feliz que termina al despertar. Se imprimió en 1543, en
		el folio LIIII vuelto de sus obras.
	</MuestraIntro>

	<section class="soneto">
		<figure class="pagina">
			<img
				src={pagina.src}
				alt="El soneto «Dulce soñar y dulce congoxarme» en la edición de Barcelona de 1543, folio LIIII vuelto"
				width={pagina.width}
				height={pagina.height}
				loading="lazy"
			/>
			<figcaption><Credit media={pagina} /></figcaption>
		</figure>

		<div class="texto">
			<PoemPlayer
				{versos}
				{tiempos}
				estrofas={[3, 7, 10]}
				audio={asset('media/audio/dulce-sonar.m4a' as Parameters<typeof asset>[0])}
			/>
			<p class="fuente caption">
				<i>Las obras de Boscán y algunas de Garcilasso de la Vega</i>, Barcelona, Carles Amorós,
				1543, f. LIIII v. Texto con grafía modernizada.
			</p>
		</div>
	</section>
</MuestraChrome>

<style>
	.soneto {
		display: grid;
	}

	/* La página impresa, en vitrina: solo la mitad superior, donde está el soneto */
	.pagina {
		display: grid;
		justify-items: center;
		align-content: center;
		gap: var(--space-s);
		padding: var(--space-2xl) var(--gutter) var(--space-l);
		background: var(--night);
	}

	.pagina img {
		width: 100%;
		max-width: 34rem;
		height: auto;
		aspect-ratio: 2206 / 1620;
		object-fit: cover;
		object-position: top;
	}

	.pagina figcaption {
		max-width: 34rem;
		color: var(--night-ink-soft);
	}

	.pagina :global(.credit) {
		color: inherit;
	}

	.pagina :global(.credit a) {
		color: var(--night-ink);
	}

	.texto {
		display: grid;
		justify-items: center;
		align-content: center;
		gap: var(--space-xl);
		padding: var(--space-2xl) var(--gutter) var(--space-xl);
	}

	.fuente {
		max-width: var(--measure);
		text-align: center;
	}

	@media (min-width: 64rem) {
		.soneto {
			grid-template-columns: 2fr 3fr;
		}

		.pagina {
			position: sticky;
			top: 0;
			min-height: 100svh;
			align-self: start;
		}
	}
</style>
