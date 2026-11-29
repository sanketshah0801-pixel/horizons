import { Link } from 'react-router';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { tracks } from '@/data/tracks';

export function TracksList() {
	return (
		<section className="tracks section-rail" id="tracks">
			<div className="section-top">
				<div>
					<div className="eyebrow">SUGGESTED TRACKS</div>
					<h2>Six tracks for the<br />work ahead.</h2>
				</div>
				<p>
					A broader map of topics beyond the core curriculum.<br />
					Each topic opens its own page — follow the thread that matters to you.
				</p>
			</div>
			<div className="track-list">
				{tracks.map(track => (
					<article className="track" key={track.slug}>
						<div className="track-head">
							<span className="track-number">{track.number}</span>
							<div>
								<h3>{track.title}</h3>
								<p className="track-subtitle">{track.subtitle}</p>
							</div>
						</div>
						<p className="track-description">{track.description}</p>
						<ul className="topic-list">
							{track.topics.map(topic => (
								<li key={topic.slug}>
									<Link to={`/tracks/${track.slug}/${topic.slug}`}>
										<span>{topic.title}</span>
										<ArrowRight size={15} />
									</Link>
								</li>
							))}
						</ul>
						<div className="module-meta">{track.topics.length} TOPICS</div>
					</article>
				))}
			</div>
			<div className="tracks-cta">
				<Link className="button primary" to="/learn/define-the-problem">
					Start with the core curriculum <ArrowUpRight size={16} />
				</Link>
			</div>
		</section>
	);
}
