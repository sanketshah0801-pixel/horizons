import type { Route } from './+types/learn';
import { seo } from '@/lib/seo';
import { lessons, coverImage } from '@/data/curriculum';
import { LessonReader } from '@/components/learn/lesson-reader';

export function clientLoader({ params }: Route.ClientLoaderArgs) {
	const lesson = lessons.find(item => item.slug === params.slug);
	if (!lesson) throw new Response('Lesson not found', { status: 404 });
	return { lesson };
}

export function meta({ matches, location, loaderData }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: loaderData ? `${loaderData.lesson.title} — LLM Fieldwork` : 'Lesson not found — LLM Fieldwork',
		description: loaderData?.lesson.introduction ?? 'This lesson is not available. Explore the LLM Fieldwork curriculum to continue learning.',
		image: coverImage,
		type: 'article',
		jsonLd: loaderData ? {
			'@context': 'https://schema.org',
			'@type': 'LearningResource',
			name: loaderData.lesson.title,
			description: loaderData.lesson.introduction,
			learningResourceType: 'Lesson',
			isAccessibleForFree: true,
		} : undefined,
	});
}

export default function LearnPage({ loaderData }: Route.ComponentProps) {
	return <LessonReader key={loaderData.lesson.slug} lesson={loaderData.lesson} />;
}
