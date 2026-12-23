import { Braces, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router';
export function SiteFooter() {
	return <footer className="site-footer">
		<div className="footer-top">
			<div><Link to="/" className="brand"><Braces size={23} strokeWidth={1.8}/><span>Technology <span className="brand-light">to Outcomes</span></span></Link><p>Practical intelligence for the systems you’ll actually ship.</p></div>
			<div className="footer-links"><Link to="/insights">Insights <ArrowUpRight size={15}/></Link><a href="/#curriculum">Learning path <ArrowUpRight size={15}/></a><Link to="/tracks">Topic tracks <ArrowUpRight size={15}/></Link><Link to="/about">About <ArrowUpRight size={15}/></Link><Link to="/contact">Contact <ArrowUpRight size={15}/></Link><Link to="/terms">Terms <ArrowUpRight size={15}/></Link><Link to="/profile">Your profile <ArrowUpRight size={15}/></Link></div>
		</div>
		<div className="footer-bottom"><span>© 2026 Technology to Outcomes</span><span>Independent learning. Practical by design.</span><a href="/#approach">Our approach</a><a href="mailto:support@llmpro.io">support@llmpro.io</a></div>
	</footer>;
}
