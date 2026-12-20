import type { Route } from './+types/about';
import { seo } from '@/lib/seo';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'About LLM Pro',
		description: 'Practical fieldnotes and learning resources for people building, evaluating, and operating production LLM systems.',
	});
}

export default function AboutPage() {
	return (
		<main className="informational-page">
			<div className="eyebrow">ABOUT LLM PRO</div>
			<h1>Practical LLM engineering, from prototype to production.</h1>
			<p>
				LLM Pro publishes practical fieldnotes and a structured learning path for
				people designing, building, governing, and scaling production LLM systems.
			</p>
			<p>
				The material focuses on the engineering work behind dependable AI:
				retrieval, evaluation, agent behavior, architecture, and the tradeoffs
				that shape systems beyond the demo.
			</p>
		</main>
	);
}
