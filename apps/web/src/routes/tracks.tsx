import type { Route } from './+types/tracks';
import { seo } from '@/lib/seo';
import { coverImage } from '@/data/curriculum';
import { TracksList } from '@/components/tracks/tracks-list';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Suggested tracks — Technology to Outcomes',
		description: 'Six suggested learning tracks covering LLM foundations, AI engineering, enterprise architecture, SDLC modernization, IT operations, and transformation leadership.',
		image: coverImage,
		jsonLd: [
			{ '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Suggested tracks — Technology to Outcomes' },
		],
	});
}

export default function TracksPage() {
	return <main><TracksList /></main>;
}
