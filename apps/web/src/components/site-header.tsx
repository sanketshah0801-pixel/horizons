import { Link } from 'react-router';
import { ArrowUpRight, Braces } from 'lucide-react';

export function SiteHeader() {
	return <header className="site-header">
		<Link to="/" className="brand"><Braces size={27} strokeWidth={1.8}/><span>LLM<span className="brand-light"> / FIELDWORK</span></span></Link>
		<nav aria-label="Main navigation"><Link to="/insights" className="nav-insights">Insights</Link><a href="/#curriculum">Curriculum</a><Link to="/tracks">Tracks</Link><a href="/#approach">The approach</a><Link to="/profile" style={{marginLeft:'8px'}}>Profile</Link><a href="https://github.com/sanketshah0801-pixel" target="_blank" rel="noopener noreferrer">GIT</a><Link to="/learn/define-the-problem" className="nav-start">Start learning <ArrowUpRight size={16}/></Link></nav>
	</header>;
}