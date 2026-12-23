import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import type { Express, Request, Response } from 'express';
import express from 'express';
import { z } from 'zod';
import { searchInsights } from '@/data/insights';

const mcpServerCard = {
	$schema: 'https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json',
	name: 'io.llmpro/insights',
	title: 'LLM Pro Insights',
	description: 'Read-only search of published LLM Pro insights and fieldnotes.',
	version: '1.0.0',
	websiteUrl: 'https://llmpro.io',
	remotes: [
		{
			type: 'streamable-http',
			url: 'https://llmpro.io/mcp',
			supportedProtocolVersions: ['2025-11-25'],
		},
	],
	endpoint: 'https://llmpro.io/mcp',
	capabilities: {
		tools: ['search_insights'],
	},
};

function createMcpServer(): McpServer {
	const server = new McpServer({
		name: 'llmpro-insights',
		version: '1.0.0',
	});

	server.registerTool(
		'search_insights',
		{
			description: 'Search published LLM Pro insights by topic, title, category, or tags.',
			inputSchema: {
				query: z.string().trim().min(1).max(120).describe('A topic or phrase to search for.'),
			},
			annotations: {
				readOnlyHint: true,
				openWorldHint: false,
			},
		},
		async ({ query }) => {
			const matches = searchInsights(query).slice(0, 5).map(insight => ({
				title: insight.title,
				description: insight.description,
				category: insight.category,
				url: `https://llmpro.io/insights/${insight.slug}`,
			}));

			return {
				content: [{ type: 'text', text: JSON.stringify({ query, results: matches }) }],
			};
		},
	);

	return server;
}

async function handleMcpRequest(request: Request, response: Response, next: (error?: unknown) => void): Promise<void> {
	const server = createMcpServer();
	const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined });

	response.once('close', () => {
		void Promise.all([transport.close(), server.close()]).catch(error => {
			console.error('Failed to close MCP request resources:', error);
		});
	});

	try {
		await server.connect(transport);
		await transport.handleRequest(request, response, request.body);
	} catch (error) {
		next(error);
	}
}

export function registerMcpRoutes(app: Express): void {
	const sendServerCard = (_request: Request, response: Response) => {
		response
			.set('Cache-Control', 'public, max-age=3600')
			.type('application/json')
			.status(200)
			.send(mcpServerCard);
	};

	app.get('/.well-known/mcp/server-card.json', sendServerCard);
	app.get('/.well-known/mcp.json', sendServerCard);
	app.all('/mcp', express.json({ limit: '32kb' }), handleMcpRequest);
}
