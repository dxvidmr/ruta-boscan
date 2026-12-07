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
		intro,
		tone = 'light',
		align = 'left'
	}: {
		steps: T[];
		active?: number;
		graphic: Snippet<[number]>;
		step: Snippet<[T, number]>;
		intro?: Snippet<[() => void, boolean]>;
		tone?: 'light' | 'dark';
		align?: 'left' | 'right' | 'center';
	} = $props();

	let container: HTMLElement;
	let atStart = $state(true);

	function enter() {
		const top = container.getBoundingClientRect().top + window.scrollY;
		window.scrollTo({ top: top + 32, behavior: 'instant' });
		atStart = false;
		const card = container.querySelector<HTMLElement>('[data-step] .card');
		card?.setAttribute('tabindex', '-1');
		card?.focus({ preventScroll: true });
	}

	onMount(() => {
		const updateIntro = () => (atStart = container.getBoundingClientRect().top >= -8);
		if (intro) {
			updateIntro();
			window.addEventListener('scroll', updateIntro, { passive: true });
		}
		const scroller = scrollama()
			.setup({
				step: Array.from(container.querySelectorAll<HTMLElement>('[data-step]')),
				offset: 0.6
			})
			.onStepEnter(({ index }) => (active = index));
		const onResize = () => scroller.resize();
		window.addEventListener('resize', onResize);
		return () => {
			if (intro) window.removeEventListener('scroll', updateIntro);
			window.removeEventListener('resize', onResize);
			scroller.destroy();
		};
	});
</script>

<section
	class="scrolly {tone}"
	class:with-intro={Boolean(intro)}
	class:at-start={intro && atStart}
	bind:this={container}
>
	{#if intro}
		<div class="intro-shell">
			<div class="intro">
				{@render intro(enter, atStart)}
			</div>
		</div>
	{/if}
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

	.with-intro .step:first-child {
		padding-top: 0;
	}

	.intro-shell {
		position: absolute;
		inset: 0 0 auto;
		height: 100svh;
		z-index: 2;
		pointer-events: none;
	}

	.intro {
		position: absolute;
		inset: 0;
		opacity: 0;
		transition: opacity var(--duration-fast) var(--ease-out);
	}

	.at-start .intro {
		pointer-events: auto;
		opacity: 1;
	}

	.at-start .step:first-child .card {
		pointer-events: none;
		opacity: 0;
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

		.with-intro .step:first-child {
			padding-bottom: 13svh;
		}
	}

	@media (max-width: 40rem) {
		.card {
			max-width: none;
			padding: var(--space-s) var(--space-m);
		}
	}
</style>
