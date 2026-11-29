import { FileText, Github, LayoutTemplate, PenTool, ClipboardCheck, Database, Grid3x3, Calculator, Shield, ListChecks, FileSignature, Rocket } from 'lucide-react';

const assets = [
	{ icon: LayoutTemplate, title: 'Architecture diagrams', note: 'Reference topologies for RAG, agents, gateways, and human-in-the-loop flows.' },
	{ icon: Github, title: 'GitHub starter repositories', note: 'Boilerplate repos wired with retrieval, tools, evaluation, and observability.' },
	{ icon: FileText, title: 'Prompt and system-instruction templates', note: 'Versioned, tested prompts with role, constraints, and output schemas.' },
	{ icon: PenTool, title: 'Agent design canvases', note: 'Map tools, trust boundaries, and decision points before you build.' },
	{ icon: ClipboardCheck, title: 'Evaluation scorecards', note: 'Layered rubrics for quality, safety, support, and task completion.' },
	{ icon: Database, title: 'RAG readiness assessments', note: 'Diagnose indexing, retrieval, and generation gaps before release.' },
	{ icon: Grid3x3, title: 'AI use-case prioritization matrices', note: 'Score value, feasibility, risk, and data readiness side by side.' },
	{ icon: Calculator, title: 'Cost calculators', note: 'Estimate per-request and per-task cost across models and pipelines.' },
	{ icon: Shield, title: 'Security checklists', note: 'Threat-model injection paths, tool privileges, and data exposure.' },
	{ icon: ListChecks, title: 'Implementation backlogs', note: 'Break a system into sequenced, testable engineering work.' },
	{ icon: FileSignature, title: 'Executive proposal templates', note: 'Frame problem, options, ROI, and risk for a funding decision.' },
	{ icon: Rocket, title: 'Production-readiness checklists', note: 'Confirm the gates a system must clear before it ships.' },
];

export function ReusableAssets() {
	return (
		<section className="reusable-assets section-rail" id="reusable-assets">
			<div className="section-top">
				<div>
					<div className="eyebrow">TAKE IT WITH YOU</div>
					<h2>Reusable assets.</h2>
				</div>
				<p>
					Twelve field-tested templates and tools —<br />
					drop them into your next LLM system from day one.
				</p>
			</div>
			<div className="asset-grid">
				{assets.map(({ icon: Icon, title, note }) => (
					<article className="asset" key={title}>
						<Icon size={20} />
						<h3>{title}</h3>
						<p>{note}</p>
					</article>
				))}
			</div>
		</section>
	);
}
