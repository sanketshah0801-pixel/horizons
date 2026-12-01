import type { Route } from './+types/profile';
import { ArrowLeft, Mail, Phone, BriefcaseBusiness, GraduationCap, Globe2, Sparkles } from 'lucide-react';
import { Link } from 'react-router';
import { seo } from '@/lib/seo';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Sanket Shah — Technical Program Manager',
		description: 'Executive profile of Sanket Shah, a senior technical program manager with 20+ years of enterprise technology delivery experience.',
	});
}

const strengths = [
	'Customer-facing technical Program Leadership',
	'Roadmaps, Milestones, Dependencies & RAID',
	'GenAI, Agentic AI & AI-enabled SDLC',
	'Cloud, Modernization & DevOps delivery',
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
				description: 'Managing application transition and transformation for globally distributed product teams across Core, Platform, UX and Feature functions.',
				metrics: ['30+ modules', 'EU market', '€2M portfolio', 'SAFe-Agile'],
				impact: '30% reduction in transition duration; 50% faster application discovery; 70% reduction in documentation effort.',
			},
			{
				title: 'Technical Program Manager | Mercedes-Benz R&D India',
				period: 'Mar 2026 – Jul 2026',
				description: 'Led delivery of an AI-powered monitoring solution using Playwright, ServiceNow and Claude models.',
				impact: '70% reduction in manual monitoring effort with significant cost savings.',
			},
			{
				title: 'Technical Program Manager | VANTAGE',
				period: 'Jan 2024 – Mar 2026',
				description: 'Program-managed AI-led database migration and modernization initiatives with reusable SDLC execution patterns.',
				impact: 'Established an automated database modernization framework and a role-based AI skills repository.',
			},
			{
				title: 'Service Delivery Manager | Log Bus',
				period: 'Jan 2022 – Dec 2024',
				description: 'Managed legacy Java Swing to cloud transition, DevOps adoption, knowledge transfer and support model redesign.',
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
			description: 'Led distributed delivery, scoping, estimation, SOW governance, modernization planning and customer communication across three enterprise accounts.',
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

const keySkills = [
	'Program Management',
    'ART Management',
    'Technology Transformation',
    'Customer & Stakeholders Management',
    'SAFe & Agile Delivery',
    'Transitions & Steady-State IT Operations',
    'Solutioning & Decision Making',
    'ITSM & Service Delivery',
    'Governance & Reporting',
    'LLM Systems & AI Delivery',
    'Claude, Co-Pilot, ChatGPT, GLM',
	'GenAI & Agentic AI',
	'AI-enabled SDLC',
	'Model Context Protocol MCP',
    'AI Tools : OpenCode, Roo Code',
    'AI Skills: Prompt Engineering, SKILL.md',
    'Playwright','ServiceNow','Jira','Confluence','Miro','Figma',
    'Microservices & APIs', 'Automation & CI/CD',
    'Application Modernization',
	'Cloud & DevOps',

];

export default function ProfilePage() {
	return (
		<main className="profile-page">
			<Link className="profile-back" to="/#about">
				<ArrowLeft size={16} /> Back to the guide
			</Link>

			<div className="profile-hero">
				<div className="profile-identity">
					<div className="profile-photo-wrap">
						<img className="profile-photo" src="/myPicture.jpg" alt="Sanket Shah" />
					</div>
					<div>
						<div className="eyebrow">EXECUTIVE PROFILE</div>
						<h1>Sanket Shah</h1>
						<p className="profile-title">Senior Technical Program Manager</p>
					</div>
				</div>
				<div className="profile-contact">
					<a href="mailto:sanket_shah@ymail.com"><Mail size={15} /> sanket_shah@ymail.com</a>
					<a href="tel:+919967580009"><Phone size={15} /> +91 996 758 0009</a>
				</div>
			</div>

			<div className="profile-layout">
				<aside className="profile-sidebar">
					<section className="profile-summary">
						<div className="profile-section-label">ABOUT</div>
						<p>
							Senior technology leader with 20+ years across AI transformation,
							application modernization, cloud, DevOps and enterprise service operations.
						</p>
						<p>
							Experienced in converting customer requirements into executable roadmaps,
							aligning global teams and delivering from discovery through steady-state support.
						</p>
					</section>

					<section>
						<div className="profile-section-label">CORE STRENGTHS</div>
						<ul className="profile-strengths">
							{strengths.map((strength) => <li key={strength}>{strength}</li>)}
						</ul>
					</section>

					<section>
						<div className="profile-section-label">INDUSTRIES</div>
						<div className="profile-tags"><span>Automotive</span><span>Capital Markets</span><span>Retail Banking</span></div>
					</section>

					<section>
						<div className="profile-section-label">LANGUAGES</div>
						<p className="profile-meta"><Globe2 size={15} /> English · Gujarati · Hindi</p>
					</section>
				</aside>

				<div className="profile-main">
					<section className="profile-skills">
						<div className="profile-section-heading">
							<Sparkles size={18} />
							<h2>Key skills</h2>
						</div>
						<div className="profile-skills-grid">
							{keySkills.map((skill) => <span key={skill}>{skill}</span>)}
						</div>
					</section>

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

					<section className="profile-education">
						<div className="profile-section-heading">
							<GraduationCap size={19} />
							<h2>Education</h2>
						</div>
						<div className="profile-education-grid">
							<article><span>2011</span><h3>MBA / PGDM — International Business</h3><p>Indian Institute of Foreign Trade, Delhi</p></article>
							<article><span>2006</span><h3>B.Tech / B.E. — Information Technology</h3><p>BVM College of Engineering, Vallabh Vidyanagar</p></article>
						</div>
					</section>
				</div>
			</div>
		</main>
	);
}
