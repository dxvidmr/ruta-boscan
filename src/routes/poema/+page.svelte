<script lang="ts">
	import { asset } from '$app/paths';
	import MuestraChrome from '#lib/components/MuestraChrome.svelte';
	import MuestraIntro from '#lib/components/MuestraIntro.svelte';
	import PoemPlayer from '#lib/components/PoemPlayer.svelte';

	// Transcripción modernizada provisional: deberá ajustarse a la edición que elijan los investigadores.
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
	<MuestraIntro numero="V" titulo="Escuchar a Boscán">
		Todos los textos podrán leerse y escucharse. El audio es opcional: quien prefiera leer tiene el
		poema completo a la vista.
	</MuestraIntro>

	<section class="soneto">
		<p class="label">Juan Boscán · Soneto</p>
		<PoemPlayer
			{versos}
			{tiempos}
			estrofas={[3, 7, 10]}
			audio={asset('media/audio/dulce-sonar.m4a' as Parameters<typeof asset>[0])}
		/>
		<p class="nota caption">
			Transcripción modernizada provisional. En la versión final, el texto se cotejará con la
			edición elegida y podrá consultarse junto a la página impresa de 1543.
		</p>
	</section>
</MuestraChrome>

<style>
	.soneto {
		display: grid;
		justify-items: center;
		gap: var(--space-xl);
		padding: var(--space-2xl) var(--gutter) var(--space-xl);
	}

	.nota {
		max-width: var(--measure);
		text-align: center;
	}
</style>
