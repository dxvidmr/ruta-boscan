<!-- Pie de crédito discreto, generado desde el registro de imágenes. -->
<script lang="ts">
	import { credit, type Media } from '#lib/content/media.ts';

	let { media, class: className = '' }: { media: Media; class?: string } = $props();
</script>

<p class="credit caption {className}">
	{credit(media)} ·
	<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- enlace externo -->
	<a href={media.source.url} target="_blank" rel="noopener">{media.source.label}</a>
	· {media.license}
</p>

<style>
	.credit {
		font-size: var(--text-xs);
		color: inherit;
		opacity: 0.65;
	}
</style>
