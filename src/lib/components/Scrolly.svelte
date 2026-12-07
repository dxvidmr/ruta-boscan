<!--
	Escena de scrollytelling: un fondo fijo (graphic) y pasos de texto que se desplazan
	por encima. `active` indica el paso visible; el fondo reacciona a él.
-->
<script lang="ts" generics="T">
	import { onMount, type Snippet } from 'svelte';
	import scrollama from 'scrollama';

	let {
		steps,
		active = $bindable(0),
		graphic,
		step,
		tone = 'light',
		align = 'left'
	}: {
		steps: T[];
		active?: number;
		graphic: Snippet<[number]>;
		step: Snippet<[T, number]>;
		tone?: 'light' | 'dark';
		align?: 'left' | 'right' | 'center';
	} = $props();

	let container: HTMLElement;

	onMount(() => {
		const scroller = scrollama()
			.setup({
				step: Array.from(container.querySelectorAll<HTMLElement>('[data-step]')),
				offset: 0.6
			})
			.onStepEnter(({ index }) => (active = index));
		const onResize = () => scroller.resize();
		window.addEventListener('resize', onResize);
		return () => {
			window.removeEventListener('resize', onResize);
			scroller.destroy();
		};
	});
</script>

<section class="scrolly {tone}" bind:this={container}>
	<div class="graphic">
		{@render graphic(active)}
	</div>
	<div class="steps {align}">
		{#each steps as s, i (i)}
			<div class="step" data-step class:is-active={i === active}>
				<div class="card">
					{@render step(s, i)}
				</div>
			</div>
		{/each}
	</div>
</section>

<style>
	.scrolly {
		position: relative;
	}

	.dark {
		background: var(--night);
		color: var(--night-ink);
	}

	.graphic {
		position: sticky;
		top: 0;
		height: 100svh;
		overflow: hidden;
	}

	.steps {
		position: relative;
		z-index: 1;
		margin-top: -100svh;
		padding-inline: var(--gutter);
		padding-bottom: 40svh;
		pointer-events: none;
	}

	.step {
		min-height: 95svh;
		display: flex;
		align-items: center;
	}

	.step:first-child {
		padding-top: 20svh;
	}

	.right .step {
		justify-content: flex-end;
	}

	.center .step {
		justify-content: center;
	}

	.card {
		pointer-events: auto;
		max-width: 27rem;
		padding: var(--space-m) var(--space-l);
		background: color-mix(in oklab, var(--paper) 92%, transparent);
		backdrop-filter: blur(6px);
		box-shadow: 0 1.5rem 3rem -1.5rem rgb(0 0 0 / 0.35);
		opacity: 0.35;
		transition: opacity var(--duration) var(--ease-out);
	}

	.dark .card {
		background: color-mix(in oklab, var(--night) 82%, transparent);
	}

	.is-active .card {
		opacity: 1;
	}

	/* Pantallas estrechas: la tarjeta ocupa la parte baja y deja libre el tercio
	   superior, donde FocusImage coloca el detalle del que habla. */
	@media (max-width: 50rem) {
		.step,
		.right .step,
		.center .step {
			justify-content: center;
			align-items: flex-end;
		}

		.card {
			max-width: 32rem;
		}
	}

	@media (max-width: 40rem) {
		.card {
			max-width: none;
			padding: var(--space-s) var(--space-m);
		}
	}
</style>
