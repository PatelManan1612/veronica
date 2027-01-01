export const skills = [
  {
    id: "plan-engineering-work",
    name: "Engineering planning",
    category: "Strategy",
    summary: "Turn a new idea or existing feature into requirements, milestones, risks and acceptance criteria.",
    description: "Plans and coordinates software engineering work from requirements through repository inspection, scope definition, milestones, risk analysis, acceptance criteria, and verification. Use when starting a project, planning a feature, investigating a bug, preparing a migration, decomposing a complex task, or deciding how an AI coding agent should execute repository work.",
    rules: ["MASTER.md", "rules/AI-AGENT-WORKFLOW.md", "rules/SYSTEM-DESIGN.md"],
    example: '"Plan how to add CSV export to our dashboard, then break it into milestones with acceptance criteria."',
  },
  {
    id: "design-user-interfaces",
    name: "Interface design",
    category: "Design",
    summary: "Shape user flows, accessible screens, interaction states and responsive behavior.",
    description: "Designs, evaluates, and improves user interfaces across web, mobile, desktop, and other interactive platforms. Use when creating screens, mapping user flows, redesigning interfaces, defining interaction states, improving responsive behavior, building design systems, or reviewing usability and accessibility.",
    rules: ["MASTER.md", "rules/UI-DESIGN.md", "rules/FRONTEND.md"],
    example: '"Redesign the checkout address form with clear states and keyboard/accessibility support."',
  },
  {
    id: "build-frontend",
    name: "Frontend development",
    category: "Build",
    summary: "Build coherent routes, components, client-side state and browser integrations.",
    description: "Designs, implements, and modifies frontend applications, UI components, pages, client-side behavior, routing, forms, state management, data fetching, and browser or client-platform integrations. Use when building frontend features, fixing UI defects, or changing existing client-side behavior.",
    rules: ["MASTER.md", "rules/FRONTEND.md", "rules/UI-DESIGN.md", "rules/PERFORMANCE.md"],
    example: '"Implement a responsive filter panel for our reports page with loading, empty and error states."',
  },
  {
    id: "build-backend",
    name: "Backend development",
    category: "Build",
    summary: "Implement server workflows with clear inputs, persistence and failure handling.",
    description: "Designs, implements, tests, and modifies server-side functionality across programming languages, frameworks, databases, APIs, business workflows, integrations, messaging systems, and background processing. Use when building backend features, changing existing server behavior, designing server architecture, implementing persistence, or investigating backend implementation requirements.",
    rules: ["MASTER.md", "rules/BACKEND.md", "rules/API-DESIGN.md", "rules/SECURITY.md"],
    example: '"Implement a background job that syncs orders from our payment provider and is safe to retry."',
  },
  {
    id: "design-api-contracts",
    name: "API contracts",
    category: "Build",
    summary: "Define service interfaces, schemas, errors and compatibility expectations.",
    description: "Designs, documents, implements, and evolves API contracts across HTTP, REST, GraphQL, gRPC, RPC, webhooks, and event-driven systems. Use when creating endpoints, defining schemas, changing request or response structures, establishing pagination or error conventions, implementing idempotency, or planning API compatibility and versioning.",
    rules: ["MASTER.md", "rules/API-DESIGN.md", "rules/SECURITY.md"],
    example: '"Design a paginated GET /v1/orders endpoint with backward-compatible error responses."',
  },
  {
    id: "model-data",
    name: "Data modeling",
    category: "Build",
    summary: "Model entities, queries, constraints and safe changes to existing data structures.",
    description: "Designs and maintains persistent data models across relational, document, key-value, graph, time-series, and other database systems. Use when creating or changing schemas, modeling domain entities, designing queries and indexes, implementing migrations, resolving data-integrity issues, or improving database performance and reliability.",
    rules: ["MASTER.md", "rules/DATABASE.md", "rules/SYSTEM-DESIGN.md", "rules/SECURITY.md"],
    example: '"Model a multi-tenant invoices schema and plan a zero-downtime migration."',
  },
  {
    id: "design-system-architecture",
    name: "System architecture",
    category: "Strategy",
    summary: "Compare structures, boundaries and deployment tradeoffs, and record decisions.",
    description: "Designs, evaluates, and evolves software architecture, system boundaries, component responsibilities, data ownership, communication patterns, deployment structures, and architectural tradeoffs. Use for new system design, architecture reviews, ADRs, scalability and reliability planning, technology evaluations, or structural changes to existing systems.",
    rules: ["MASTER.md", "rules/SYSTEM-DESIGN.md", "rules/PERFORMANCE.md", "rules/DEVOPS.md"],
    example: '"Evaluate a queue-based design for order processing and document the decision in an ADR."',
  },
  {
    id: "design-tests",
    name: "Test design",
    category: "Quality",
    summary: "Plan meaningful behavioral tests, regression coverage and CI verification.",
    description: "Plans, designs, implements, and evaluates behavior-focused tests, regression coverage, integration verification, and CI test strategies. Use when adding features, fixing defects, reviewing test coverage, investigating flaky tests, or establishing verification requirements across frontend, backend, APIs, databases, mobile applications, and distributed systems.",
    rules: ["MASTER.md", "rules/TESTING.md", "rules/AI-AGENT-WORKFLOW.md"],
    example: '"Design tests for our new refund flow, including duplicate requests and failure cases."',
  },
  {
    id: "analyze-performance",
    name: "Performance analysis",
    category: "Quality",
    summary: "Measure a baseline, profile bottlenecks and evaluate targeted improvements.",
    description: "Investigates, measures, profiles, and improves application performance across frontend, backend, databases, mobile applications, infrastructure, and distributed systems. Use when addressing slow execution, latency, throughput, rendering problems, Core Web Vitals, memory growth, CPU usage, inefficient queries, scalability, resource consumption, or performance regressions in any programming language or technology stack.",
    rules: ["MASTER.md", "rules/PERFORMANCE.md", "rules/FRONTEND.md"],
    example: '"Our reports page has poor LCP on mobile. Find the bottleneck and fix it without breaking layout."',
  },
  {
    id: "prepare-delivery",
    name: "Delivery preparation",
    category: "Delivery",
    summary: "Prepare reproducible builds, CI/CD, deployments, rollback and operational readiness.",
    description: "Plans, implements, and verifies software delivery workflows, CI/CD pipelines, reproducible builds, infrastructure configuration, environment management, deployments, releases, rollback, monitoring, and operational readiness. Use when setting up CI, preparing production releases, configuring cloud or self-hosted infrastructure, automating deployments, or improving software operations.",
    rules: ["MASTER.md", "rules/DEVOPS.md", "rules/SECURITY.md", "rules/DOCUMENTATION.md"],
    example: '"Prepare our CI and release plan for a schema change that must not cause downtime."',
  },
  {
    id: "write-technical-docs",
    name: "Technical documentation",
    category: "Delivery",
    summary: "Create accurate READMEs, API references, ADRs, runbooks and developer guides.",
    description: "Creates, reviews, and maintains accurate technical documentation, including READMEs, API references, architecture documents, ADRs, runbooks, onboarding guides, changelogs, and developer workflows. Use when documenting or explaining software behavior, setup, integrations, technical decisions, or operational procedures.",
    rules: ["MASTER.md", "rules/DOCUMENTATION.md", "rules/AI-AGENT-WORKFLOW.md"],
    example: '"Write a runbook and API reference for the webhook endpoints we just shipped."',
  },
] as const;

export type Skill = (typeof skills)[number];

export type Update = {
  slug: string;
  label: string;
  version?: string;
  title: string;
  summary: string;
  sections: readonly string[];
};

export const updates: readonly [Update, ...Update[]] = [
  {
    slug: "engineering-skills-enhancement",
    label: "Release",
    version: "v1.1.0",
    title: "Expanded skills, rule bindings and a usage manual",
    summary: "All 11 engineering skills and their rulebook files now follow a consistent, researched format with explicit rule bindings, worked examples and a new website manual.",
    sections: [
      "Every skill now provides a structured objective, step-by-step workflow, worked example and further reading, with explicit Required rules linking it to specific rulebook files. The rulebook files were expanded with checklists, boundaries and project-stage guidance.",
      "Skills are served through the official MCP Skills extension (skills/list, skills/get and skill:// resources with SHA-256 digests), and remain readable by any MCP client through the classic tools and resources.",
      "The website adds a usage manual covering every route, the MCP surface, a step-by-step workflow and six real project scenarios, plus individual skill detail pages with a distinct hologram for each skill.",
      "Build configuration was tightened for a pinned Node major, approved install scripts and clean Vercel deployment logs.",
    ],
  },
  {
    slug: "veronica-1-0",
    label: "Release",
    version: "v1.0.0",
    title: "The first VERONICA release",
    summary: "A modular MCP server bringing engineering rules and reusable skills into your AI workflow.",
    sections: [
      "Explore the Engineering Rulebook through MCP tools and resources, with guidance for planning and implementation.",
      "Discover 11 reusable engineering skills covering planning, design, development, testing, delivery and documentation.",
      "Connect your agent to the hosted MCP server over HTTP using the connection guide.",
    ],
  },
];
