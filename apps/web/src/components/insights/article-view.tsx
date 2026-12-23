import { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Clock3, Copy, ExternalLink } from 'lucide-react';
import { Link } from 'react-router';
import type { Insight } from '@/data/insights';
import { insights } from '@/data/insights';
import { InsightCard } from './insight-card';

function formattedDate(value: string) {
	return new Intl.DateTimeFormat('en', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(`${value}T00:00:00Z`));
}

function CodeBlock({ language, lines }: { language: string; lines: string[] }) {
	const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle');

	async function copyCode() {
		try {
			await navigator.clipboard.writeText(lines.join('\n'));
			setCopyState('copied');
		} catch (error) {
			console.error('Unable to copy the code sample.', error);
			setCopyState('failed');
		}
	}

	return (
		<div className="code-sample">
			<div className="code-sample-head"><span><i /> {language}</span><button type="button" onClick={copyCode}><Copy size={13} /> {copyState === 'copied' ? 'Copied' : copyState === 'failed' ? 'Copy failed' : 'Copy code'}</button></div>
			<pre><code>{lines.map((line, index) => <span className="code-line" key={`${index}-${line}`}><span className="line-number">{String(index + 1).padStart(2, '0')}</span><span>{line.split(/("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\b(?:const|await|if|return|true|false|null|new|throw)\b|\b\d+\b)/g).map((token, tokenIndex) => {
				const tone = /^(const|await|if|return|true|false|null|new|throw)$/.test(token) ? 'token-keyword' : /^\d+$/.test(token) ? 'token-number' : /^["']/.test(token) ? 'token-string' : undefined;
				return tone ? <span className={tone} key={tokenIndex}>{token}</span> : token;
			})}</span></span>)}</code></pre>
			<span className="sr-only" aria-live="polite">{copyState === 'copied' ? 'Code copied to clipboard.' : copyState === 'failed' ? 'Could not copy the code sample.' : ''}</span>
		</div>
	);
}

function ArchitectureDiagram() {
	return (
		<figure className="article-diagram">
			<div className="diagram-label"><span>REFERENCE PATTERN</span><span>01 — GROUNDED GENERATION</span></div>
			<div className="diagram-flow">
				<div><small>REQUEST</small><strong>Identity</strong><span>Tenant + access</span></div><i />
				<div><small>RETRIEVAL</small><strong>Evidence</strong><span>Authorized sources</span></div><i />
				<div className="diagram-model"><small>GENERATION</small><strong>Answer</strong><span>Grounded response</span></div><i />
				<div><small>VALIDATION</small><strong>Outcome</strong><span>Citations + checks</span></div>
			</div>
			<figcaption>Enforce permissions before retrieval; evaluate evidence support after generation.</figcaption>
		</figure>
	);
}

export function ArticleView({ insight, origin }: { insight: Insight; origin: string }) {
	const [shareState, setShareState] = useState<'idle' | 'copied' | 'failed'>('idle');
	const related = insights.filter(item => item.slug !== insight.slug && (item.category === insight.category || item.tags.some(tag => insight.tags.includes(tag)))).slice(0, 2);
	const articleUrl = typeof window === 'undefined' ? `${origin}/insights/${insight.slug}` : window.location.href;

	async function copyLink() {
		try {
			await navigator.clipboard.writeText(articleUrl);
			setShareState('copied');
		} catch (error) {
			console.error('Unable to copy the article link.', error);
			setShareState('failed');
		}
	}

	return (
		<main className="article-page">
			<div className="article-topline"><Link to="/insights"><ArrowLeft size={15} /> All insights</Link><span>FIELDNOTES&nbsp; / &nbsp;{insight.category.toUpperCase()}</span></div>
			<header className="article-header">
				<Link to={`/insights?category=${encodeURIComponent(insight.category)}`} className="article-category">{insight.category}</Link>
				<h1>{insight.title}</h1>
				<p className="article-deck">{insight.description}</p>
				<div className="article-byline">
					<div className="author-avatar">{insight.author.initials}</div>
					<div className="article-author"><strong>{insight.author.name}</strong><span>{insight.author.role}</span></div>
					<span className="byline-separator" />
					<time dateTime={insight.publishedAt}>{formattedDate(insight.publishedAt)}</time>
					<span className="article-read-time"><Clock3 size={14} /> {insight.readTime} min read</span>
				</div>
			</header>
			<div className="article-cover" aria-hidden="true">
				<div className="article-cover-grid" />
				<div className="article-cover-orbit" />
				<div className="article-cover-copy"><span>TECHNOLOGY TO OUTCOMES</span><strong>{insight.category}</strong><small>FIELDNOTE&nbsp; · &nbsp;{insight.publishedAt.slice(0, 4)}</small></div>
			</div>
			<div className="article-layout">
				<aside className="article-sidebar">
					<span className="eyebrow">IN THIS FIELDNOTE</span>
					<nav aria-label="Table of contents">{insight.sections.map((section, index) => <a key={section.id} href={`#${section.id}`}><span>0{index + 1}</span>{section.title}</a>)}</nav>
					<div className="article-share"><span className="eyebrow">PASS IT ON</span><div><a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(articleUrl)}`} target="_blank" rel="noopener noreferrer" aria-label="Share on LinkedIn"><ExternalLink size={15} /></a><a href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(articleUrl)}&text=${encodeURIComponent(insight.title)}`} target="_blank" rel="noopener noreferrer" aria-label="Share on X"><ArrowUpRight size={15} /></a><button type="button" onClick={copyLink} aria-label="Copy article link">{shareState === 'copied' ? <Check size={15} /> : <Copy size={15} />}</button></div><small aria-live="polite">{shareState === 'copied' ? 'Link copied' : shareState === 'failed' ? 'Copy failed' : 'Share this article'}</small></div>
				</aside>
				<article className="article-body">
					<p className="article-opening">{insight.sections[0]?.paragraphs[0]}</p>
					{insight.sections.map((section, index) => (
						<section className="article-section" id={section.id} key={section.id}>
							<h2><span>0{index + 1}</span>{section.title}</h2>
							{(index === 0 ? section.paragraphs.slice(1) : section.paragraphs).map(paragraph => <p key={paragraph}>{paragraph}</p>)}
							{section.code && <CodeBlock language={section.code.language} lines={section.code.lines} />}
							{insight.featured && index === 0 && <ArchitectureDiagram />}
						</section>
					))}
					<div className="article-tags">{insight.tags.map(tag => <Link key={tag} to={`/insights?q=${encodeURIComponent(tag)}`}>{tag}</Link>)}</div>
					<section className="article-sources"><h2>References &amp; further reading</h2><ol>{insight.sources.map((source, index) => <li key={source.url}><span>{String(index + 1).padStart(2, '0')}</span><a href={source.url} target="_blank" rel="noopener noreferrer">{source.label}<ExternalLink size={13} /></a></li>)}</ol></section>
				</article>
			</div>
			{related.length > 0 && <section className="related-insights section-rail"><div className="editorial-section-heading editorial-heading-inline"><div><span className="eyebrow">KEEP EXPLORING</span><h2>Related fieldnotes.</h2></div><Link to="/insights" className="editorial-text-link">Browse all <ArrowRight size={16} /></Link></div><div className="insight-card-grid">{related.map(item => <InsightCard key={item.slug} insight={item} />)}</div></section>}
		</main>
	);
}
