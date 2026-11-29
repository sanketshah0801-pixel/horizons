import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import { tracks } from '@/data/tracks';

export function TracksTeaser() {
	return (
		<section className="tracks-teaser section-rail" id="tracks-teaser">
			<div className="section-top">
				<div>
					<div className="eyebrow">SUGGESTED TRACKS</div>
					<h2>Go deeper, by domain.</h2>
				</div>
				<p>
					Six tracks of focused topics beyond the core curriculum —<br />
					from foundations and engineering to leadership and operations.
				</p>
			</div>
			<div className="track-chips">
				{tracks.map(track => (
					<Link key={track.slug} to="/tracks" className="track-chip">
						<span className="track-chip-number">{track.number}</span>
						<span className="track-chip-title">{track.title}</span>
						<span className="track-chip-count">{track.topics.length} topics</span>
						<ArrowUpRight size={16} />
					</Link>
				))}
			</div>
		</section>
	);
}
