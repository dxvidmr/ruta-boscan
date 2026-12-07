<!--
	Visor libre de facsímiles a pantalla completa (OpenSeadragon).
	Ahora carga imágenes simples; más adelante, teselas DZI/IIIF generadas en el build.
-->
<script lang="ts">
	import type { Media } from '#lib/content/media.ts';

	let {
		paginas,
		open = $bindable(false)
	}: {
		paginas: (Media & { src: string })[];
		open?: boolean;
	} = $props();

	let dialog: HTMLDialogElement;
	let host = $state<HTMLDivElement>();
	let pagina = $state(0);
	let viewer: import('openseadragon').Viewer | undefined;

	$effect(() => {
		if (!open) return;
		dialog.showModal();
		let cancelled = false;
		void import('openseadragon').then(({ default: OSD }) => {
			if (cancelled || !host) return;
			viewer = OSD({
				element: host,
				// Imagen simple (sin teselas): el tipo de OSD no lo contempla, de ahí el cast.
				tileSources: paginas.map((p) => ({ type: 'image', url: p.src })) as unknown as string[],
				sequenceMode: true,
				showNavigationControl: false,
				showSequenceControl: false,
				showNavigator: true,
				navigatorPosition: 'TOP_RIGHT',
				visibilityRatio: 0.8,
				minZoomImageRatio: 0.8,
				maxZoomPixelRatio: 3,
				animationTime: 0.9,
				gestureSettingsMouse: { clickToZoom: true, scrollToZoom: true }
			});
			viewer.addHandler('page', (e) => (pagina = e.page));
		});
		return () => {
			cancelled = true;
			viewer?.destroy();
			viewer = undefined;
			if (dialog.open) dialog.close();
		};
	});

	const ir = (i: number) => viewer?.goToPage(i);
	const zoom = (f: number) => viewer?.viewport.zoomBy(f);
</script>

<dialog bind:this={dialog} onclose={() => (open = false)} aria-label="Visor de facsímil">
	<div class="osd" bind:this={host}></div>

	<div class="barra">
		<p class="caption">
			<span class="label">{pagina + 1} / {paginas.length}</span>
			{paginas[pagina]?.title}
		</p>
		<div class="botones">
			<button onclick={() => ir(pagina - 1)} disabled={pagina === 0} aria-label="Página anterior">
				←
			</button>
			<button
				onclick={() => ir(pagina + 1)}
				disabled={pagina === paginas.length - 1}
				aria-label="Página siguiente"
			>
				→
			</button>
			<button onclick={() => zoom(1.5)} aria-label="Acercar">+</button>
			<button onclick={() => zoom(1 / 1.5)} aria-label="Alejar">−</button>
			<button onclick={() => (open = false)} aria-label="Cerrar visor">Cerrar</button>
		</div>
	</div>
</dialog>

<style>
	dialog {
		width: 100vw;
		height: 100svh;
		max-width: none;
		max-height: none;
		padding: 0;
		border: 0;
		background: var(--night);
		color: var(--night-ink);
	}

	dialog::backdrop {
		background: var(--night);
	}

	.osd {
		position: absolute;
		inset: 0;
	}

	.barra {
		position: absolute;
		inset: auto 0 0;
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: var(--space-s);
		padding: var(--space-s) var(--gutter);
		background: linear-gradient(to top, rgb(18 17 15 / 0.9), transparent);
	}

	.barra .caption,
	.barra .label {
		color: var(--night-ink-soft);
	}

	.botones {
		display: flex;
		gap: var(--space-3xs);
	}

	button {
		min-width: 2.75rem;
		height: 2.75rem;
		padding-inline: var(--space-xs);
		border: 0;
		border-radius: 999px;
		background: rgb(255 255 255 / 0.08);
		font-family: var(--font-sans);
		font-size: var(--text-sm);
		cursor: pointer;
		transition: background var(--duration-fast) var(--ease-out);
	}

	button:hover:not(:disabled) {
		background: rgb(255 255 255 / 0.18);
	}

	button:disabled {
		opacity: 0.3;
		cursor: default;
	}
</style>
