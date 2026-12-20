import { type RouteConfig, index, route } from '@react-router/dev/routes';

export default [
	index('routes/home.tsx'),
	route('about', 'routes/about.tsx'),
	route('contact', 'routes/contact.tsx'),
	route('terms', 'routes/terms.tsx'),
	route('insights', 'routes/insights.tsx'),
	route('insights/:slug', 'routes/insight-article.tsx'),
	route('profile', 'routes/profile.tsx'),
	route('learn/:slug', 'routes/learn.tsx'),
	route('tracks', 'routes/tracks.tsx'),
	route('tracks/:track/:topic', 'routes/topic.tsx'),
	route('llms.txt', 'routes/llms.txt.ts'),
	route('sitemap.xml', 'routes/sitemap.xml.ts'),
	route('robots.txt', 'routes/robots.txt.ts'),
	route('api/health', 'routes/api.health.ts'),
	route('api/*', 'routes/api.$.ts'),
] satisfies RouteConfig;
