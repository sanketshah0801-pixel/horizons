import type { Route } from './+types/contact';
import { seo } from '@/lib/seo';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Contact LLM Pro',
		description: 'Contact LLM Pro about its practical LLM engineering fieldnotes and learning resources.',
	});
}

export default function ContactPage() {
	return (
		<main className="informational-page">
			<div className="eyebrow">CONTACT</div>
			<h1>Get in touch.</h1>
			<p>For questions about LLM Pro and its learning resources, email:</p>
			<p><a href="mailto:support@llmpro.io">support@llmpro.io</a></p>
		</main>
	);
}
