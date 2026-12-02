import { type RouteConfig, index, route } from '@react-router/dev/routes';

const isHostingerStatic = process.env.HOSTINGER_STATIC === '1';

export default [
	index('routes/home.tsx'),
	route('profile', 'routes/profile.tsx'),
	route(
		'learn/:slug',
		isHostingerStatic ? 'routes/learn.hostinger.tsx' : 'routes/learn.tsx',
	),
	route('tracks', 'routes/tracks.tsx'),
	route(
		'tracks/:track/:topic',
		isHostingerStatic ? 'routes/topic.hostinger.tsx' : 'routes/topic.tsx',
	),
	...(!isHostingerStatic
		? [
			route('llms.txt', 'routes/llms.txt.ts'),
			route('sitemap.xml', 'routes/sitemap.xml.ts'),
			route('robots.txt', 'routes/robots.txt.ts'),
		]
		: []),
	...(!isHostingerStatic
		? [
			route('api/health', 'routes/api.health.ts'),
			route('api/*', 'routes/api.$.ts'),
		]
		: []),
] satisfies RouteConfig;
