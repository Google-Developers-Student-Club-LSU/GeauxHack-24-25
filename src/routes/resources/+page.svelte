<script lang="ts">
	import { resources } from '$lib/resources';
</script>

<svelte:head>
	<title>Resources | GeauxHack '26</title>
	<meta
		name="description"
		content="Competition rules, schedule, judging rubric, and project README template for GeauxHack '26."
	/>
</svelte:head>

<main id="main-content" class="relative min-h-screen overflow-hidden bg-slate text-sand">
	<div class="space-object star-field" aria-hidden="true"></div>
	<section class="section-shell min-h-screen pt-28">
		<div class="shell relative z-10">
			<h1 class="section-title max-w-4xl text-balance">Resources</h1>

			<div class="resource-list mt-14">
				{#each resources as resource (resource.slug)}
					<a
						class="resource-link"
						href={resource.kind === 'link' ? resource.url : `/resources/${resource.slug}`}
						target={resource.kind === 'link' ? '_blank' : undefined}
						rel={resource.kind === 'link' ? 'noreferrer' : undefined}
						aria-label={resource.kind === 'link' ? `Open ${resource.title} website` : undefined}
					>
						<span class="min-w-0 flex-1">
							<strong class="block font-display text-xl font-semibold text-sand sm:text-2xl"
								>{resource.title}</strong
							>
							<span class="mt-2 block max-w-2xl text-sm leading-relaxed text-sand/60"
								>{resource.description}</span
							>
						</span>
						<span class="resource-open" aria-hidden="true">↗</span>
					</a>
				{/each}
			</div>
		</div>
	</section>
</main>

<style>
	.resource-list {
		border-top: 1px solid color-mix(in srgb, var(--color-sand) 18%, transparent);
	}

	.resource-link {
		display: flex;
		align-items: center;
		gap: 1.25rem;
		border-bottom: 1px solid color-mix(in srgb, var(--color-sand) 18%, transparent);
		padding: 1.4rem 0;
		text-decoration: none;
		transition:
			padding 220ms ease,
			background-color 220ms ease;
	}

	.resource-link:hover {
		padding-inline: 0.8rem;
		background: color-mix(in srgb, var(--color-sand) 4%, transparent);
	}

	.resource-open {
		color: var(--color-amber);
		font-size: 1.3rem;
	}

	@media (max-width: 480px) {
		.resource-link {
			gap: 0.85rem;
		}
	}
</style>
