import { Link } from 'react-router';
import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react';
import type { Track, Topic } from '@/data/tracks';

export function TopicPage({ track, topic }: { track: Track; topic: Topic }) {
	const topicIndex = track.topics.findIndex(t => t.slug === topic.slug);
	const nextTopic = track.topics[topicIndex + 1];

	return (
		<main className="lesson-layout">
			<aside className="lesson-sidebar">
				<Link to="/#tracks" className="back-link">
					<ArrowLeft size={16} /> All tracks
				</Link>
				<div className="eyebrow">{track.number} / {track.title.toUpperCase()}</div>
				<div className="sidebar-group">
					<h2>{track.title}</h2>
					{track.topics.map(t => (
						<Link
							aria-current={t.slug === topic.slug ? 'page' : undefined}
							key={t.slug}
							to={`/tracks/${track.slug}/${t.slug}`}
						>
							<BookOpen size={14} />
							{t.title}
						</Link>
					))}
				</div>
			</aside>
			<article className="lesson-article">
				<div className="eyebrow">{track.number} / {track.title.toUpperCase()}</div>
				<h1>{topic.title}</h1>
				<p className="lesson-intro">
					This topic is part of the <strong>{track.title}</strong> track. The full
					lesson is being prepared — in the meantime, explore the related core
					curriculum or the other topics in this track.
				</p>
				<section className="reading-section">
					<h2><span>01</span>Coming soon</h2>
					<p>
						We are developing a focused, practical lesson for <em>{topic.title}</em>.
						It will cover the essential concepts, a worked example, and a short
						exercise you can apply in your own work.
					</p>
				</section>
				<section className="exercise">
					<div className="eyebrow">WHILE YOU WAIT</div>
					<h2>Build your foundation first</h2>
					<p>
						The core curriculum walks through the design, build, govern, and scale
						disciplines that every track here builds on.
					</p>
					<p className="exercise-note">No submission required — work at your own pace.</p>
				</section>
				<div className="lesson-next">
					<span>TOPIC {topicIndex + 1} OF {track.topics.length}</span>
					{nextTopic ? (
						<Link className="button primary" to={`/tracks/${track.slug}/${nextTopic.slug}`}>
							Next: {nextTopic.title}<ArrowRight size={17} />
						</Link>
					) : (
						<Link className="button primary" to="/#tracks">
							Return to all tracks <ArrowRight size={17} />
						</Link>
					)}
				</div>
			</article>
		</main>
	);
}
