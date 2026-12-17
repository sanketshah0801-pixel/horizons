import { ArrowUpRight, Clock3 } from 'lucide-react';
import { Link } from 'react-router';
import type { Insight } from '@/data/insights';

export function InsightCard({ insight, featured = false }: { insight: Insight; featured?: boolean }) {
	return (
		<article className={`insight-card${featured ? ' insight-card-featured' : ''}`}>
			<div className={`insight-art insight-art-${insight.slug.split('-')[0]}`} aria-hidden="true">
				<div className="art-grid" />
				<div className="art-orbit art-orbit-one" />
				<div className="art-orbit art-orbit-two" />
				<span className="art-index">LLM / FIELDNOTE&nbsp; — &nbsp;{insight.publishedAt.slice(5, 7)}</span>
				<span className="art-prompt"> {insight.tags[0]} <ArrowUpRight size={16} /></span>
			</div>
			<div className="insight-card-content">
				<div className="insight-card-meta">
					<Link to={`/insights?category=${encodeURIComponent(insight.category)}`}>{insight.category}</Link>
					<span><Clock3 size={13} /> {insight.readTime} min read</span>
				</div>
				<h3><Link to={`/insights/${insight.slug}`}>{insight.title}</Link></h3>
				<p>{insight.description}</p>
				<div className="insight-card-footer">
					<div className="author-avatar" aria-hidden="true">{insight.author.initials}</div>
					<div><strong>{insight.author.name}</strong><span>{insight.author.role}</span></div>
					<Link aria-label={`Read ${insight.title}`} to={`/insights/${insight.slug}`} className="card-arrow"><ArrowUpRight size={17} /></Link>
				</div>
			</div>
		</article>
	);
}
