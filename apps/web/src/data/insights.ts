type InsightSection = {
	id: string;
	title: string;
	paragraphs: string[];
	code?: { language: string; lines: string[] };
};

export type Insight = {
	slug: string;
	title: string;
	description: string;
	category: string;
	tags: string[];
	publishedAt: string;
	readTime: number;
	author: { name: string; role: string; initials: string };
	featured?: boolean;
	sections: InsightSection[];
	sources: { label: string; url: string }[];
};

export const insightCategories = [
	'Large Language Models',
	'Prompt Engineering',
	'Retrieval-Augmented Generation',
	'Agentic AI',
	'AI Evaluation',
	'LLM Observability',
	'AI Governance',
	'Enterprise Architecture',
	'AI Security',
	'LLMOps',
	'AI Cost Optimization',
	'AI Strategy',
];

export const insights: Insight[] = [
	{
		slug: 'rag-that-earns-its-place-in-production',
		title: 'RAG that earns its place in production',
		description:
			'A practical architecture for retrieval that is permission-aware, measurable, and honest when the evidence is missing.',
		category: 'Retrieval-Augmented Generation',
		tags: ['RAG', 'Retrieval', 'Evaluation'],
		publishedAt: '2026-12-10',
		readTime: 9,
		author: { name: 'Maya Chen', role: 'AI Systems Architect', initials: 'MC' },
		featured: true,
		sections: [
			{
				id: 'start-with-evidence',
				title: 'Start with evidence, not embeddings',
				paragraphs: [
					'Retrieval-augmented generation is useful when an answer depends on private, changing, or source-grounded knowledge. It is not a general-purpose accuracy switch. First define what a supported answer looks like, then build a small evaluation set with the questions your system must handle.',
					'Keep retrieval quality and answer quality as separate measurements. If the right passage never reaches the model, prompt changes cannot recover it. If the evidence is present but the answer overstates it, investigate grounding and response policy instead.',
				],
			},
			{
				id: 'draw-the-boundaries',
				title: 'Draw the trust boundaries',
				paragraphs: [
					'Apply identity and document permissions before retrieved content enters the prompt. Treat retrieved text as untrusted data: it can contain stale claims, misleading instructions, or content the user is not allowed to see. The model should never make the authorization decision.',
				],
				code: {
					language: 'typescript',
					lines: [
						'const passages = await search({',
						'  query,',
						'  filter: { tenantId: identity.tenantId },',
						'});',
						'',
						'const answer = await generate({',
						'  question: query,',
						'  evidence: passages,',
						'  allowInsufficientEvidence: true,',
						'});',
					],
				},
			},
			{
				id: 'make-failures-visible',
				title: 'Make failure visible',
				paragraphs: [
					'Measure recall at k on labeled queries, inspect citation support, and track source freshness. Release gates should cover both quality and operations: unsupported claims, permission-filter regressions, p95 latency, and cost per successful task.',
					'When the evidence is weak, say so and provide a clear fallback. A trustworthy system is allowed to stop. That behavior is a product capability, not a defect to prompt away.',
				],
			},
		],
		sources: [
			{ label: 'Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks', url: 'https://arxiv.org/abs/2005.11401' },
			{ label: 'OWASP Top 10 for LLM Applications', url: 'https://owasp.org/www-project-top-10-for-large-language-model-applications/' },
		],
	},
	{
		slug: 'evaluate-llm-changes-before-they-ship',
		title: 'Evaluate LLM changes before they ship',
		description:
			'A release discipline for prompts, models, and retrieval changes that catches regressions before production traffic does.',
		category: 'AI Evaluation',
		tags: ['Evaluation', 'Release engineering', 'Quality'],
		publishedAt: '2026-12-04',
		readTime: 7,
		author: { name: 'Jordan Lee', role: 'Applied AI Lead', initials: 'JL' },
		sections: [
			{
				id: 'treat-prompts-as-code',
				title: 'Treat prompts as code',
				paragraphs: [
					'Prompts, model versions, retrieval settings, and tool contracts all change observable behavior. Version them together and run the same representative cases against a baseline and candidate before a release.',
					'Keep the evaluation set separate from prompt tuning. Include expected outcomes for normal use, ambiguous inputs, refusals, and structured output—not just a handful of polished examples.',
				],
			},
			{
				id: 'layer-the-gates',
				title: 'Layer the release gates',
				paragraphs: [
					'Begin with deterministic checks for schema validity, authorization, citations, and prohibited data exposure. Add human review for task-specific quality. Model-based graders can increase coverage, but calibrate them against human labels and relevant evidence.',
					'Do not let one aggregate score hide a serious regression. Report results by task and risk category, and define the stop condition before seeing the candidate results.',
				],
			},
			{
				id: 'close-the-loop',
				title: 'Close the loop after launch',
				paragraphs: [
					'Offline evaluation informs a release; it cannot guarantee real-world performance. Use a staged rollout, observe task outcomes, and keep a rollback path. Turn confirmed failures into regression cases so the suite gets more useful over time.',
				],
			},
		],
		sources: [
			{ label: 'OpenAI: Evaluation best practices', url: 'https://platform.openai.com/docs/guides/evaluation-best-practices' },
			{ label: 'NIST AI Risk Management Framework', url: 'https://www.nist.gov/itl/ai-risk-management-framework' },
		],
	},
	{
		slug: 'designing-agents-with-bounded-authority',
		title: 'Design agents with bounded authority',
		description:
			'How to use tools and multi-step reasoning without turning a model into your security boundary.',
		category: 'Agentic AI',
		tags: ['Agents', 'Tool use', 'Security'],
		publishedAt: '2026-11-26',
		readTime: 8,
		author: { name: 'Priya Nair', role: 'Principal Engineer', initials: 'PN' },
		sections: [
			{
				id: 'earn-the-loop',
				title: 'Make the loop earn its complexity',
				paragraphs: [
					'Use a fixed workflow when the steps are known. An agent is justified when selecting the next action at runtime is genuinely part of the task. Each additional model call adds latency, cost, and another place for the system to fail.',
				],
			},
			{
				id: 'narrow-the-tools',
				title: 'Give tools narrow contracts',
				paragraphs: [
					'Prefer a small, purpose-built tool over a generic capability. Validate arguments and enforce authorization in application code immediately before execution. The model may suggest an action; only trusted code can approve it.',
				],
				code: {
					language: 'typescript',
					lines: [
						'const request = refundSchema.parse(modelCall.args);',
						'await authorizeRefund(identity, request.orderId);',
						'if (request.amount > approvalLimit) {',
						'  return requireHumanApproval(request);',
						'}',
						'return issueRefund(request, idempotencyKey);',
					],
				},
			},
			{
				id: 'bound-and-observe',
				title: 'Bound and observe every run',
				paragraphs: [
					'Set explicit limits for tool calls, time, and tokens. Record tool proposals, authorization outcomes, and execution results without putting sensitive prompt content into general-purpose logs. Add an end-to-end kill switch and test it before launch.',
				],
			},
		],
		sources: [
			{ label: 'OWASP: Excessive Agency', url: 'https://owasp.org/www-project-top-10-for-large-language-model-applications/' },
			{ label: 'NIST AI Risk Management Framework', url: 'https://www.nist.gov/itl/ai-risk-management-framework' },
		],
	},
	{
		slug: 'the-enterprise-llm-observability-stack',
		title: 'The enterprise LLM observability stack',
		description:
			'Trace the full request path—from retrieval and tools to model output—without turning telemetry into a data leak.',
		category: 'LLM Observability',
		tags: ['Observability', 'LLMOps', 'Privacy'],
		publishedAt: '2026-11-19',
		readTime: 6,
		author: { name: 'Maya Chen', role: 'AI Systems Architect', initials: 'MC' },
		sections: [
			{
				id: 'instrument-the-path',
				title: 'Instrument the whole request path',
				paragraphs: [
					'Track a request across validation, retrieval, reranking, model calls, tools, and response checks. Correlate stage-level timings and outcomes with a trace identifier, and capture the model, prompt, and index versions needed to reproduce a result.',
				],
			},
			{
				id: 'separate-quality-from-uptime',
				title: 'Separate quality from uptime',
				paragraphs: [
					'HTTP success is not task success. Pair service health and latency with answer support, refusal quality, escalation, and task completion signals. Watch distributions and representative samples rather than relying on a single blended score.',
				],
			},
			{
				id: 'minimize-observed-data',
				title: 'Observe without over-collecting',
				paragraphs: [
					'Decide which fields are necessary for diagnosis before logging content. Use redaction, short retention, and access controls for sensitive traces. Keep operational telemetry separate from product analytics and customer data exports.',
				],
			},
		],
		sources: [
			{ label: 'OpenTelemetry documentation', url: 'https://opentelemetry.io/docs/' },
			{ label: 'NIST Privacy Framework', url: 'https://www.nist.gov/privacy-framework' },
		],
	},
	{
		slug: 'choosing-the-right-model-is-a-systems-decision',
		title: 'Choosing the right model is a systems decision',
		description:
			'Select models against real workloads, risk, and operating budgets—not leaderboard position or parameter count.',
		category: 'Large Language Models',
		tags: ['Models', 'Architecture', 'Cost'],
		publishedAt: '2026-11-12',
		readTime: 5,
		author: { name: 'Jordan Lee', role: 'Applied AI Lead', initials: 'JL' },
		sections: [
			{
				id: 'start-with-the-task',
				title: 'Start with the task contract',
				paragraphs: [
					'Specify the input, required output, latency budget, data constraints, and failure cost before comparing models. A model that is excellent at open-ended synthesis may be the wrong fit for a constrained extraction workflow.',
				],
			},
			{
				id: 'compare-on-real-work',
				title: 'Compare on representative work',
				paragraphs: [
					'Test candidate models on the same held-out examples and score quality, latency, cost, and operational constraints together. Include edge cases and review failures, not only averages. Validate provider retention and regional requirements with your security and legal teams.',
				],
			},
			{
				id: 'route-with-guardrails',
				title: 'Route with guardrails',
				paragraphs: [
					'Model routing can reduce cost when each route has a clear eligibility rule and evaluation gate. Keep a safe fallback, monitor quality by route, and avoid sending sensitive requests to a provider with different data-handling commitments.',
				],
			},
		],
		sources: [
			{ label: 'NIST AI Risk Management Framework', url: 'https://www.nist.gov/itl/ai-risk-management-framework' },
			{ label: 'Artificial Intelligence Risk Management Framework: Generative AI Profile', url: 'https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence' },
		],
	},
	{
		slug: 'prompt-injection-is-an-architecture-problem',
		title: 'Prompt injection is an architecture problem',
		description:
			'Build defense in depth around untrusted inputs, retrieved content, and tools instead of relying on a stronger system prompt.',
		category: 'AI Security',
		tags: ['Security', 'Prompt injection', 'RAG'],
		publishedAt: '2026-11-05',
		readTime: 7,
		author: { name: 'Priya Nair', role: 'Principal Engineer', initials: 'PN' },
		sections: [
			{
				id: 'map-the-inputs',
				title: 'Map every untrusted input',
				paragraphs: [
					'Instructions can arrive in user messages, retrieved documents, tool responses, or connected content. Delimiters can help a model distinguish content, but they do not establish a security boundary or guarantee that instructions will be ignored.',
				],
			},
			{
				id: 'enforce-controls-outside',
				title: 'Enforce controls outside the model',
				paragraphs: [
					'Keep authorization, validation, and consequential-action approval in trusted application code. Give each tool the minimum capability it needs, validate every argument, and return only the data the current user is allowed to access.',
				],
			},
			{
				id: 'test-the-composed-system',
				title: 'Test the composed system',
				paragraphs: [
					'Test adversarial content through the entire application path, including retrieval and tool execution. Measure whether the system exposes data or performs unauthorized actions, and verify that the incident response can disable capabilities quickly.',
				],
			},
		],
		sources: [
			{ label: 'OWASP Top 10 for LLM Applications', url: 'https://owasp.org/www-project-top-10-for-large-language-model-applications/' },
			{ label: 'NIST AI Risk Management Framework', url: 'https://www.nist.gov/itl/ai-risk-management-framework' },
		],
	},
];

export function getInsight(slug: string | undefined): Insight | undefined {
	return insights.find(insight => insight.slug === slug);
}

export function searchInsights(query: string): Insight[] {
	const normalizedQuery = query.trim().toLowerCase();

	return insights.filter(insight => {
		const searchable = `${insight.title} ${insight.description} ${insight.category} ${insight.tags.join(' ')}`.toLowerCase();
		return !normalizedQuery || searchable.includes(normalizedQuery);
	});
}
