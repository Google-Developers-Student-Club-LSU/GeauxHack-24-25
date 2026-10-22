import type { Resource } from './resources';

const scheduleCsvUrl = (id: string) =>
	`https://docs.google.com/spreadsheets/d/${encodeURIComponent(id)}/export?format=csv`;
const csvGistApiUrl = (gistUrl: string) => {
	const match = gistUrl.match(/^https:\/\/gist\.github\.com\/([^/]+)\/([a-f0-9]+)\/?$/i);
	return match ? `https://api.github.com/gists/${match[2]}` : '';
};

function parseCsvRow(row: string): string[] {
	const cells: string[] = [];
	let cell = '';
	let quoted = false;

	for (let index = 0; index < row.length; index += 1) {
		const char = row[index];

		if (char === '"') {
			if (quoted && row[index + 1] === '"') {
				cell += '"';
				index += 1;
			} else {
				quoted = !quoted;
			}
		} else if (char === ',' && !quoted) {
			cells.push(cell.trim());
			cell = '';
		} else {
			cell += char;
		}
	}

	cells.push(cell.trim());
	return cells;
}

export async function loadSchedule(documentId: string, fetcher: typeof fetch = fetch) {
	try {
		const response = await fetcher(scheduleCsvUrl(documentId), {
			headers: { Accept: 'text/csv' }
		});
		if (!response.ok) return { rows: [], error: 'Schedule is temporarily unavailable.' };

		const csv = await response.text();
		const sourceRows = csv
			.replace(/^\uFEFF/, '')
			.split(/\r?\n/)
			.filter((row) => row.trim())
			.map(parseCsvRow)
			.filter((row) => row.some(Boolean));
		const rows = sourceRows.map((row) => row.slice(0, 3));
		const legendIndex = sourceRows.findIndex((row) => row[4] === 'Activity Legend');
		if (legendIndex >= 0) rows[legendIndex] = ['DAY 2 - SATURDAY', '', ''];

		if (rows.length < 2) return { rows: [], error: 'Schedule is temporarily unavailable.' };
		return { rows, error: '' };
	} catch {
		return { rows: [], error: 'Schedule is temporarily unavailable.' };
	}
}

async function renderGithubMarkdown(markdown: string, fetcher: typeof fetch) {
	try {
		const response = await fetcher('https://api.github.com/markdown', {
			method: 'POST',
			headers: {
				Accept: 'text/html',
				'Content-Type': 'application/json',
				'X-GitHub-Api-Version': '2026-03-10'
			},
			body: JSON.stringify({ text: markdown, mode: 'gfm' })
		});
		if (!response.ok) return '';
		return await response.text();
	} catch {
		return '';
	}
}

export async function loadReadme(gistUrl: string, fetcher: typeof fetch = fetch) {
	const apiUrl = csvGistApiUrl(gistUrl);
	if (!apiUrl)
		return { markdown: '', html: '', error: 'README template is temporarily unavailable.' };

	try {
		const response = await fetcher(apiUrl, {
			headers: {
				Accept: 'application/vnd.github+json',
				'X-GitHub-Api-Version': '2022-11-28'
			}
		});
		if (!response.ok)
			return { markdown: '', html: '', error: 'README template is temporarily unavailable.' };

		const gist = (await response.json()) as {
			files?: Record<
				string,
				{ filename?: string; type?: string; content?: string; truncated?: boolean }
			>;
		};
		const file = Object.values(gist.files ?? {}).find(
			(item) => item.filename?.toLowerCase() === 'template.md' && item.type === 'text/markdown'
		);
		if (!file?.content || file.truncated) {
			return { markdown: '', error: 'README template is temporarily unavailable.' };
		}

		const html = await renderGithubMarkdown(file.content, fetcher);
		if (!html)
			return { markdown: '', html: '', error: 'README template is temporarily unavailable.' };
		return { markdown: file.content, html, error: '' };
	} catch {
		return { markdown: '', html: '', error: 'README template is temporarily unavailable.' };
	}
}

export async function loadResourceContent(resource: Resource, fetcher: typeof fetch = fetch) {
	if (resource.kind === 'sheet' && resource.documentId) {
		return { kind: 'schedule' as const, ...(await loadSchedule(resource.documentId, fetcher)) };
	}
	if (resource.kind === 'gist' && resource.url) {
		return { kind: 'readme' as const, ...(await loadReadme(resource.url, fetcher)) };
	}
	return null;
}
