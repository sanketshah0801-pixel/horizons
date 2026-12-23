import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router';

export function About() {
	return (
		<section className="about section-rail" id="about">
			<div className="about-index">06<span>THE INSTRUCTOR</span></div>
			<div className="about-content">
				<div className="eyebrow">WHO BUILT THIS FIELD GUIDE</div>
				<h2>Practitioner-led.<br />Built from shipped systems.</h2>
				<p>
					Technology to Outcomes is written by an engineer who has taken LLM systems from
					prototype to production — through the messy parts: retrieval that misses,
					agents that loop, evaluations that lie, and releases that almost shipped.
					These lessons distill the decisions that actually kept systems standing.
				</p>
				<p>
					The curriculum favors working architectures over hype, measurable gates
					over vibes, and honest tradeoffs over silver bullets. If a pattern here
					hasn&apos;t survived a real incident, it isn&apos;t in the guide.
				</p>
				<Link className="button primary" to="/profile">
					View my profile <ArrowUpRight size={17} />
				</Link>
			</div>
		</section>
	);
}
