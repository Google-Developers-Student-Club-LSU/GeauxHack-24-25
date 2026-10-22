<script lang="ts">
	let mobileOpen = $state(false);

	const links = [
		{ label: 'About', href: '#about' },
		{ label: 'Prizes', href: '#prizes' },
		{ label: 'Judges', href: '#judges' },
		{ label: 'Partners', href: '#partners' },
		{ label: 'Location', href: '#location' },
		{ label: 'FAQ', href: '#faq' }
	];
</script>

<a class="skip-link" href="#main-content">Skip to main content</a>

<header class="fixed inset-x-0 top-0 z-50 border-b border-sand/10 bg-slate/70 backdrop-blur-md">
	<div class="shell flex items-center justify-between py-4">
		<a
			href="/#home"
			onclick={() => (mobileOpen = false)}
			class="font-display text-lg font-bold tracking-wide text-amber"
		>
			GeauxHack '26
		</a>

		<nav class="hidden items-center gap-6 lg:flex lg:gap-9">
			{#each links as link (link.href)}
				<a
					href={link.href.startsWith('#') ? `/${link.href}` : link.href}
					onclick={() => (mobileOpen = false)}
					class="nav-link font-mono-retro text-xs tracking-[0.2em] text-sand/80 uppercase transition hover:text-amber"
				>
					{link.label}
				</a>
			{/each}
		</nav>

		<a
			class="resources-cta hidden lg:inline-flex"
			href="/resources"
			onclick={() => (mobileOpen = false)}
		>
			Resources <span aria-hidden="true">↗</span>
		</a>

		<div class="flex items-center gap-4">
			<button
				type="button"
				disabled
				aria-label="Applications are closed"
				class="hidden cursor-not-allowed rounded-full bg-sand/15 px-5 py-2 font-display text-sm font-semibold text-sand/50 sm:inline-block"
			>
				Applications closed
			</button>

			<button
				type="button"
				onclick={() => (mobileOpen = !mobileOpen)}
				class="flex h-11 w-11 flex-col items-center justify-center gap-1.5 lg:hidden"
				aria-label="Toggle menu"
				aria-expanded={mobileOpen}
			>
				<span
					class="h-0.5 w-6 rounded-full bg-sand transition-transform"
					class:rotate-45={mobileOpen}
					class:translate-y-2={mobileOpen}
				></span>
				<span class="h-0.5 w-6 rounded-full bg-sand transition-opacity" class:opacity-0={mobileOpen}
				></span>
				<span
					class="h-0.5 w-6 rounded-full bg-sand transition-transform"
					class:-rotate-45={mobileOpen}
					class:-translate-y-2={mobileOpen}
				></span>
			</button>
		</div>
	</div>

	{#if mobileOpen}
		<nav class="shell flex flex-col gap-1 border-t border-sand/10 bg-slate/95 py-4 lg:hidden">
			{#each links as link (link.href)}
				<a
					href={link.href.startsWith('#') ? `/${link.href}` : link.href}
					onclick={() => (mobileOpen = false)}
					class="rounded-md px-3 py-3 font-mono-retro text-xs tracking-[0.2em] text-sand/90 uppercase transition hover:bg-sand/10 hover:text-amber"
				>
					{link.label}
				</a>
			{/each}
			<div class="mobile-resource-entry">
				<a
					class="resources-cta mobile-resources-cta"
					href="/resources"
					onclick={() => (mobileOpen = false)}
				>
					Resources <span aria-hidden="true">↗</span>
				</a>
			</div>
			<button
				type="button"
				disabled
				class="mt-2 cursor-not-allowed rounded-full bg-sand/15 px-5 py-3 text-center font-display text-sm font-semibold text-sand/50"
			>
				Applications closed
			</button>
		</nav>
	{/if}
</header>

<style>
	.resources-cta {
		align-items: center;
		justify-content: center;
		gap: 0.45rem;
		border: 1px solid var(--color-amber);
		border-radius: 999px;
		background: var(--color-amber);
		padding: 0.62rem 0.95rem;
		color: #14262c;
		font-family: var(--font-mono-retro);
		font-size: 0.68rem;
		font-weight: 700;
		letter-spacing: 0.1em;
		text-decoration: none;
		text-transform: uppercase;
		box-shadow:
			0 0 0.65rem color-mix(in srgb, var(--color-amber) 42%, transparent),
			0 0 1.3rem color-mix(in srgb, var(--color-amber) 20%, transparent);
		transition:
			background-color 180ms ease,
			box-shadow 180ms ease,
			transform 180ms ease;
	}

	.resources-cta:hover {
		transform: translateY(-1px);
		background: var(--color-sand);
		box-shadow:
			0 0 0.8rem color-mix(in srgb, var(--color-amber) 55%, transparent),
			0 0 1.6rem color-mix(in srgb, var(--color-amber) 30%, transparent);
	}

	.resources-cta:focus-visible {
		outline: 2px solid var(--color-sand);
		outline-offset: 3px;
	}

	.mobile-resource-entry {
		margin-top: 0.5rem;
		border-top: 1px solid color-mix(in srgb, var(--color-amber) 35%, transparent);
		padding-top: 0.75rem;
	}

	.mobile-resources-cta {
		width: 100%;
		min-height: 3rem;
	}
</style>
