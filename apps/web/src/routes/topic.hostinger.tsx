import type { Route } from './+types/topic';
import { seo } from '@/lib/seo';
import { coverImage } from '@/data/curriculum';
import { tracks } from '@/data/tracks';
import { TopicPage } from '@/components/tracks/topic-page';

export function clientLoader({ params }: Route.ClientLoaderArgs) {
	const track = tracks.find(item => item.slug === params.track);
	if (!track) throw new Response('Track not found', { status: 404 });
	const topic = track.topics.find(item => item.slug === params.topic);
	if (!topic) throw new Response('Topic not found', { status: 404 });
	return { track, topic };
}

export function meta({ matches, location, loaderData }: Route.MetaArgs) {
	if (!loaderData) {
		return seo({ matches, location }, {
			title: 'Topic not found — LLM Fieldwork',
			description: 'This topic is not available. Explore the suggested tracks to continue learning.',
			noindex: true,
		});
	}

	const { track, topic } = loaderData;

	return seo({ matches, location }, {
		title: `${topic.title} — ${track.title}`,
		description: `${topic.title}, part of the ${track.title} track on LLM Fieldwork. A practical learning path for production-ready LLM systems.`,
		image: coverImage,
		type: 'article',
	});
}

export default function TopicRoute({ loaderData }: Route.ComponentProps) {
	return <TopicPage track={loaderData.track} topic={loaderData.topic} />;
}
