import { Link } from 'react-router';
import { ArrowDown, ArrowRight } from 'lucide-react';

export function Hero() {
	return (
		<section className="hero">
			<div className="hero-backdrop" aria-hidden="true">
				<div className="hero-orbit">
					<svg viewBox="0 0 440 440" fill="none">
						<circle cx="220" cy="220" r="166" />
						<ellipse cx="220" cy="220" rx="166" ry="76" />
						<ellipse cx="220" cy="220" rx="76" ry="166" />
						<ellipse cx="220" cy="220" rx="132" ry="166" transform="rotate(45 220 220)" />
						<ellipse cx="220" cy="220" rx="132" ry="166" transform="rotate(-45 220 220)" />
						<path d="m88 143 97 48 94-72 74 61-90 87-115-23-44 97 159 37 78-101" />
						<path d="m185 191 6 53 92 23m-92-23 27 122m61-195-29 96 103 20M88 143l80 101" />
						<g>
							<circle cx="88" cy="143" r="5" /><circle cx="185" cy="191" r="5" />
							<circle cx="279" cy="119" r="5" /><circle cx="353" cy="180" r="5" />
							<circle cx="283" cy="267" r="5" /><circle cx="168" cy="244" r="5" />
							<circle cx="124" cy="341" r="5" /><circle cx="283" cy="378" r="5" />
							<circle cx="361" cy="277" r="5" /><circle cx="212" cy="366" r="5" />
						</g>
					</svg>
				</div>
				<svg className="hero-waves" viewBox="0 0 1440 210" preserveAspectRatio="none">
					<defs>
						<linearGradient id="wave-blue" x1="0" x2="1">
							<stop stopColor="#0ea5e9" stopOpacity=".02" />
							<stop offset=".52" stopColor="#38bdf8" stopOpacity=".2" />
							<stop offset="1" stopColor="#8b5cf6" stopOpacity=".12" />
						</linearGradient>
					</defs>
					<path d="M0 85C186 33 263 191 482 148S775 36 968 106s294 67 472-26v130H0Z" fill="url(#wave-blue)" />
					<path d="M0 91C190 42 264 194 484 154S778 46 971 113s294 64 469-22" />
					<path d="M0 104C189 55 268 205 484 164S778 58 970 123s295 59 470-15" />
					<path d="M0 117C190 68 272 216 484 175S777 71 970 133s296 54 470-8" />
					<path d="M0 130C190 82 275 227 484 186S777 84 970 143s296 49 470 0" />
					<path d="M0 143C190 95 278 238 484 197S777 97 970 153s296 45 470 8" />
				</svg>
			</div>

			<div className="hero-copy">
				<div className="eyebrow"><span className="status-dot" /> THE PRACTICAL GUIDE TO LLM ENGINEERING</div>
				<h1>Beyond the demo.<br /><span>Into production.</span></h1>
				<p className="hero-description">
					Learn to design, build, govern, and scale LLM systems
					<br className="desktop-break" /> that work in the real world. One deliberate step at a time.
				</p>
				<div className="hero-actions">
					<Link className="button primary" to="/learn/define-the-problem">Start the learning path <ArrowRight size={18} /></Link>
					<a className="button text-button" href="#curriculum">Explore the curriculum <ArrowDown size={16} /></a>
				</div>
				<div className="hero-notes"><span>8 focused lessons</span><span>Practical exercises</span><span>Free to explore</span></div>
				<div className="hero-process" aria-label="Learning path">
					<span>DESIGN</span><i /><span>BUILD</span><i /><span>GOVERN</span><i /><span>SCALE</span>
				</div>
			</div>
		</section>
	);
}
