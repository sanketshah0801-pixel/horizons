import { ArrowDown, ArrowRight, ArrowUpRight, Braces, Network, ShieldCheck, Sparkles } from 'lucide-react';
import { Link } from 'react-router';
import { insightCategories, insights } from '@/data/insights';
import { InsightCard } from './insight-card';

const featuredInsight = insights.find(insight => insight.featured) ?? insights[0];
const latestInsights = insights.filter(insight => insight !== featuredInsight).slice(0, 3);

export function InsightsHome() {
	return (
		<>
			<section className="editorial-hero">
				<div className="editorial-hero-copy">
					<div className="eyebrow"><span className="status-dot" /> THE FIELD GUIDE TO PRODUCTION AI</div>
					<h1>Build AI that<br /><span>holds up in the real world.</span></h1>
					<p>Clear-eyed engineering for the systems behind the demo. Practical notes on LLMs, agents, and the work of getting AI into production.</p>
					<div className="editorial-hero-actions">
						<Link to="/insights" className="button editorial-primary">Explore the insights <ArrowRight size={17} /></Link>
						<a href="#featured-insight" className="button editorial-secondary">Read the fieldnotes <ArrowDown size={16} /></a>
					</div>
					<div className="editorial-proof"><span><i /> Independent, practical research</span><span>Written for people who ship</span></div>
				</div>
				<div className="hero-architecture" aria-label="Illustration of an AI system architecture">
					<div className="architecture-top"><span><Braces size={15} /> SYSTEM / 01</span><span>IN PRODUCTION <i /></span></div>
					<div className="architecture-flow">
						<div className="architecture-node architecture-input"><span>01</span><strong>Context</strong><small>Engineer &amp; remember</small></div>
						<div className="architecture-link"><i /><i /><i /></div>
						<div className="architecture-node architecture-model"><span>02</span><strong>Model</strong><small>Route &amp; recover</small><Sparkles size={16} /></div>
						<div className="architecture-link"><i /><i /><i /></div>
						<div className="architecture-node architecture-output"><span>03</span><strong>Outcome</strong><small>Measure &amp; learn</small></div>
					</div>
					<div className="architecture-footer"><span><ShieldCheck size={14} /> Guardrails at every boundary</span><span>QUALITY&nbsp; · &nbsp;COST&nbsp; · &nbsp;TRUST</span></div>
					<div className="architecture-glow" />
				</div>
				<a href="#featured-insight" className="hero-scroll" aria-label="Scroll to featured insights"><span /> SCROLL TO EXPLORE</a>
			</section>

			<section className="featured-insight section-rail" id="featured-insight">
				<div className="editorial-section-heading">
					<div><span className="eyebrow">THE BIG IDEA</span><h2>One idea worth<br />your next 9 minutes.</h2></div>
					<p>Grounded advice from the messy middle between a promising prototype and a dependable system.</p>
				</div>
				<InsightCard insight={featuredInsight} featured />
			</section>

			<section className="latest-insights section-rail" id="latest-insights">
				<div className="editorial-section-heading editorial-heading-inline">
					<div><span className="eyebrow">FRESH FROM THE FIELD</span><h2>Read the latest.</h2></div>
					<Link to="/insights" className="editorial-text-link">All insights <ArrowRight size={16} /></Link>
				</div>
				<div className="insight-card-grid">{latestInsights.map(insight => <InsightCard key={insight.slug} insight={insight} />)}</div>
			</section>

			<section className="topic-explorer section-rail" id="topics">
				<div className="topic-intro"><span className="eyebrow">A BETTER WAY IN</span><h2>Follow the<br />question, not the hype.</h2><p>Explore the ideas shaping practical, responsible AI systems.</p></div>
				<div className="topic-list">{insightCategories.map((category, index) => <Link key={category} to={`/insights?category=${encodeURIComponent(category)}`}><span>0{index + 1}</span>{category}<ArrowUpRight size={15} /></Link>)}</div>
			</section>

			<section className="architecture-feature section-rail">
				<div className="architecture-feature-copy">
					<span className="eyebrow">BEYOND THE MODEL</span>
					<h2>Good AI is a<br /><em>systems</em> problem.</h2>
					<p>Architecture decisions have consequences: who can access the evidence, what happens when confidence falls, how you detect drift, and where the cost lands.</p>
					<Link to="/insights?category=Enterprise%20Architecture" className="editorial-text-link">Explore enterprise architecture <ArrowRight size={16} /></Link>
				</div>
				<div className="architecture-blueprint" aria-label="Enterprise AI architecture with data, retrieval, model, and evaluation stages">
					<div className="blueprint-caption"><Network size={15} /> REFERENCE ARCHITECTURE <span>FIG. 01</span></div>
					<div className="blueprint-lanes">
						<div><small>INPUT</small><span>Identity</span><span>Policy</span></div>
						<i />
						<div><small>CONTEXT</small><span>Search</span><span>Sources</span></div>
						<i />
						<div className="blueprint-model"><small>INFERENCE</small><span>Model</span><span>Tools</span></div>
						<i />
						<div><small>CONTROL</small><span>Evaluate</span><span>Observe</span></div>
					</div>
					<div className="blueprint-baseline"><span>AUTHORIZATION</span><span>TRACING</span><span>QUALITY GATES</span><span>HUMAN OVERSIGHT</span></div>
				</div>
			</section>

			<section className="newsletter-cta section-rail">
				<div><span className="eyebrow">A READING LIST FOR THE WORK AHEAD</span><h2>Better questions.<br /><span>Better systems.</span></h2></div>
				<div className="newsletter-copy"><p>Explore practical fieldnotes on building, evaluating, and operating LLM systems. A short, carefully edited read, when there’s something worth saying.</p><Link to="/insights" className="button editorial-primary">Start with the latest insights <ArrowRight size={17} /></Link><span>Independent writing. Practical by design.</span></div>
			</section>
		</>
	);
}
