import type { Route } from './+types/profile';
import { ArrowLeft, Mail, Phone, BriefcaseBusiness, GraduationCap, ClipboardList, BrainCircuit, Wrench, Award } from 'lucide-react';
import { Link } from 'react-router';
import { seo } from '@/lib/seo';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Sanket Shah — Technical Program Manager',
		description: 'Executive profile of Sanket Shah, a senior technical program manager with 20+ years of enterprise technology delivery experience.',
	});
}

const domains = ['Automotive', 'Capital Markets', 'Retail Banking'];

const profileStats = [
	{ value: '20+', label: 'Years in technology' },
	{ value: '40', label: 'People in my current team' },
	{ value: '30%', label: 'Faster Transitions' },
	{ value: '€2M+', label: 'Enterprise Portfolio Leadership' },
];

const experience: Array<{
	company: string;
	period: string;
	roles: Array<{
		title: string;
		period: string;
		description: string;
		metrics?: string[];
		impact?: string;
	}>;
}> = [
	{
		company: 'T-Systems ICT India Pvt. Ltd.',
		period: 'Jan 2022 – Present',
		roles: [
			{
				title: 'Service Delivery Manager | VW ELSA2GO',
				period: 'Jul 2026 – Ongoing',
				description: 'AI-Enabled Application Transition & Transformation of 4 Major teams (Core, Platform, UX & Feature) teams from VW Germany, and setting up of end-to-end processes to move to steady state operations. Managing head count of 40+ team members. Established AI-assisted engineering workflows using Copilot, Claude and agentic development environments across codebase discovery, reverse engineering, knowledge generation, testing, modernization and transition governance.',
				metrics: ['30+ modules', 'EU market', '€2M portfolio', 'SAFe-Agile'],
				impact: '30% reduction in transition duration; 50% faster application discovery; 70% reduction in documentation effort.',
			},
			{
				title: 'Technical Program Manager | Mercedes-Benz R&D India',
				period: 'Mar 2026 – Jul 2026',
				description: 'Led delivery of an AI-powered automated monitoring solution using Playwright, ServiceNow and Claude models, improving incident visibility, reducing manual monitoring effort, and strengthening operational readiness. AI : Solution Architecture – Playwright Monitoring Solution using Claude LLM’s',
				impact: '70% reduction in manual monitoring effort with significant cost savings.',
			},
			{
				title: 'Technical Program Manager | VANTAGE',
				period: 'Jan 2024 – Mar 2026',
				description: 'Program-managed AI-led database migration and modernization initiatives that improved delivery consistency, accelerated enterprise adoption, and created reusable SDLC execution patterns.  GenAI-enabled database modernization architecture and delivery framework, AI Skill Dev Studio',
				impact: 'Established an automated database modernization framework and a role-based AI skills repository.',
			},
			{
				title: 'Service Delivery Manager | Log Bus',
				period: 'Jan 2022 – Dec 2024',
				description: 'Managed legacy Java-to-cloud transition as an end-to-end program, improving service continuity, knowledge retention and delivery predictability across distributed teams. Introduced work-package governance, DevOps adoption, KT structure, support model redesign and stakeholder communication to reduce transition risk and strengthen operational stability.',
				impact: 'Managed end-to-end transition of Legacy Application to Steady State Operations.',
            },
		],
	},
	{
		company: 'Infosys Ltd.',
		period: 'Mar 2016 – Jan 2022',
		roles: [{
			title: 'IT Project Manager',
			period: 'Toyota Motor Europe · BMW · John Deere',
			description: 'Participate in scoping, planning, cost estimating of development projects, statement of work development and risk assessment,  defining goals and objectives, identifying and documenting client requirements,  resource requirements, project budget, project risks, and the translation of the client’s business requirements into specific deliverable',
		}],
	},
	{
		company: 'NSE IT Ltd.',
		period: 'May 2011 – Mar 2016',
		roles: [{
			title: 'Senior Systems Analyst',
			period: 'S&P Global · NSE',
			description: 'Delivered REST APIs, biometric identity capabilities, application modernization and executive-facing solution options.',
		}],
	},
	{
		company: 'Earlier Career',
		period: '2006 – 2011',
		roles: [{
			title: 'Nokia · Wipro · Rishabh Software',
			period: 'Java-J2EE Developer → Senior Developer',
			description: 'Built Hadoop, Java/J2EE, DAO and distributed content capabilities, and supported migrations across enterprise environments.',
		}],
	},
];

const skillGroups = [
	{
		title: 'Program Leadership',
		icon: ClipboardList,
		skills: [
			'Program Management',
			'ART Management',
			'Technology Transformation',
			'Customer & Stakeholders Management',
			'SAFe & Agile Delivery',
			'Transitions & Steady-State IT Operations',
			'Solutioning & Decision Making',
			'ITSM & Service Delivery',
			'Governance & Reporting',
		],
	},
	{
		title: 'AI & GenAI',
		icon: BrainCircuit,
		skills: [
			'LLM Systems & AI Delivery',
			'Claude, Co-Pilot, ChatGPT, GLM',
			'GenAI & Agentic AI',
			'AI-enabled SDLC',
			'Model Context Protocol (MCP)',
			'AI Tools: OpenCode, Roo Code',
			'AI Skills: Prompt Engineering, SKILL.md',
		],
	},
	{
		title: 'Tools & Platforms',
		icon: Wrench,
		skills: [
			'Playwright',
			'ServiceNow',
			'Jira',
			'Confluence',
			'Miro',
			'Figma',
			'Microservices & APIs',
			'Automation & CI/CD',
			'Application Modernization',
			'Cloud & DevOps',
		],
	},
];

export default function ProfilePage() {
	return (
		<main className="profile-page">
			<Link className="profile-back" to="/">
				<ArrowLeft size={16} /> Back to homepage
			</Link>

			<div className="profile-heading">
				<p className="profile-tagline">
					<span>I turn complex technology</span>{' '}
					<span className="profile-tagline-accent">transformations into measurable business outcomes.</span>
				</p>
				<p className="profile-title">Technical Program Manager | Service Delivery Manager (AI)</p>
			</div>

			<div className="profile-hero">
				<div className="profile-hero-main">
					<div className="profile-identity">
						<div className="profile-photo-wrap">
							<img className="profile-photo" src="/myPicture.jpg" alt="Sanket Shah" />
						</div>
						<div className="profile-heading">
							<div className="eyebrow">EXECUTIVE PROFILE</div>
							<h1>Sanket Shah</h1>
						</div>
					</div>
				</div>
				<div className="profile-contact">
					<div className="profile-contact-label">LET'S CONNECT</div>
					<a className="profile-contact-primary" href="mailto:sanket_shah@ymail.com"><Mail size={16} /> sanket_shah@ymail.com</a>
					<a href="tel:+919967580009"><Phone size={16} /> +91 996 758 0009</a>
				</div>
			</div>

			<section className="profile-about" aria-labelledby="profile-about-heading">
				<div className="profile-about-heading">
					<h2 id="profile-about-heading">About Me</h2>
					<span aria-hidden="true" />
				</div>
				<p className="profile-about-copy">
					I’m a Technical Program Manager/Service Delivery Manager with 20+ years of experience across <strong>AI transformation,
					application modernization, cloud, DevOps </strong> and enterprise service operations with end-to-end ownership of delivery, governance and customer satisfaction. 
					I turn customer requirements into executable roadmaps, align distributed engineering teams, and lead delivery from discovery and transition through steady-state support. 
					My career spans technical program and service delivery leadership at T-Systems,
					Infosys and NSE IT, alongside earlier hands-on Java, Hadoop and systems engineering experience.
				</p>
				<div className="profile-stats" aria-label="Career highlights">
					{profileStats.map((stat) => (
						<article key={stat.label}>
							<strong>{stat.value}</strong>
							<span>{stat.label}</span>
						</article>
					))}
				</div>
			</section>

			<section className="profile-domains" aria-labelledby="profile-domains-heading">
				<div className="profile-domains-heading">
					<h2 id="profile-domains-heading">Domains</h2>
					<span aria-hidden="true" />
					<p>Industry experience</p>
				</div>
				<div className="profile-domains-grid">
					{domains.map((domain, index) => (
						<article key={domain}>
							<span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
							<h3>{domain}</h3>
						</article>
					))}
				</div>
			</section>

			<section className="profile-skills" aria-labelledby="profile-skills-heading">
				<div className="profile-skills-heading">
					<h2 id="profile-skills-heading">Skills</h2>
					<span aria-hidden="true" />
					<p>Program leadership, delivery frameworks and AI tooling</p>
				</div>
				<div className="profile-skills-groups">
					{skillGroups.map((group) => {
						const Icon = group.icon;
						return (
							<article className="profile-skill-group" key={group.title}>
								<h3><Icon size={20} aria-hidden="true" />{group.title}</h3>
								<div className="profile-skill-pills">
									{group.skills.map((skill) => <span key={skill}>{skill}</span>)}
								</div>
							</article>
						);
					})}
				</div>
			</section>

			<div className="profile-layout">
				<div className="profile-main">
					<section className="profile-experience">
						<div className="profile-section-heading">
							<BriefcaseBusiness size={18} />
							<h2>Professional experience</h2>
						</div>

						<div className="profile-timeline">
							{experience.map((company) => (
								<article className="profile-company" key={company.company}>
									<div className="profile-company-head">
										<h3>{company.company}</h3>
										<span>{company.period}</span>
									</div>
									{company.roles.map((role) => (
										<div className="profile-role" key={role.title}>
											<div className="profile-role-head">
												<h4>{role.title}</h4>
												<span>{role.period}</span>
											</div>
											<p>{role.description}</p>
											{role.metrics && <div className="profile-metrics">{role.metrics.map((metric) => <span key={metric}>{metric}</span>)}</div>}
											{role.impact && <p className="profile-impact"><strong>Impact</strong> {role.impact}</p>}
										</div>
									))}
								</article>
							))}
						</div>
					</section>

				</div>
			</div>

			<section className="profile-education" aria-labelledby="profile-education-heading">
				<div className="profile-education-heading">
					<h2 id="profile-education-heading">Education &amp; Certifications</h2>
					<span aria-hidden="true" />
					<p>Academic background and credentials</p>
				</div>
				<div className="profile-education-panels">
					<article className="profile-education-panel">
						<h3><GraduationCap size={18} aria-hidden="true" />Education</h3>
						<div className="profile-credential-list">
							<div className="profile-credential">
								<div>
									<h4>MBA / PGDM — International Business</h4>
									<p>Indian Institute of Foreign Trade, Delhi</p>
								</div>
								<time dateTime="2011">2011</time>
							</div>
							<div className="profile-credential">
								<div>
									<h4>B.Tech / B.E. — Information Technology</h4>
									<p>BVM College of Engineering, Vallabh Vidyanagar</p>
								</div>
								<time dateTime="2006">2006</time>
							</div>
						</div>
					</article>

					<article className="profile-education-panel">
						<h3><Award size={18} aria-hidden="true" />Certifications</h3>
						<div className="profile-credential-list">
							<div className="profile-credential">
								<div><h4>SAFe POPM 6</h4></div>
							</div>
						</div>
					</article>
				</div>
			</section>
		</main>
	);
}
