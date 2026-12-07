<script lang="ts">
	import MuestraChrome from '#lib/components/MuestraChrome.svelte';
	import MuestraIntro from '#lib/components/MuestraIntro.svelte';
	import GuidedScene, { type Paso } from '#lib/components/GuidedScene.svelte';

	const pasos: Paso[] = [
		{
			imagen: 'wyngaerde',
			focus: { x: 0.5, y: 0.5, z: 1 },
			titulo: 'Barcelona, 1563',
			texto:
				'Anton van den Wyngaerde dibujó la ciudad vista desde el mar, dentro de la serie de vistas de ciudades que realizó para Felipe II. Es una imagen posterior a la muerte de Boscán (1542), pero es la más cercana y detallada que tenemos de su Barcelona.'
		},
		{
			imagen: 'wyngaerde',
			focus: { x: 0.14, y: 0.38, z: 3 },
			titulo: 'Montjuïc',
			texto:
				'A la izquierda se levanta la montaña de Montjuïc, con su torre de señales. Desde allí se avisaba de las naves que se acercaban a la costa.'
		},
		{
			imagen: 'wyngaerde',
			focus: { x: 0.24, y: 0.55, z: 3.2 },
			titulo: 'La muralla de mar',
			texto:
				'Al pie de la montaña, las atarazanas y el largo lienzo de muralla que cerraba la ciudad frente a la playa.'
		},
		{
			imagen: 'wyngaerde',
			focus: { x: 0.55, y: 0.62, z: 2.6 },
			titulo: 'Naves ante la ciudad',
			texto:
				'Galeras, naos y barcas de pesca ocupan la playa. Por este mar llegaban libros, mercancías y noticias de Valencia, Nápoles o Venecia.'
		},
		{
			imagen: 'wyngaerde',
			focus: { x: 0.55, y: 0.35, z: 3 },
			titulo: 'El caserío',
			texto:
				'Entre la catedral y el mar se apretaban las calles donde vivieron Boscán y su familia. La vista no permite señalar sus casas: lo que vemos es el tejido urbano en el que se insertaban.',
			certeza: 'comparable'
		},
		{
			imagen: 'wyngaerdeDibujo',
			focus: { x: 0.5, y: 0.5, z: 1 },
			titulo: 'El dibujo previo',
			texto:
				'Wyngaerde trabajaba a partir de apuntes tomados del natural. Este dibujo preparatorio, del mismo año, muestra la vista antes del color y de los detalles.'
		},
		{
			imagen: 'braun',
			focus: { x: 0.5, y: 0.5, z: 1 },
			titulo: 'La imagen que circuló',
			texto:
				'Pocos años después, el atlas de Georg Braun y Frans Hogenberg difundió por Europa otra imagen de Barcelona. Comparar las vistas permite discutir qué fue observación y qué convención.'
		}
	];
</script>

<MuestraChrome slug="vista-1563">
	<MuestraIntro numero="I" titulo="Barcelona desde el mar">
		Una panorámica histórica puede recorrerse como un plano de cine: la narración decide hacia dónde
		mira la cámara.
	</MuestraIntro>

	<GuidedScene {pasos} />
</MuestraChrome>
