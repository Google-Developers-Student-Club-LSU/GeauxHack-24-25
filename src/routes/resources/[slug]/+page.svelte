<script lang="ts">
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
	let embedUrl = $derived.by(() => {
		if (!data.resource.documentId) return '';
		const id = encodeURIComponent(data.resource.documentId);

		if (data.resource.kind === 'sheet') {
			return `https://docs.google.com/spreadsheets/d/${id}/preview`;
		}

		if (data.resource.kind === 'document') {
			return `https://docs.google.com/document/d/${id}/preview`;
		}

		return '';
	});
	let directUrl = $derived(
		data.resource.kind === 'gist'
			? data.resource.url
			: data.resource.kind === 'link'
				? data.resource.url
				: data.resource.documentId && data.resource.kind === 'sheet'
					? `https://docs.google.com/spreadsheets/d/${encodeURIComponent(data.resource.documentId)}/edit`
					: data.resource.documentId
						? `https://docs.google.com/document/d/${encodeURIComponent(data.resource.documentId)}/edit`
						: ''
	);
</script>

<svelte:head>
	<title>{data.resource.title} | GeauxHack '26</title>
	<meta name="description" content={data.resource.description} />
</svelte:head>

<main id="main-content" class="relative min-h-screen bg-slate text-sand">
	<div class="space-object star-field" aria-hidden="true"></div>
	<section class="section-shell min-h-screen pt-24 sm:pt-28">
		<div class="shell relative z-10">
			<a class="inline-link" href="/resources"><span aria-hidden="true">← </span>All resources</a>
			<h1 class="resource-title mt-5 font-display font-bold text-sand">{data.resource.title}</h1>

			{#if data.resource.kind === 'sheet' && data.content?.kind === 'schedule'}
				<a class="resource-direct-link mt-7" href={directUrl} target="_blank" rel="noreferrer">
					Open original resource <span aria-hidden="true">↗</span>
				</a>
				{#if data.content.rows.length}
					<div class="schedule-frame mt-4">
						<div class="schedule-scroll">
							<table class="schedule-table">
								<thead>
									<tr>
										{#each data.content.rows[0].slice(0, 3) as heading, index (index)}
											<th>{heading}</th>
										{/each}
									</tr>
								</thead>
								<tbody>
									{#each data.content.rows.slice(1) as row, rowIndex (rowIndex)}
										<tr
											class:day-heading={/^DAY\s+\d/i.test(row[0] ?? '') && !row[1] && !row[2]}
											class:legend-heading={row[4] === 'Activity Legend'}
										>
											{#each [0, 1, 2] as columnIndex (columnIndex)}
												<td>{row[columnIndex] ?? ''}</td>
											{/each}
										</tr>
									{/each}
								</tbody>
							</table>
						</div>
					</div>
				{:else}
					<p class="document-empty mt-4" role="status">{data.content.error}</p>
				{/if}
			{:else if data.resource.kind === 'document' && embedUrl}
				<a class="resource-direct-link mt-7" href={directUrl} target="_blank" rel="noreferrer">
					Open original resource <span aria-hidden="true">↗</span>
				</a>
				<div class="document-frame mt-4">
					<iframe title={`${data.resource.title} Google Doc`} src={embedUrl} loading="lazy"
					></iframe>
				</div>
			{:else if data.resource.kind === 'gist' && data.content?.kind === 'readme'}
				<a class="resource-direct-link mt-7" href={directUrl} target="_blank" rel="noreferrer">
					Open original resource <span aria-hidden="true">↗</span>
				</a>
				{#if data.content.html}
					<article class="readme-frame mt-4">
						<div class="markdown-body">{@html data.content.html}</div>
					</article>
				{:else}
					<p class="document-empty mt-4" role="status">{data.content.error}</p>
				{/if}
			{:else if data.resource.kind === 'link'}
				<a class="resource-direct-link mt-10" href={directUrl} target="_blank" rel="noreferrer">
					Open Devpost <span aria-hidden="true">↗</span>
				</a>
				<div class="document-empty mt-4">
					<p class="font-display text-xl font-semibold text-sand">GeauxHack on Devpost</p>
					<p class="mt-3 max-w-2xl leading-relaxed text-sand/65">
						Open the official Devpost page to view the event and its project showcase.
					</p>
					<a class="inline-link mt-6 inline-flex" href={directUrl} target="_blank" rel="noreferrer">
						Visit Devpost <span aria-hidden="true">↗</span>
					</a>
				</div>
			{:else}
				<div class="document-empty mt-12" role="status">
					<p class="font-display text-xl font-semibold text-sand">
						This document is not connected yet.
					</p>
					<p class="mt-3 max-w-2xl leading-relaxed text-sand/65">
						Add the Google Doc ID for this resource in <code>src/lib/resources.ts</code>. Set the
						document's sharing access so event visitors can view it; edits to that Doc will appear
						here automatically.
					</p>
				</div>
			{/if}
		</div>
	</section>
</main>

<style>
	.resource-title {
		font-size: clamp(2.2rem, 5.5vw, 4rem);
		line-height: 1.05;
		letter-spacing: -0.055em;
		text-wrap: balance;
	}

	.resource-direct-link {
		display: inline-flex;
		min-height: 2.9rem;
		align-items: center;
		gap: 0.65rem;
		border: 1px solid var(--color-amber);
		background: var(--color-amber);
		padding: 0.7rem 1.1rem;
		color: #14262c;
		font-family: var(--font-mono-retro);
		font-size: 0.72rem;
		font-weight: 700;
		letter-spacing: 0.07em;
		text-decoration: none;
		text-transform: uppercase;
		transition:
			background-color 180ms ease,
			color 180ms ease,
			transform 180ms ease;
	}

	.resource-direct-link:hover {
		transform: translateY(-2px);
		background: var(--color-sand);
		color: #14262c;
	}

	.resource-direct-link:focus-visible {
		outline: 2px solid var(--color-sand);
		outline-offset: 3px;
	}

	.document-frame {
		height: min(78vh, 58rem);
		min-height: 34rem;
		width: 100%;
		border: 1px solid color-mix(in srgb, var(--color-sand) 25%, transparent);
		background: #fff;
	}

	.document-frame iframe {
		display: block;
		height: 100%;
		width: 100%;
		border: 0;
		background: #fff;
	}

	.schedule-frame {
		width: 100%;
		overflow: hidden;
		border: 1px solid color-mix(in srgb, var(--color-sand) 25%, transparent);
		background: #fff;
	}

	.schedule-scroll {
		width: 100%;
		overflow-x: auto;
	}

	.schedule-table {
		width: 100%;
		table-layout: fixed;
		border-collapse: collapse;
		table-layout: fixed;
		color: #17212a;
		font-family: Arial, Helvetica, sans-serif;
		font-size: clamp(0.58rem, 1.05vw, 0.82rem);
		line-height: 1.25;
	}

	.schedule-table th:nth-child(1),
	.schedule-table td:nth-child(1) {
		width: 24%;
	}

	.schedule-table th:nth-child(2),
	.schedule-table td:nth-child(2) {
		width: 52%;
	}

	.schedule-table th:nth-child(3),
	.schedule-table td:nth-child(3) {
		width: 24%;
	}

	.schedule-table th:nth-child(1),
	.schedule-table td:nth-child(1) {
		width: 24%;
	}

	.schedule-table th:nth-child(2),
	.schedule-table td:nth-child(2) {
		width: 52%;
	}

	.schedule-table th:nth-child(3),
	.schedule-table td:nth-child(3) {
		width: 24%;
	}

	.schedule-table th,
	.schedule-table td {
		border: 1px solid #b8bec4;
		padding: 0.3rem 0.45rem;
		text-align: left;
		vertical-align: top;
	}

	.schedule-table th {
		background: #e9edf1;
		font-weight: 700;
	}

	.schedule-table tbody tr:nth-child(even) {
		background: #f5f7f9;
	}

	.schedule-table .day-heading td {
		background: #192027;
		color: #fff;
		font-weight: 700;
		text-align: center;
	}

	.schedule-table .legend-heading td {
		background: #192027;
		color: #fff;
		font-weight: 700;
	}

	.readme-frame {
		--readme-bg: #1d323a;
		--readme-code-bg: #172a31;
		--readme-border: #49616a;
		--readme-text: #f0ead8;
		--readme-muted: #c5c8bd;
		--readme-link: #f0b45d;
		width: 100%;
		border: 1px solid var(--readme-border);
		background: var(--readme-bg);
		padding: clamp(1rem, 3vw, 2.25rem);
		color: var(--readme-text);
	}

	.markdown-body {
		max-width: 68rem;
		margin-inline: auto;
		font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
		font-size: 0.94rem;
		line-height: 1.65;
		color: var(--readme-text);
		overflow-wrap: anywhere;
	}

	.markdown-body :global(h1),
	.markdown-body :global(h2),
	.markdown-body :global(h3),
	.markdown-body :global(h4),
	.markdown-body :global(h5),
	.markdown-body :global(h6) {
		margin: 1.35rem 0 0.65rem;
		border-bottom: 1px solid var(--readme-border);
		padding-bottom: 0.35rem;
		color: var(--readme-text);
		font-weight: 650;
		line-height: 1.25;
		text-wrap: balance;
	}

	.markdown-body :global(h1) {
		margin-top: 0;
		font-size: clamp(1.5rem, 2.5vw, 2rem);
		text-align: center;
	}

	.markdown-body :global(h2) {
		font-size: 1.35rem;
	}

	.markdown-body :global(h3) {
		font-size: 1.12rem;
	}

	.markdown-body :global(h4),
	.markdown-body :global(h5),
	.markdown-body :global(h6) {
		font-size: 1rem;
	}

	.markdown-body :global(p) {
		margin: 0.65rem 0 1rem;
	}

	.markdown-body :global(a) {
		color: var(--readme-link);
		text-decoration: underline;
		text-decoration-color: color-mix(in srgb, var(--readme-link) 55%, transparent);
		text-underline-offset: 0.18em;
	}

	.markdown-body :global(a:hover) {
		color: #ffd18d;
		text-decoration-color: currentColor;
	}

	.markdown-body :global(img) {
		height: auto;
		max-width: 100%;
		vertical-align: middle;
	}

	.markdown-body :global(pre) {
		max-width: 100%;
		overflow-x: auto;
		border: 1px solid var(--readme-border);
		border-radius: 4px;
		background: var(--readme-code-bg);
		padding: 0.85rem 1rem;
		color: var(--readme-text);
		font-size: 0.82rem;
		line-height: 1.55;
	}

	.markdown-body :global(code) {
		border-radius: 3px;
		background: color-mix(in srgb, var(--readme-code-bg) 82%, white 18%);
		padding: 0.12rem 0.3rem;
		color: #f4c77f;
		font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
		font-size: 0.86em;
	}

	.markdown-body :global(pre code) {
		background: transparent;
		padding: 0;
		color: inherit;
		font-size: inherit;
	}

	.markdown-body :global(blockquote) {
		margin: 1rem 0;
		border-left: 3px solid var(--color-amber);
		padding: 0.1rem 0 0.1rem 1rem;
		color: var(--readme-muted);
	}

	.markdown-body :global(ul),
	.markdown-body :global(ol) {
		padding-left: 1.6rem;
	}

	.markdown-body :global(li + li) {
		margin-top: 0.25rem;
	}

	.markdown-body :global(hr) {
		border: 0;
		border-top: 1px solid var(--readme-border);
		margin: 1.5rem 0;
	}

	.markdown-body :global(table) {
		display: block;
		max-width: 100%;
		overflow-x: auto;
		border-collapse: collapse;
		color: var(--readme-text);
	}

	.markdown-body :global(th),
	.markdown-body :global(td) {
		border: 1px solid var(--readme-border);
		padding: 0.5rem 0.7rem;
		text-align: left;
	}

	.markdown-body :global(th) {
		background: var(--readme-code-bg);
		font-weight: 650;
	}

	.document-empty {
		border-left: 3px solid var(--color-amber);
		background: color-mix(in srgb, var(--color-sand) 5%, transparent);
		padding: 1.5rem;
	}

	code {
		color: var(--color-amber);
		font-family: var(--font-mono-retro);
		font-size: 0.85em;
	}

	@media (max-width: 640px) {
		.document-frame {
			height: 72vh;
			min-height: 30rem;
		}

		.schedule-table {
			font-size: 0.62rem;
		}

		.schedule-table th,
		.schedule-table td {
			padding: 0.25rem 0.2rem;
			overflow-wrap: anywhere;
		}

		.readme-frame {
			padding: 1rem;
		}

		.markdown-body {
			font-size: 0.9rem;
		}

		.markdown-body :global(h1) {
			font-size: 1.5rem;
		}
	}
</style>
