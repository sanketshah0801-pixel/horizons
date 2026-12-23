import type { Route } from './+types/insight-article';
import { ArticleView } from '@/components/insights/article-view';
import { getInsight } from '@/data/insights';
import { seo } from '@/lib/seo';
import { siteOrigin } from '@/lib/site-origin.server';

export function loader({ params, request }: Route.LoaderArgs) {
	const insight = getInsight(params.slug);
	if (!insight) throw new Response('Fieldnote not found', { status: 404 });
	return { insight, origin: siteOrigin(request) };
}

export function meta({ matches, location, loaderData }: Route.MetaArgs) {
	const insight = loaderData?.insight;
	if (!insight) return seo({ matches, location }, { title: 'Fieldnote not found — Technology to Outcomes', description: 'The requested fieldnote could not be found.' });

	return seo({ matches, location }, {
		title: `${insight.title} — Technology to Outcomes`,
		description: insight.description,
		type: 'article',
		jsonLd: {
			'@context': 'https://schema.org',
			'@type': 'BlogPosting',
			headline: insight.title,
			description: insight.description,
			datePublished: insight.publishedAt,
			author: { '@type': 'Person', name: insight.author.name, jobTitle: insight.author.role },
			publisher: { '@type': 'Organization', name: 'Technology to Outcomes' },
			mainEntityOfPage: { '@type': 'WebPage', '@id': `${loaderData.origin}${location.pathname}` },
			keywords: insight.tags.join(', '),
		},
	});
}

export default function InsightArticle({ loaderData }: Route.ComponentProps) {
	return <ArticleView insight={loaderData.insight} origin={loaderData.origin} />;
}
