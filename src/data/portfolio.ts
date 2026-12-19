export type CaseStudy = {
  id: string;
  index: string;
  title: string;
  category: "Deployment" | "Production Support" | "Release Governance" | "AI & Automation";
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
  /**
   * ──────────────────────────────────────────────────────────
   * PRIVACY & DEMO CONFIGURATION
   * This entire portfolio is intentionally anonymized.
   * No real name, company names, client names, email, or phone
   * number are hardcoded. Update these fields whenever you are
   * ready to publish live.
   * ──────────────────────────────────────────────────────────
   */
  identity: {
    brandMark: "SE",
    brandLabel: "CORE SYSTEMS",
    displayName: "Systems Engineer",
    roleTitle: "Banking IT Infrastructure & Production Support Specialist",
    availabilityLabel: "Available for Remote · Contract · Full-Time",
    isAvailable: true,
    location: "India · Remote Worldwide",
    headlineStart: "Keeping mission-critical",
    headlineAccent: "banking systems",
    headlineEnd: "calm under pressure.",
    subheadline:
      "5+ years across Tier-1 MNC environments delivering Finacle core banking deployments, SLA-driven L1/L2 production support, zero-defect releases, and AI-assisted IT operations.",
    /**
     * Drop your photo into `public/profile.jpg` and set this to `"/profile.jpg"`.
     * Leave as `null` to display the minimalist confidential monogram visual.
     */
    profileImage: null as string | null,
    profileImageAlt: "Editorial portrait of Systems Engineer",
  },

  contact: {
    /**
     * Replace with your real WhatsApp number including country code (digits only, no + or spaces).
     * Example for India: "919876543210"
     */
    whatsappNumber: "910000000000",
    isDemoNumber: true,
    defaultWhatsAppMessage:
      "Hi! I reviewed your portfolio and would like to connect regarding a remote / enterprise IT opportunity.",
    /** Replace with your public contact email when ready to publish live. */
    email: "contact@example.com",
    showEmailPublicly: true,
    responseTime: "Typically replies within 2–4 hours",
    engagementTypes: [
      "Full-Time Role",
      "Contract / Consulting",
      "Remote Production Support",
      "Quick Introduction",
    ],
  },

  metrics: [
    { value: "5+", label: "Years MNC Experience", detail: "Enterprise & banking IT" },
    { value: "99.9%", label: "Uptime Mindset", detail: "Proactive monitoring & triage" },
    { value: "L1 / L2", label: "Production Support", detail: "End-to-end SLA governance" },
    { value: "0", label: "Unplanned Rollbacks", detail: "Structured release readiness" },
  ],

  caseStudies: [
    {
      id: "core-banking-deployment",
      index: "01",
      title: "Finacle Core Banking Deployment & Patch Modernization",
      category: "Deployment",
      domain: "Tier-1 Banking Enterprise (Confidential)",
      year: "Enterprise Program",
      summary:
        "Orchestrated multi-module Finacle deployments, critical patches, and version upgrades across UAT and high-availability production environments.",
      metrics: [
        { label: "Rollout Quality", value: "Zero-Defect" },
        { label: "Environments", value: "UAT + Prod" },
        { label: "Delivery", value: "Runbook-Led" },
      ],
      problem:
        "Core banking modules require strict change windows where even minor configuration drift or missed dependencies can disrupt live financial operations and customer transactions.",
      approach: [
        "Built pre-deployment validation checklists and environment parity audits between UAT and Production.",
        "Coordinated tightly across development, infrastructure, database, and QA teams during scheduled release windows.",
        "Authored deterministic rollback plans and step-by-step deployment runbooks to eliminate ambiguity during high-pressure cutovers.",
        "Performed structured post-deployment sanity checks and log verification before handing environments back to operations.",
      ],
      outcome:
        "Delivered seamless multi-module rollouts and version upgrades with minimal downtime, high stakeholder confidence, and repeatable SOPs adopted for subsequent release cycles.",
      stack: ["Finacle Core Banking", "UNIX / Linux", "Release Management", "Rollback Planning", "Runbooks & SOPs"],
    },
    {
      id: "sla-incident-command",
      index: "02",
      title: "SLA-Driven L1/L2 Production Support & Incident Lifecycle",
      category: "Production Support",
      domain: "24×7 Mission-Critical Operations",
      year: "Ongoing Practice",
      summary:
        "Owned end-to-end incident management — from rapid alert triage and root-cause log analysis to stakeholder communication and preventive closure.",
      metrics: [
        { label: "Support Tier", value: "L1 / L2" },
        { label: "SLA Focus", value: "Strict Compliance" },
        { label: "Comms", value: "Client-Facing" },
      ],
      problem:
        "High-volume enterprise environments generate cascading alerts and complex ticket queues where slow triage or unclear communication quickly risks SLA breaches.",
      approach: [
        "Triaged production tickets rapidly using log correlation, system health checks, and structured severity classification.",
        "Executed clear escalation paths across cross-functional engineering squads when incidents required deeper L3 investigation.",
        "Led client status calls and executive updates with realistic ETAs, impact summaries, and crisp post-incident documentation.",
        "Maintained living knowledge base notes to turn recurring incidents into faster first-contact resolutions.",
      ],
      outcome:
        "Consistently upheld strict SLA commitments while minimizing production impact and building strong trust with enterprise stakeholders.",
      stack: ["Incident Management", "Ticketing Systems", "Log Analysis", "System Monitoring", "ITIL Concepts"],
    },
    {
      id: "change-governance-sop",
      index: "03",
      title: "Change Management Governance & Zero-Downtime Readiness",
      category: "Release Governance",
      domain: "Confidential MNC Infrastructure",
      year: "Operational Excellence",
      summary:
        "Standardized release documentation, change approvals, and cross-team handoffs to convert ad-hoc production changes into predictable delivery.",
      metrics: [
        { label: "Recognition", value: "Best Team Award" },
        { label: "Documentation", value: "End-to-End SOPs" },
        { label: "Alignment", value: "Dev · QA · Infra" },
      ],
      problem:
        "Fast-moving patch cycles across distributed banking teams often suffer from tribal knowledge, inconsistent handoff notes, and delayed post-release audits.",
      approach: [
        "Designed reusable project delivery templates covering impact assessment, execution sequencing, and back-out validation.",
        "Facilitated pre-change readiness reviews aligning infrastructure leads, application owners, and testing stakeholders.",
        "Created structured knowledge-transfer packs enabling new engineers to execute routine operations safely from week one.",
      ],
      outcome:
        "Recognized with a Best Team Award for excellence in Operations and Deployment — elevating delivery consistency and reducing onboarding friction across the team.",
      stack: ["Change Management", "SLA Governance", "Technical Documentation", "Git", "Stakeholder Comms"],
    },
    {
      id: "ai-assisted-it-ops",
      index: "04",
      title: "AI-Assisted IT Operations & Documentation Workflows",
      category: "AI & Automation",
      domain: "Modern Remote Operations",
      year: "Next-Gen Practice",
      summary:
        "Applied structured prompt engineering and AI-assisted workflows to accelerate SOP authoring, incident reporting, and root-cause summaries.",
      metrics: [
        { label: "Workflow", value: "AI-Augmented" },
        { label: "Focus", value: "Speed + Clarity" },
        { label: "Mode", value: "Remote-First" },
      ],
      problem:
        "Post-incident reports, shift handovers, and runbook updates consume hours of senior engineering time when drafted manually from raw logs and ticket threads.",
      approach: [
        "Built repeatable prompt templates for converting anonymized incident timelines into crisp stakeholder-ready summaries.",
        "Streamlined runbook formatting, troubleshooting checklists, and release documentation while keeping strict human-in-the-loop review.",
        "Explored cloud fundamentals and modern remote-support tooling to pair traditional enterprise discipline with cloud-era agility.",
      ],
      outcome:
        "Significantly cut documentation overhead while improving clarity, consistency, and executive readability across operational reports.",
      stack: ["Prompt Engineering", "AI-Assisted Documentation", "Microsoft Copilot", "Cloud Fundamentals", "Remote Ops"],
    },
  ] as CaseStudy[],

  capabilities: [
    {
      id: "core-banking",
      index: "01",
      title: "Core Banking Platforms",
      description: "Production stewardship for regulated, high-availability financial software.",
      items: [
        "Finacle Core Banking Deployment",
        "UAT & Production Upgrades",
        "Patch Management & Cutovers",
        "Multi-Module Rollout Support",
        "Banking Application Operations",
      ],
    },
    {
      id: "production-support",
      index: "02",
      title: "Incident & Production Support",
      description: "Calm, methodical L1/L2 troubleshooting built around strict SLAs.",
      items: [
        "L1 / L2 Technical Support",
        "End-to-End Incident Lifecycle",
        "Log Analysis & Health Monitoring",
        "Escalation & Client Communication",
        "ITIL-Aligned Practices",
      ],
    },
    {
      id: "delivery-governance",
      index: "03",
      title: "Release & Project Delivery",
      description: "Predictable rollouts with clear ownership, rollback safety, and SOPs.",
      items: [
        "Change & Release Management",
        "Deployment Planning & Sequencing",
        "Rollback Validation Procedures",
        "Runbooks & Knowledge Transfer",
        "Cross-Functional Coordination",
      ],
    },
    {
      id: "infrastructure-ai",
      index: "04",
      title: "Systems, Remote & AI Ops",
      description: "Reliable enterprise tooling enhanced with modern cloud and AI workflows.",
      items: [
        "UNIX / Linux (Basic Admin)",
        "Windows & Remote Desktop Support",
        "Ticketing Systems & Git",
        "ChatGPT / Claude Prompt Workflows",
        "Microsoft Copilot Reporting",
      ],
    },
  ] as CapabilityGroup[],

  experience: [
    {
      period: "5+ Years Total",
      role: "Senior Systems Engineer & IT Support Specialist",
      organization: "Leading Tier-1 Global MNCs (Confidential)",
      engagement: "Core Banking & Enterprise IT Infrastructure",
      highlights: [
        "Over 5 years of combined enterprise experience supporting mission-critical banking infrastructure, application deployments, and production operations (company & client names intentionally kept confidential).",
        "Managed end-to-end Finacle core banking deployments, patches, and upgrades across UAT and live production environments with rigorous rollback readiness.",
        "Led L1/L2 incident resolution, ticketing lifecycle management, system health monitoring, and proactive log analysis under strict SLA commitments.",
        "Partnered directly with client stakeholders, QA, development, and infrastructure teams to coordinate high-stakes releases and executive incident updates.",
        "Authored deployment runbooks, delivery documentation, and support SOPs — earning a Best Team Award for excellence in Operations and Deployment.",
      ],
    },
  ] as ExperienceItem[],

  education: {
    degree: "Bachelor of Engineering (B.E.) — Computer Engineering",
    region: "Maharashtra, India",
  },

  award: {
    title: "Best Team Award",
    subtitle: "Excellence in Operations & Deployment",
    description:
      "Recognized for outstanding project delivery performance, calm execution during critical banking deployments, and high-reliability production support.",
  },

  certifications: [
    {
      name: "AWS Cloud Practitioner",
      issuer: "Amazon Web Services",
      status: "In Progress",
    },
    {
      name: "ITIL v4 Foundation",
      issuer: "Axelos",
      status: "Planned",
    },
    {
      name: "Microsoft Azure Fundamentals (AZ-900)",
      issuer: "Microsoft",
      status: "Planned",
    },
  ],

  mentorship: {
    title: "Technical Workshops & Community Mentorship",
    description:
      "Facilitated coding workshops and technical seminars for students and community groups — breaking down complex engineering and IT operations concepts into clear, practical guidance.",
  },

  workingPrinciples: [
    {
      label: "01",
      title: "Calm in Critical Windows",
      text: "Production incidents demand structured triage, not guesswork. Clear communication and checklists turn pressure into predictable recovery.",
    },
    {
      label: "02",
      title: "Document Everything Once",
      text: "Good runbooks and SOPs outlast individuals. Every deployment and resolved incident should leave the team sharper than before.",
    },
    {
      label: "03",
      title: "Remote-First Accountability",
      text: "Async clarity, proactive status updates, and reliable ownership across time zones — built for modern distributed engineering teams.",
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
