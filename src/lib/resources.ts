export interface Resource {
	slug: string;
	title: string;
	description: string;
	documentId?: string;
	kind: 'document' | 'sheet' | 'gist' | 'link';
	url?: string;
}

export const resources: Resource[] = [
	{
		slug: 'competition-rules',
		title: 'Competition layout & rules',
		description: 'Divisions, project requirements, and the rules for competing.',
		kind: 'document',
		documentId: '1HkY4RQ9myVKMzxXLXmZNlyOQeBv2Hdv6Z-zm5kQLh0s'
	},
	{
		slug: 'schedule',
		title: 'Schedule',
		description: 'The event timeline, from check-in through final presentations.',
		kind: 'sheet',
		documentId: '1CLJWGdmZRMJ7MY-nd8tiesSsKEQkvzTSfbCx0bmqBfg'
	},
	{
		slug: 'sponsor-challenges',
		title: 'Sponsor Challenges',
		description: 'Explore sponsor tracks, participation details, prizes, and challenge resources.',
		kind: 'document',
		documentId: '1V_J_pSmbD5WHc6SAM3azQ9rKvLe5yTW07MOAFDX8aQo'
	},
	{
		slug: 'rubric',
		title: 'Rubric',
		description: 'What judges will consider when evaluating projects.',
		kind: 'document',
		documentId: '1bTTEXkLbvZynqu8xMk_lEIY17HF_QhMkliBjZrT-d5g'
	},
	{
		slug: 'readme-template',
		title: 'README template',
		description: 'A starting point for documenting your project.',
		kind: 'gist',
		url: 'https://gist.github.com/Implycitt/18f73ff71bbd2757dbc3cc005fc5a746'
	},
	{
		slug: 'devpost',
		title: 'Devpost',
		description: 'Explore GeauxHack 2026 on Devpost.',
		kind: 'link',
		url: 'https://geauxhack-2026.devpost.com/'
	},
	{
		slug: 'discord',
		title: 'GeauxHack Discord',
		description: 'Join the community, find teammates, and get event updates.',
		kind: 'link',
		url: 'https://discord.gg/uphmYny9hW'
	}
];
