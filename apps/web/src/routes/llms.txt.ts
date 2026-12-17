import type { Route } from './+types/llms.txt';
import { siteOrigin } from '@/lib/site-origin.server';
import { lessons } from '@/data/curriculum';
import { tracks } from '@/data/tracks';
import { insights } from '@/data/insights';

export function loader({ request }: Route.LoaderArgs) {
	const origin = siteOrigin(request);
	const content = `# LLM / Fieldwork

> Practical fieldnotes and a structured learning path for designing, building, governing, and scaling production LLM systems.

## Insights
${insights.map(insight => `- [${insight.title}](${origin}/insights/${insight.slug}): ${insight.description}`).join('\n')}

## Lessons
${lessons.map(lesson => `- [${lesson.title}](${origin}/learn/${lesson.slug}): ${lesson.introduction}`).join('\n')}

## Suggested tracks
${tracks.map(track => `- [${track.title}](${origin}/tracks): ${track.description}`).join('\n')}
`;

	return new Response(content, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
