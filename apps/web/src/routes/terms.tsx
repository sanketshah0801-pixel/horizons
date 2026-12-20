import type { Route } from './+types/terms';
import { seo } from '@/lib/seo';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Terms of Use — LLM Pro',
		description: 'General site-use guidance for LLM Pro educational content.',
	});
}

export default function TermsPage() {
	return (
		<main className="informational-page">
			<div className="eyebrow">TERMS OF USE</div>
			<h1>Using this site.</h1>
			<p>
				LLM Pro provides educational fieldnotes and learning resources about
				large language model engineering. Use the material for general
				information, and assess it against your own technical and operational
				context before relying on it.
			</p>
			<p>
				Content may change as tools and practices evolve. This page is general
				site-use guidance, not legal advice, and is not tailored to a particular
				jurisdiction.
			</p>
			<h2>Questions</h2>
			<p>For questions about the site, contact <a href="mailto:support@llmpro.io">support@llmpro.io</a>.</p>
		</main>
	);
}
