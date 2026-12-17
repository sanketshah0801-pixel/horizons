import { Link } from 'react-router';
import { ArrowUpRight, Braces, Moon, Sun } from 'lucide-react';
import { useEffect } from 'react';

function ThemeToggle() {
	useEffect(() => {
		let savedTheme: string | null;
		try {
			savedTheme = window.localStorage.getItem('llm-fieldwork-theme');
		} catch (error) {
			console.error('Unable to read the saved color theme.', error);
			return;
		}
		if (savedTheme === 'light' || savedTheme === 'dark') document.documentElement.dataset.theme = savedTheme;
	}, []);

	function toggleTheme() {
		const root = document.documentElement;
		const isDark = root.dataset.theme ? root.dataset.theme === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
		const theme = isDark ? 'light' : 'dark';
		root.dataset.theme = theme;
		try {
			window.localStorage.setItem('llm-fieldwork-theme', theme);
		} catch (error) {
			console.error('Unable to save the color theme preference.', error);
		}
	}

	return <button type="button" className="theme-toggle" aria-label="Toggle color theme" title="Toggle color theme" onClick={toggleTheme}><Sun className="theme-sun" size={16} /><Moon className="theme-moon" size={16} /></button>;
}

export function SiteHeader() {
	return <header className="site-header">
		<Link to="/" className="brand"><Braces size={27} strokeWidth={1.8}/><span>LLM<span className="brand-light"> / FIELDWORK</span></span></Link>
		<nav aria-label="Main navigation"><Link to="/insights" className="nav-insights">Insights</Link><a href="/#curriculum">Curriculum</a><Link to="/tracks">Tracks</Link><a href="/#approach">The approach</a><Link to="/profile" style={{marginLeft:'8px'}}>Profile</Link><a href="https://github.com/sanketshah0801-pixel" target="_blank" rel="noopener noreferrer">GIT</a><ThemeToggle/><Link to="/learn/define-the-problem" className="nav-start">Start learning <ArrowUpRight size={16}/></Link></nav>
	</header>;
}