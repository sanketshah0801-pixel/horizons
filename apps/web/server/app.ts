/**
 * The Express app React Router runs in, and the realtime server next to it.
 *
 * `server.ts` loads this module through Vite in development and from the
 * server build in production, so everything that should reload with the
 * app's code is imported from here, not from `server.ts`.
 */
import { createRequestHandler } from '@react-router/express';
import express from 'express';
import { createRealtimeServer } from '@/lib/realtime.server';
import { realtime as realtimeDefinition } from '@/realtime/handler.server';
import { registerMcpRoutes } from './mcp';

export const app = express();

app.disable('x-powered-by');
const homepageMarkdown = `# LLM Pro

> Practical fieldnotes and a structured learning path for designing, building, governing, and scaling production LLM systems.

## Explore
- [About LLM Pro](https://llmpro.io/about): What this site covers.
- [Contact](https://llmpro.io/contact): Email support@llmpro.io.
- [Terms of Use](https://llmpro.io/terms): General guidance for using this educational site.
- [Insights](https://llmpro.io/insights): Fieldnotes on production AI systems.
- [Learning path](https://llmpro.io/#curriculum): Structured LLM engineering lessons.
- [Topic tracks](https://llmpro.io/tracks): Browse learning topics.
- [Agent resources](https://llmpro.io/llms.txt): Machine-readable site index.
`;

function acceptsMarkdown(accept: string): boolean {
	return accept.split(',').some(entry => {
		const [mediaType, ...parameters] = entry.trim().split(';');
		if (mediaType.toLowerCase() !== 'text/markdown') {
			return false;
		}

		const quality = parameters.find(parameter => parameter.trim().toLowerCase().startsWith('q='));
		return quality === undefined || Number(quality.trim().slice(2)) > 0;
	});
}

app.get('/', (request, response, next) => {
	response.vary('Accept');

	if (!acceptsMarkdown(request.get('Accept') ?? '')) {
		next();
		return;
	}

	response
		.status(200)
		.type('text/markdown')
		.send(homepageMarkdown);
});
registerMcpRoutes(app);
app.use(
	createRequestHandler({
		build: () => import('virtual:react-router/server-build'),
		mode: process.env.NODE_ENV,
	}),
);

export const realtime = createRealtimeServer({ definition: realtimeDefinition });
