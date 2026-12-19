export type CaseStudy = {
  id: string;
  index: string;
  title: string;
  category: "AI Agents" | "Banking" | "Logistics" | "E-Commerce";
  domain: string;
  year: string;
  summary: string;
  metrics: { label: string; value: string }[];
  problem: string;
  approach: string[];
  outcome: string;
  stack: string[];
};

export type CapabilityGroup = {
  id: string;
  index: string;
  title: string;
  description: string;
  items: string[];
};

export type ExperienceItem = {
  period: string;
  role: string;
  organization: string;
  engagement: string;
  highlights: string[];
};

export const PORTFOLIO_CONFIG = {
  identity: {
    brandMark: "ST",
    brandLabel: "SANDESH TAPASE",
    displayName: "Sandesh Tapase",
    roleTitle: "Software Engineer & AI Agent Developer",
    availabilityLabel: "Available · AI Agents · Startups · Remote",
    isAvailable: true,
    location: "India · Building Worldwide",
    headlineStart: "Engineering high-scale",
    headlineAccent: "software & AI agents",
    headlineEnd: "that actually ship.",
    subheadline:
      "5+ years building production software, autonomous AI agent workflows, and scalable full-stack platforms across Banking, Logistics, E-Commerce, and high-growth Startups.",
    profileImage: "/profile.jpg" as string | null,
    profileImageAlt: "Sandesh Tapase — Software Engineer & AI Agent Developer",
  },

  contact: {
    whatsappNumber: "919834612922",
    displayPhone: "+91 98346 12922",
    isDemoNumber: false,
    defaultWhatsAppMessage:
      "Hi Sandesh! I came across your portfolio and would love to discuss a software / AI agent project or opportunity.",
    responseTime: "Direct WhatsApp · Usually replies within a few hours",
    engagementTypes: [
      "AI Agent / Automation Build",
      "Full-Stack Product / Startup MVP",
      "Senior Software Role",
      "Architecture Consultation",
    ],
  },

  metrics: [
    { value: "5+", label: "Years Experience", detail: "Enterprise & startup scale" },
    { value: "4", label: "Core Verticals", detail: "Banking · Logistics · E-Comm · AI" },
    { value: "AI", label: "Agent Systems", detail: "Tool-calling, RAG & orchestration" },
    { value: "99.9%", label: "Production Rigor", detail: "Resilient, zero-defect releases" },
  ],

  caseStudies: [
    {
      id: "multi-agent-orchestration",
      index: "01",
      title: "Autonomous Multi-Agent Workflow & RAG Engine",
      category: "AI Agents",
      domain: "AI Products & Automation Startups",
      year: "Agentic Systems",
      summary:
        "Architected tool-calling AI agent pipelines that plan multi-step tasks, retrieve verified domain context via RAG, execute real API actions, and ship with human-in-the-loop guardrails.",
      metrics: [
        { label: "Architecture", value: "Multi-Agent" },
        { label: "Reliability", value: "Eval-Driven" },
        { label: "Execution", value: "Tool-Calling" },
      ],
      problem:
        "Most LLM prototypes stall in production due to hallucinations, brittle prompt chains, missing observability, and zero control over external API side effects.",
      approach: [
        "Designed stateful agent graphs with deterministic routing, structured JSON schemas, and automatic retry boundaries.",
        "Built hybrid RAG retrieval pipelines combining semantic vector search with metadata filtering for grounded answers.",
        "Integrated secure tool-calling connectors for CRM, Slack/WhatsApp, database queries, and webhook automations.",
        "Added regression evals, latency tracing, and approval checkpoints before executing high-impact mutations.",
      ],
      outcome:
        "Transformed repetitive multi-hour manual workflows into reliable, auditable AI-powered execution pipelines ready for real customer traffic.",
      stack: ["TypeScript", "Next.js", "OpenAI / Anthropic / Gemini", "RAG & Vector DB", "MCP & Tool Calling"],
    },
    {
      id: "core-banking-platform",
      index: "02",
      title: "Enterprise Core Banking Release & Automation Architecture",
      category: "Banking",
      domain: "Tier-1 Banking Enterprise (Confidential)",
      year: "FinTech Scale",
      summary:
        "Delivered resilient release automation, multi-module core banking deployments, and high-availability system engineering across regulated financial environments.",
      metrics: [
        { label: "Rollout Quality", value: "Zero-Defect" },
        { label: "Environments", value: "UAT + Prod" },
        { label: "Recognition", value: "Best Team Award" },
      ],
      problem:
        "Regulated core banking platforms demand strict change windows, airtight auditability, and zero margin for configuration drift across distributed modules.",
      approach: [
        "Standardized environment parity checks and automated pre-release validation pipelines across UAT and production clusters.",
        "Engineered deterministic cutover and rollback strategies to keep mission-critical financial services calm under pressure.",
        "Collaborated across core engineering, QA, and infrastructure teams to eliminate bottlenecks during high-stakes launches.",
        "Paired enterprise delivery discipline with AI-assisted runbooks and executive release intelligence.",
      ],
      outcome:
        "Achieved consistently reliable multi-module rollouts and earned a Best Team Award for engineering excellence and high-trust delivery.",
      stack: ["Finacle Core Banking", "Release Automation", "Linux / UNIX", "SQL & Log Analytics", "CI/CD Pipelines"],
    },
    {
      id: "logistics-dispatch-engine",
      index: "03",
      title: "Intelligent Logistics Tracking & Exception Automation",
      category: "Logistics",
      domain: "Logistics & Supply Chain Platforms",
      year: "Event-Driven",
      summary:
        "Built real-time shipment visibility workflows, event-driven webhook pipelines, and AI-powered exception routing for high-volume multi-carrier fulfillment.",
      metrics: [
        { label: "Pipeline", value: "Event-Driven" },
        { label: "Alerts", value: "Real-Time" },
        { label: "Triage", value: "AI-Assisted" },
      ],
      problem:
        "Operations teams juggling thousands of daily shipments lose hours manually chasing carrier delays, missing webhook updates, and fragmented status spreadsheets.",
      approach: [
        "Modeled unified shipment lifecycle states ingesting heterogeneous carrier webhooks into a normalized event pipeline.",
        "Built automated SLA breach prediction and instant WhatsApp/Slack alert routing for delayed or stalled consignments.",
        "Created an AI assistant layer to summarize route exceptions and draft instant customer-facing ETA updates.",
        "Designed fast operator dashboards with clean filtering, timeline drill-downs, and one-click resolution actions.",
      ],
      outcome:
        "Unified multi-carrier tracking into a single operational command layer — cutting exception response time and improving on-time visibility.",
      stack: ["Node.js", "REST & Webhooks", "PostgreSQL", "Queues & Cron", "WhatsApp Automation"],
    },
    {
      id: "ecommerce-ai-commerce",
      index: "04",
      title: "Full-Stack E-Commerce Platform & AI Shopping Assistant",
      category: "E-Commerce",
      domain: "D2C Brands & Fast-Moving Startups",
      year: "Startup Launch",
      summary:
        "Engineered high-converting Next.js storefronts, real-time inventory and checkout APIs, and conversational AI product discovery built for rapid startup iteration.",
      metrics: [
        { label: "Performance", value: "Sub-Second" },
        { label: "Discovery", value: "AI Concierge" },
        { label: "Stack", value: "Edge-Ready" },
      ],
      problem:
        "Modern D2C startups need blazing-fast storefronts that convert on mobile while answering buyer questions instantly without scaling a large manual team.",
      approach: [
        "Built SEO-optimized Next.js App Router storefronts with dynamic product rendering, clean state management, and instant checkout UX.",
        "Integrated payment gateways, real-time stock synchronization, order webhooks, and automated WhatsApp order confirmations.",
        "Embedded a conversational AI shopping concierge grounded in live catalog data to guide discovery, sizing, and cart recovery.",
        "Structured clean modular codebases enabling founders to ship new experiments and landing pages in hours, not weeks.",
      ],
      outcome:
        "Delivered sleek, mobile-first commerce experiences combining sub-second frontend craft with autonomous conversion workflows.",
      stack: ["Next.js", "React & TypeScript", "Tailwind CSS", "Stripe / Razorpay", "Conversational AI"],
    },
  ] as CaseStudy[],

  capabilities: [
    {
      id: "ai-agents",
      index: "01",
      title: "AI Agents & LLM Engineering",
      description:
        "Production-grade agentic systems designed for accuracy, tool execution, and real business ROI.",
      items: [
        "Multi-Agent Workflow Orchestration",
        "Tool Calling, Function Routing & MCP",
        "Hybrid RAG & Vector Search Pipelines",
        "Structured Outputs, Evals & Guardrails",
        "OpenAI, Anthropic, Gemini & AI SDK",
      ],
    },
    {
      id: "fullstack-engineering",
      index: "02",
      title: "Full-Stack Product Engineering",
      description:
        "Clean, scalable web platforms and APIs crafted with a sharp eye for speed and UX.",
      items: [
        "Next.js (App Router) & React 19",
        "TypeScript, Node.js & Python APIs",
        "PostgreSQL, Redis & Webhook Systems",
        "High-Craft UI & Motion Engineering",
        "WhatsApp, Payment & Third-Party APIs",
      ],
    },
    {
      id: "domain-execution",
      index: "03",
      title: "Multi-Domain Architecture",
      description:
        "Battle-tested delivery across high-stakes regulated industries and fast-paced startups.",
      items: [
        "Banking & FinTech Core Systems",
        "Logistics & Real-Time Supply Chain",
        "E-Commerce & Conversion Storefronts",
        "Zero-to-One Startup MVP Launches",
        "Workflow & Operations Automation",
      ],
    },
    {
      id: "cloud-reliability",
      index: "04",
      title: "Cloud, Scale & Release Rigor",
      description:
        "Modern deployment pipelines backed by 5+ years of enterprise reliability standards.",
      items: [
        "Vercel, AWS & Docker Deployments",
        "CI/CD & Zero-Downtime Rollouts",
        "Observability, Tracing & Performance",
        "Security-First API & Auth Design",
        "Clean Docs & Founder-Ready Handoffs",
      ],
    },
  ] as CapabilityGroup[],

  experience: [
    {
      period: "5+ Years Total",
      role: "Senior Software Engineer & AI Agent Developer",
      organization: "Global MNCs & High-Growth Startups (Confidential)",
      engagement: "Banking · Logistics · E-Commerce · AI Systems",
      highlights: [
        "5+ years of engineering experience delivering scalable software systems, automation platforms, and mission-critical rollouts across enterprise MNCs and startup environments (employer & client names kept confidential).",
        "Architected autonomous AI agent workflows, tool-calling integrations, and RAG pipelines that eliminate manual operational bottlenecks across teams.",
        "Built high-reliability systems spanning Banking core deployments, Logistics tracking & exception pipelines, and conversion-focused E-Commerce platforms.",
        "Partnered directly with founders, product leaders, and cross-functional engineering squads to ship production-ready architectures under aggressive timelines.",
        "Earned a Best Team Award for excellence in engineering execution, zero-defect deployments, and calm problem-solving at scale.",
      ],
    },
  ] as ExperienceItem[],

  education: {
    degree: "Bachelor of Engineering (B.E.) — Computer Engineering",
    region: "Maharashtra, India",
  },

  award: {
    title: "Best Team Award",
    subtitle: "Excellence in Engineering & Delivery",
    description:
      "Recognized for outstanding delivery performance, disciplined execution during critical enterprise releases, and high-trust cross-functional collaboration.",
  },

  certifications: [
    {
      name: "AWS Cloud Practitioner",
      issuer: "Amazon Web Services",
      status: "In Progress",
    },
    {
      name: "Agentic AI Systems & Production Evals",
      issuer: "Applied Engineering Track",
      status: "Active",
    },
    {
      name: "Microsoft Azure Fundamentals (AZ-900)",
      issuer: "Microsoft",
      status: "Planned",
    },
  ],

  mentorship: {
    title: "Engineering Workshops & Community Mentorship",
    description:
      "Led coding workshops and technical seminars helping students and builders turn complex software architecture and AI concepts into working products.",
  },

  workingPrinciples: [
    {
      label: "01",
      title: "Ship Systems, Not Demos",
      text: "Anyone can wire a flashy prototype. Top-1% engineering builds observable, resilient, eval-backed systems that stay fast and reliable under real load.",
    },
    {
      label: "02",
      title: "Think in Business Leverage",
      text: "Every API, agent, and UI flow should save hours, unlock revenue, or cut operational friction — across banking, logistics, e-commerce, and startups.",
    },
    {
      label: "03",
      title: "Zero-Friction Communication",
      text: "Founder-level ownership, rapid iteration loops, and direct async updates — built for high-trust global teams and fast-moving launches.",
    },
  ],
};

export function buildWhatsAppUrl(customMessage?: string): string {
  const cleanNumber = PORTFOLIO_CONFIG.contact.whatsappNumber.replace(/[^\d]/g, "");
  const message = encodeURIComponent(
    (customMessage ?? PORTFOLIO_CONFIG.contact.defaultWhatsAppMessage).trim()
  );
  return `https://wa.me/${cleanNumber}?text=${message}`;
}
