import { ArrowLeft, ArrowRight, Search, SlidersHorizontal } from 'lucide-react';
import { Form, Link } from 'react-router';
import type { Route } from './+types/insights';
import { InsightCard } from '@/components/insights/insight-card';
import { insightCategories, insights } from '@/data/insights';
import { seo } from '@/lib/seo';

const PAGE_SIZE = 3;

export function loader({ request }: Route.LoaderArgs) {
	const url = new URL(request.url);
	const query = url.searchParams.get('q')?.trim() ?? '';
	const category = url.searchParams.get('category')?.trim() ?? '';
	const requestedPage = Number.parseInt(url.searchParams.get('page') ?? '1', 10);
	const matching = insights.filter(insight => {
		const matchesCategory = !category || insight.category.toLowerCase() === category.toLowerCase();
		const searchable = `${insight.title} ${insight.description} ${insight.category} ${insight.tags.join(' ')}`.toLowerCase();
		return matchesCategory && (!query || searchable.includes(query.toLowerCase()));
	});
	const pageCount = Math.max(1, Math.ceil(matching.length / PAGE_SIZE));
	const page = Number.isFinite(requestedPage) ? Math.min(Math.max(1, requestedPage), pageCount) : 1;

	return {
		query,
		category,
		page,
		pageCount,
		total: matching.length,
		articles: matching.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
	};
}

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'AI engineering insights — Technology to Outcomes',
		description: 'Practical fieldnotes on LLM engineering, retrieval, agents, evaluation, security, and enterprise AI architecture.',
		jsonLd: { '@context': 'https://schema.org', '@type': 'Blog', name: 'Technology to Outcomes', description: 'Practical fieldnotes on production AI systems.' },
	});
}

function pageHref(page: number, query: string, category: string) {
	const params = new URLSearchParams();
	if (query) params.set('q', query);
	if (category) params.set('category', category);
	if (page > 1) params.set('page', String(page));
	const search = params.toString();
	return `/insights${search ? `?${search}` : ''}`;
}

export default function InsightsIndex({ loaderData }: Route.ComponentProps) {
	const { query, category, page, pageCount, total, articles } = loaderData;

	return (
		<main className="insights-index">
			<section className="insights-index-hero">
				<div className="eyebrow"><span className="status-dot" /> THE TECHNOLOGY TO OUTCOMES JOURNAL</div>
				<h1>Ideas for the<br /><span>work after the demo.</span></h1>
				<p>Engineering notes, architecture patterns, and honest lessons from building with language models in the real world.</p>
			</section>
			<section className="insights-browser section-rail">
				<div className="insights-browser-top">
					<div><span className="eyebrow">THE LIBRARY</span><h2>{category || 'All fieldnotes'}</h2></div>
					<span className="results-count">{total} {total === 1 ? 'fieldnote' : 'fieldnotes'}</span>
				</div>
				<Form method="get" action="/insights" className="insights-filters">
					<label className="insights-search"><Search size={16} /><span className="sr-only">Search insights</span><input type="search" name="q" defaultValue={query} placeholder="Search LLMs, RAG, evaluation…" /></label>
					<label className="category-select-label"><SlidersHorizontal size={15} /><span className="sr-only">Filter by topic</span><select name="category" defaultValue={category}><option value="">All topics</option>{insightCategories.map(item => <option key={item} value={item}>{item}</option>)}</select></label>
					<button type="submit" className="filter-submit">Search <ArrowRight size={15} /></button>
					{(query || category) && <Link to="/insights" className="clear-filters">Clear</Link>}
				</Form>
				{articles.length ? <div className="insight-card-grid">{articles.map(insight => <InsightCard key={insight.slug} insight={insight} />)}</div> : <div className="empty-insights"><span className="eyebrow">NOTHING IN THE INDEX — YET</span><h3>No fieldnotes match this search.</h3><p>Try a different phrase or browse all topics.</p><Link to="/insights" className="editorial-text-link">Browse every insight <ArrowRight size={16} /></Link></div>}
				{pageCount > 1 && <nav className="insights-pagination" aria-label="Insight pages"><Link aria-disabled={page <= 1} to={pageHref(Math.max(1, page - 1), query, category)}><ArrowLeft size={15} /> Previous</Link><span>Page <strong>{page}</strong> of {pageCount}</span><Link aria-disabled={page >= pageCount} to={pageHref(Math.min(pageCount, page + 1), query, category)}>Next <ArrowRight size={15} /></Link></nav>}
			</section>
		</main>
	);
}
