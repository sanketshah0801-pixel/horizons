import type { Config } from '@react-router/dev/config';

const isHostingerStatic = process.env.HOSTINGER_STATIC === '1';

export default {
	appDirectory: 'src',
	buildDirectory: isHostingerStatic ? '../../dist/hostinger' : '../../dist/apps/web',
	ssr: !isHostingerStatic,
} satisfies Config;
