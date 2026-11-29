import type { Route } from './+types/llms.txt';
import { siteOrigin } from '@/lib/site-origin.server';
import { lessons } from '@/data/curriculum';
import { tracks } from '@/data/tracks';
export function loader({ request }: Route.LoaderArgs) { const origin = siteOrigin(request); return new Response(`# LLM Fieldwork\n\n> A practical learning path for designing, building, governing, and scaling production LLM systems.\n\n## Lessons\n${lessons.map(l => `- [${l.title}](${origin}/learn/${l.slug}): ${l.introduction}`).join('\n')}\n\n## Suggested tracks\n${tracks.map(t => `- [${t.title}](${origin}/tracks): ${t.description}`).join('\n')}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } }); }
