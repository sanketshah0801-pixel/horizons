export type Topic = { slug: string; title: string };
export type Track = {
	slug: string;
	number: string;
	title: string;
	subtitle: string;
	description: string;
	topics: Topic[];
};

export const tracks: Track[] = [
	{
		slug: 'llm-foundations-for-professionals',
		number: '01',
		title: 'LLM Foundations for Professionals',
		subtitle: 'The mental model behind every model.',
		description: 'Build a working understanding of how large language models operate, so every later decision rests on solid ground.',
		topics: [
			{ slug: 'how-llms-work', title: 'How LLMs work' },
			{ slug: 'tokens-context-windows-embeddings', title: 'Tokens, context windows, embeddings' },
			{ slug: 'prompting-and-structured-output', title: 'Prompting and structured output' },
			{ slug: 'model-selection', title: 'Model selection' },
			{ slug: 'cost-and-latency-fundamentals', title: 'Cost and latency fundamentals' },
		],
	},
	{
		slug: 'ai-engineering',
		number: '02',
		title: 'AI Engineering',
		subtitle: 'Compose models into dependable pipelines.',
		description: 'Move from single calls to retrieval, context engineering, managed memory, tools, and multi-agent orchestration that holds up in production.',
		topics: [
			{ slug: 'rag', title: 'RAG' },
			{ slug: 'context-engineering', title: 'Context engineering' },
			{ slug: 'agentic-rag', title: 'Agentic RAG' },
			{ slug: 'tool-calling', title: 'Tool calling' },
			{ slug: 'memory', title: 'Memory management' },
			{ slug: 'mcp', title: 'MCP' },
			{ slug: 'multi-agent-orchestration', title: 'Multi-agent orchestration' },
			{ slug: 'langgraph-semantic-kernel-crewai-autogen', title: 'LangGraph, Semantic Kernel, CrewAI and AutoGen' },
			{ slug: 'evaluation-and-observability', title: 'Evaluation and observability' },
		],
	},
	{
		slug: 'enterprise-ai-architecture',
		number: '03',
		title: 'Enterprise AI Architecture',
		subtitle: 'Make the system safe to depend on.',
		description: 'Design model routing, fallback cascades, gateways, boundaries, and controls that let an organization trust LLM systems at scale.',
		topics: [
			{ slug: 'llm-gateways', title: 'LLM gateways' },
			{ slug: 'model-routing', title: 'Model routing' },
			{ slug: 'fallback-cascades', title: 'Fallback cascades' },
			{ slug: 'security-boundaries', title: 'Security boundaries' },
			{ slug: 'data-sovereignty', title: 'Data sovereignty' },
			{ slug: 'identity-and-access', title: 'Identity and access' },
			{ slug: 'human-approval-patterns', title: 'Human approval patterns' },
			{ slug: 'reference-architectures', title: 'Reference architectures' },
		],
	},
	{
		slug: 'ai-for-sdlc-and-modernization',
		number: '04',
		title: 'AI for SDLC and Modernization',
		subtitle: 'Modernize software with AI in the loop.',
		description: 'Apply LLMs across discovery, requirements, code, tests, and documentation to modernize legacy systems responsibly.',
		topics: [
			{ slug: 'application-discovery', title: 'Application discovery' },
			{ slug: 'reverse-engineering', title: 'Reverse engineering' },
			{ slug: 'requirements-generation', title: 'Requirements generation' },
			{ slug: 'code-modernization', title: 'Code modernization' },
			{ slug: 'test-generation', title: 'Test generation' },
			{ slug: 'documentation', title: 'Documentation' },
			{ slug: 'knowledge-graphs', title: 'Knowledge graphs' },
			{ slug: 'transition-management', title: 'Transition management' },
		],
	},
	{
		slug: 'ai-for-it-operations',
		number: '05',
		title: 'AI for IT Operations',
		subtitle: 'Keep the lights on, intelligently.',
		description: 'Use LLMs to triage incidents, assist root-cause analysis, and automate remediation without losing human control.',
		topics: [
			{ slug: 'incident-triage', title: 'Incident triage' },
			{ slug: 'servicenow-integration', title: 'ServiceNow integration' },
			{ slug: 'synthetic-monitoring', title: 'Synthetic monitoring' },
			{ slug: 'root-cause-assistance', title: 'Root-cause assistance' },
			{ slug: 'support-copilots', title: 'Support copilots' },
			{ slug: 'safe-remediation-automation', title: 'Safe remediation automation' },
		],
	},
	{
		slug: 'ai-transformation-leadership',
		number: '06',
		title: 'AI Transformation Leadership',
		subtitle: 'Lead the change, not just the tech.',
		description: 'Prioritize use cases, build business cases, and steer adoption, governance, and ROI across the organization.',
		topics: [
			{ slug: 'ai-use-case-prioritization', title: 'AI use-case prioritization' },
			{ slug: 'business-cases', title: 'Business cases' },
			{ slug: 'adoption-roadmaps', title: 'Adoption roadmaps' },
			{ slug: 'responsible-ai', title: 'Responsible AI' },
			{ slug: 'ai-native-delivery', title: 'AI-native delivery' },
			{ slug: 'governance-and-operating-models', title: 'Governance and operating models' },
			{ slug: 'measuring-roi', title: 'Measuring ROI' },
		],
	},
];
