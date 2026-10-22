import { error } from '@sveltejs/kit';
import { loadResourceContent } from '$lib/resource-content.server';
import { resources } from '$lib/resources';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ fetch, params }) => {
	const resource = resources.find((item) => item.slug === params.slug);
	if (!resource) error(404, 'Resource not found');

	return { resource, content: await loadResourceContent(resource, fetch) };
};
