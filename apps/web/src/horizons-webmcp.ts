import { searchInsights } from '@/data/insights';

type SearchInput = { query: string };

type ModelContext = {
	registerTool: (tool: {
		name: string;
		description: string;
		inputSchema: {
			type: 'object';
			properties: { query: { type: 'string'; description: string; minLength?: number; maxLength?: number } };
			required: ['query'];
		};
		execute: (input: SearchInput) => Promise<{ query: string; results: Array<{ title: string; description: string; category: string; url: string }> }>;
	}) => void;
};

type NavigatorWithModelContext = Navigator & { modelContext?: ModelContext };

export function registerWebMcpTools(): void {
	const modelContext = (navigator as NavigatorWithModelContext).modelContext;
	if (!modelContext || typeof modelContext.registerTool !== 'function') {
		return;
	}

	modelContext.registerTool({
		name: 'search_insights',
		description: 'Search published LLM Pro insights by topic, title, category, or tags.',
		inputSchema: {
			type: 'object',
			properties: {
				query: { type: 'string', minLength: 1, maxLength: 120, description: 'A topic or phrase to search for.' },
			},
			required: ['query'],
		},
		execute: async ({ query }) => {
			const normalizedQuery = query.trim();
			if (!normalizedQuery || normalizedQuery.length > 120) {
				throw new TypeError('A non-empty search query is required.');
			}

			const results = searchInsights(normalizedQuery).slice(0, 5).map(insight => ({
				title: insight.title,
				description: insight.description,
				category: insight.category,
				url: `https://llmpro.io/insights/${insight.slug}`,
			}));

			return { query: normalizedQuery, results };
		},
	});
}
