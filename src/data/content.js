// Single source of truth for every word on the site.
// Edit here — components read from this file only.

export const profile = {
  name: 'Elpi Manafi',
  first: 'Elpi',
  last: 'Manafi',
  title: 'Senior Full-Stack AI Engineer',
  roles: [
    'Senior Full-Stack AI Engineer',
    'Agent architect',
    'RAG systems builder',
    'Data pipeline plumber',
    'Ex-Principal @ iCIMS',
  ],
  location: 'San Jose, CA',
  timezone: 'America/Los_Angeles',
  status: 'Shipping AI agents at a stealth startup',
  email: 'elpi.manafi@gmail.com',
  phone: '(408) 528-4310',
  linkedin: 'https://linkedin.com/in/elpimanafi',
  github: 'https://github.com/emanafi',
  resume: '/Elpi_Resume.pdf',
  site: 'https://elpimanafi.fyi',
  ogImage: '/og.png',
  // Search-result snippet: keep it under ~160 characters.
  metaDescription:
    'Elpi Manafi is a Senior Full-Stack AI Engineer in San Jose, CA building AI agents, RAG systems and data pipelines. Former Principal Engineer at iCIMS.',
  // Third-person summary for structured data, llms.txt and the agent's index.
  bio:
    'Elpi Manafi is a Senior Full-Stack AI Engineer based in San Jose, California, specializing in AI agents, retrieval-augmented generation (RAG), LLM data pipelines and Model Context Protocol (MCP) servers. Previously Principal Software Engineer at iCIMS.',
  summary:
    'I build the data, analytics and AI systems behind products: platforms that pull records from many databases and integrations into one place, agents that act on them safely, and pipelines that turn raw text into structured signal.',
};

export const manifesto =
  'I build the systems that let AI touch real data without breaking anything. Agents with approval gates. Pipelines with schema validation. Retrieval that cites its sources. Everything measured, audited and fast enough that nobody notices it is there.';

export const stats = [
  { value: 112, prefix: '$', suffix: 'K', label: 'saved per month with KPI automation' },
  { value: 95, suffix: '%', label: 'of support queries resolved by a RAG system I shipped' },
  { value: 5, suffix: '×', label: 'faster queries after indexing and query-plan work' },
  { value: 31, suffix: '', label: 'tools in the analytics agent I built on Bedrock' },
  { value: 4, suffix: '→1', label: 'LLM passes collapsed into one structured call' },
  { value: 7, suffix: 'yr', label: 'immutable SOC 2 audit retention I implemented' },
];

export const experience = [
  {
    id: 'stealth',
    company: 'Stealth AI Startup',
    role: 'Senior Full-Stack AI Engineer',
    period: 'Dec 2025 — Now',
    year: '2025',
    blurb:
      'Enterprise B2B workforce messaging across SMS, RCS, WhatsApp, email and Slack. Java 21 / Spring Boot, React / TypeScript, AWS EKS. I took the AI layer from an empty repo to production.',
    highlights: [
      'Per-message enrichment pipeline: collapsed four LLM passes into one structured-output call emitting intent, mood, sentiment, 12 entities and 10 topics, with two-layer schema validation and a self-healing repair prompt.',
      'Analytics & operations agent with 31 tools on AWS Bedrock (Claude). Reads run on a read-only datasource under a hard timeout; every customer-affecting write is an approval-gated proposal.',
      'Anomaly-detection agent across five anomaly classes. A deterministic builder, not the model, produces alert facts that drive an approval loop to pause, cancel or resume live campaign sends.',
      'SOC 2 activity logging with 7-year immutable retention (S3 Object Lock), per-tenant indexes, three-tier RBAC and PII anonymization.',
      'RAG on OpenSearch Serverless, plus an MCP server in Java / Spring Boot (17 tools, OAuth 2.1). Sentry + Grafana wired into agents that triage prod errors into tickets.',
      'Set up the team’s Claude Code workflow with review gates for migration safety, tenant isolation, security and cross-repo contract drift.',
    ],
    tags: ['Java 21', 'Spring Boot', 'Bedrock', 'Claude', 'MCP', 'OpenSearch', 'EKS'],
  },
  {
    id: 'icims-principal',
    company: 'iCIMS',
    role: 'Principal Software Engineer',
    period: 'Mar 2024 — Oct 2025',
    year: '2024',
    blurb:
      'Led the AI chatbot and agentic workflow strategy, mentored onshore and offshore engineers, and built the internal platform support and directors lived in.',
    highlights: [
      'Production RAG on AWS Bedrock + OpenSearch, grounded in 1,000+ documents, resolving 95% of inbound support queries without escalation.',
      'Internal admin platform joining MongoDB and every product integration on a shared account ID, so anyone from support to directors could view and update any customer.',
      'End-to-end Claude API workflows with dynamic retrieval and real-time knowledge refresh; a WCAG AA React assistant that answers in under 2 seconds.',
    ],
    tags: ['RAG', 'Bedrock', 'OpenSearch', 'React', 'MongoDB'],
  },
  {
    id: 'icims-senior',
    company: 'iCIMS',
    role: 'Senior Software Engineer',
    period: 'Feb 2022 — Mar 2024',
    year: '2022',
    blurb: 'Rebuilt the core product’s frontend and made its data layer fast.',
    highlights: [
      'Led the AngularJS → React migration of the primary web app: faster, more accessible, localized and more secure.',
      'Cut query times 5× through indexing strategy and SQL query-plan optimization.',
      'Integrated Claude API RAG workflows into the core product, grounded in customer data, under 3 seconds.',
    ],
    tags: ['React', 'AngularJS', 'SQL', 'Claude API'],
  },
  {
    id: 'icims-swe',
    company: 'iCIMS',
    role: 'Software Engineer',
    period: 'Feb 2020 — Feb 2022',
    year: '2020',
    blurb: 'Automation and quality at scale.',
    highlights: [
      'Python automation for KPI and success-metric evaluation, driving ~$112,000/month in cost reduction.',
      'Organized and led large-scale QA testing that caught 200+ bugs before release.',
    ],
    tags: ['Python', 'Pandas', 'QA'],
  },
  {
    id: 'textrecruit',
    company: 'TextRecruit',
    role: 'Software Engineer (from Technical Support)',
    period: 'Oct 2018 — Feb 2020',
    year: '2018',
    blurb: 'Where it started: support desk to engineering in under a year.',
    highlights: [
      'Curated training data for proprietary AI/ML models, improving intent-classification accuracy by 40%.',
      'Troubleshot, debugged and enhanced production systems after starting in Technical Support.',
    ],
    tags: ['NLP', 'Intent classification', 'Node'],
  },
];

export const projects = [
  {
    id: 'resume-runner',
    index: '01',
    name: 'Resume Runner',
    kicker: 'Autonomous job-application agent',
    description:
      'Finds jobs, scores how well each one fits your resume with Gemini, then fills in and submits the application in your own Chrome: uploads the resume, answers screening questions, clicks submit. A local dashboard shows what it applied to, what got stuck and who wrote back. Setup reads your resume and proposes a whole search plan.',
    stack: ['Python', 'Gemini', 'Playwright', 'FastAPI', 'MongoDB', 'Typer'],
    metric: { value: '0', label: 'clicks after “Start applying”' },
    visual: 'swarm',
    hue: 48,
    links: [],
  },
  {
    id: 'instructo',
    index: '02',
    name: 'Instructo',
    kicker: 'Voice-first instruction assistant',
    description:
      'Smart instructions that answer back. A Flutter app with realtime voice and a RAG backend using hybrid semantic + keyword search. Measured with a LangSmith evaluation framework: dual-judge LLM scoring, human-in-the-loop validation and deterministic hallucination tests.',
    stack: ['Flutter', 'FastAPI', 'MongoDB', 'Redis', 'OpenAI', 'LangSmith', 'Kubernetes'],
    metric: { value: '90%+', label: 'answer accuracy, under 3 s' },
    visual: 'wave',
    hue: 190,
    links: [],
  },
  {
    id: 'claude-workflow',
    index: '03',
    name: 'Claude Workflow',
    kicker: 'An AI engineering team in a repo',
    description:
      'A personal Claude Code harness that takes any task from idea → design → implement → review → release. Specialist subagents, hooks, human approval gates and git-worktree isolation, with features that span multiple repositories and coordinated PRs.',
    stack: ['Claude Code', 'Subagents', 'Hooks', 'Bash', 'Git worktrees', 'GitHub'],
    metric: { value: '5', label: 'gated stages, idea to release' },
    visual: 'graph',
    hue: 268,
    links: [],
  },
  {
    id: 'reference-finder',
    index: '04',
    name: 'Reference Finder',
    kicker: 'Retrieval that refuses to hallucinate',
    description:
      'Type a topic, get back verbatim quotes with file and page citations drawn only from your documents. Quotes that do not appear in the source are rejected. Ambiguous topics trigger clarifying questions, retrieved passages are treated as untrusted data, and an authenticated API lets other apps use it.',
    stack: ['Python', 'Flask', 'OpenAI', 'Embeddings', 'React', 'Render'],
    metric: { value: '0', label: 'unverified quotes returned' },
    visual: 'rings',
    hue: 330,
    links: [],
  },
  {
    id: 'highlight-extractor',
    index: '05',
    name: 'Highlight Extractor',
    kicker: 'Sports highlights, zero editing',
    description:
      'A microservice pipeline that detects highlights with YOLOv8, trims 10-second pre-roll clips with FFmpeg and auto-assembles a share-ready reel, all coordinated through RabbitMQ and delivered in minutes.',
    stack: ['Python', 'FastAPI', 'YOLOv8', 'OpenCV', 'FFmpeg', 'RabbitMQ', 'MinIO', 'Docker'],
    metric: { value: 'min', label: 'from raw footage to reel' },
    visual: 'scan',
    hue: 140,
    links: [{ label: 'GitHub', href: 'https://github.com/Emanafi/highlight-extractor' }],
  },
  {
    id: 'conference-chatbot',
    index: '06',
    name: 'Conference Q&A',
    kicker: 'RAG assistant with a zero-touch pipeline',
    description:
      'A GPT-powered attendee assistant for speakers, schedule and logistics. Its knowledge base refreshes itself from a linked Google Sheet, with fallback logic for ambiguous questions, streaming replies and multilingual support.',
    stack: ['React', 'TypeScript', 'Flask', 'OpenAI', 'Google Sheets API', 'Docker'],
    metric: { value: '<2s', label: 'answer latency' },
    visual: 'orbit',
    hue: 18,
    links: [],
  },
];

export const skills = [
  { group: 'AI', color: '#d4ff3a', items: ['Claude', 'AWS Bedrock', 'RAG', 'MCP', 'Agent tool design', 'Structured outputs', 'LLM evaluation', 'Claude Code', 'LangChain', 'Prompt engineering', 'Gemini', 'OpenAI'] },
  { group: 'Data', color: '#5ef2ff', items: ['PostgreSQL', 'MongoDB', 'OpenSearch', 'Redis', 'SQS pipelines', 'Query-plan optimization', 'Pandas', 'Snowflake', 'Airflow', 'Spark', 'Grafana', 'Looker'] },
  { group: 'Platform', color: '#a98bff', items: ['React', 'TypeScript', 'Next.js', 'Java 21', 'Spring Boot', 'Python', 'FastAPI', 'AWS EKS', 'Terraform', 'Kubernetes', 'Docker', 'Sentry'] },
  { group: 'Trust', color: '#ff6ad5', items: ['SOC 2 logging', 'ISO 27001', 'S3 Object Lock', 'PII anonymization', 'RBAC', 'Tenant isolation', 'WCAG AA', 'OAuth 2.1'] },
];

export const marquee = [
  'AGENTS', 'RAG', 'MCP', 'STRUCTURED OUTPUTS', 'BEDROCK', 'PIPELINES', 'EVALS', 'SOC 2', 'REACT', 'SPRING BOOT', 'OPENSEARCH', 'APPROVAL GATES',
];

// Knowledge base for the on-page "ask my agent" terminal.
// Retrieval is a tiny keyword scorer that runs in the browser — no API calls.
export const knowledge = [
  { id: 'bio', title: 'who is Elpi Manafi', keys: 'bio biography background overview introduction introduce', text: profile.bio },
  { id: 'now', title: 'current role', keys: 'now current job work today stealth startup company where role present doing', text: 'Right now Elpi is a Senior Full-Stack AI Engineer at a stealth AI startup (since December 2025), building the AI layer of an enterprise workforce-messaging platform across SMS, RCS, WhatsApp, email and Slack.' },
  { id: 'agent', title: 'analytics agent', keys: 'agent agents tools bedrock claude analytics operations approval writes', text: 'He shipped an analytics and operations agent with 31 tools on AWS Bedrock (Claude). Read tools hit a read-only datasource under a hard statement timeout, and every customer-affecting write is an approval-gated proposal.' },
  { id: 'pipeline', title: 'enrichment pipeline', keys: 'pipeline enrichment structured output llm passes schema validation sentiment intent entities', text: 'He designed a per-message enrichment pipeline that collapsed four LLM passes into a single structured-output call, emitting intent, mood, sentiment, 12 canonical entities and 10 topics, guarded by two-layer schema validation and a self-healing repair re-prompt.' },
  { id: 'anomaly', title: 'anomaly detection', keys: 'anomaly detection alerts campaign pause deterministic', text: 'He built an anomaly-detection agent across five anomaly classes. A deterministic builder, not the model, produces the alert facts, which drive an approval-gated loop that can pause, cancel or resume live campaign sends.' },
  { id: 'rag', title: 'RAG at iCIMS', keys: 'rag retrieval opensearch vector support 95 documents icims chatbot', text: 'At iCIMS he architected a production RAG system on AWS Bedrock with an OpenSearch vector store, grounded in 1,000+ documents, which resolved 95% of the support org’s inbound queries without human escalation.' },
  { id: 'mcp', title: 'MCP server', keys: 'mcp model context protocol server oauth java spring', text: 'He built an MCP server in Java / Spring Boot with 17 tools behind OAuth 2.1, and stood up RAG on OpenSearch Serverless.' },
  { id: 'security', title: 'compliance', keys: 'security soc2 soc compliance audit pii rbac privacy iso governance', text: 'He implemented SOC 2 activity logging with 7-year immutable retention on S3 Object Lock, per-tenant indexes with three-tier RBAC, and PII anonymization of untrusted user text.' },
  { id: 'icims', title: 'iCIMS career', keys: 'icims principal senior career history promoted years', text: 'He spent 5.5 years at iCIMS (2020–2025), rising from Software Engineer to Senior to Principal. Highlights: $112K/month saved through KPI automation, 5× faster queries, and leading the AngularJS → React migration.' },
  { id: 'frontend', title: 'frontend', keys: 'frontend react typescript angular migration ui accessibility wcag', text: 'On the frontend he led the AngularJS → React migration of iCIMS’s primary app and built a WCAG AA React / TypeScript assistant UI that responds in under 2 seconds.' },
  { id: 'start', title: 'origin', keys: 'start began textrecruit first support general assembly education school bootcamp', text: 'He started at TextRecruit in technical support in 2018, curated training data that improved intent classification 40%, and was promoted to engineer. Education: General Assembly SF, Web Development Immersive (2018).' },
  { id: 'projects', title: 'side projects', keys: 'projects side build built resume runner instructo reference finder highlight workflow', text: 'Recent builds: Resume Runner (an agent that finds jobs and submits applications in your own Chrome), Instructo (voice-first instructions with RAG and LangSmith evals), Claude Workflow (a gated multi-agent dev harness), Reference Finder (citations-only retrieval) and Highlight Extractor (YOLOv8 sports reels).' },
  { id: 'stack', title: 'stack', keys: 'stack skills languages tech technologies tools java python', text: 'Languages: Java 21, Python, SQL, TypeScript, JavaScript. Platform: React, Spring Boot, FastAPI, AWS (EKS, RDS, S3), Terraform, Kubernetes, Docker. AI: Claude via Bedrock and API, agent tool design, RAG, MCP, LLM evaluation.' },
  { id: 'contact', title: 'contact', keys: 'contact email hire reach phone linkedin github talk available domain url portfolio', text: 'Reach him at elpi.manafi@gmail.com, on LinkedIn at linkedin.com/in/elpimanafi, or on GitHub at github.com/emanafi. This portfolio lives at elpimanafi.fyi. He’s based in San Jose, CA.' },
  { id: 'fun', title: 'about this site', keys: 'site website built how three gsap secret easter egg konami', text: 'This site is React + Three.js + GSAP. The particle field is about 40k points morphing on the GPU as you scroll. Try ⌘K, or the Konami code.' },
];
