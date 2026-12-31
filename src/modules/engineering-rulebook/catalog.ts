export const catalog = [
  {
    path: "MASTER.md",
    category: "core",
    topics: "principles standards engineering",
  },
  {
    path: "AGENTS.md",
    category: "core",
    topics: "agent instructions workflow",
  },
  { path: "README.md", category: "core", topics: "overview setup usage" },
  {
    path: "rules/UI-DESIGN.md",
    category: "design",
    topics: "ui visual layout responsive accessibility styling",
  },
  {
    path: "rules/FRONTEND.md",
    category: "frontend",
    topics: "react components browser state routing",
  },
  {
    path: "rules/BACKEND.md",
    category: "backend",
    topics: "services business logic jobs integration",
  },
  {
    path: "rules/API-DESIGN.md",
    category: "api",
    topics: "rest graphql endpoints contracts webhooks",
  },
  {
    path: "rules/DATABASE.md",
    category: "database",
    topics: "sql data models migrations storage",
  },
  {
    path: "rules/SYSTEM-DESIGN.md",
    category: "architecture",
    topics: "architecture scalability distributed systems",
  },
  { path: "rules/SECURITY.md", category: "security", topics: "security" },
  {
    path: "rules/TESTING.md",
    category: "testing",
    topics: "unit integration regression tests e2e",
  },
  {
    path: "rules/PERFORMANCE.md",
    category: "performance",
    topics: "latency profiling memory rendering speed",
  },
  {
    path: "rules/DEVOPS.md",
    category: "devops",
    topics: "deployment cloud containers ci cd",
  },
  {
    path: "rules/DOCUMENTATION.md",
    category: "documentation",
    topics: "readme docs changelog",
  },
  {
    path: "rules/AI-AGENT-WORKFLOW.md",
    category: "workflow",
    topics: "agent planning handoff workflow",
  },
  {
    path: "rules/SKILL-RULE-BINDINGS.md",
    category: "workflow",
    topics: "skills bindings mapping plan-engineering-work design-user-interfaces build-frontend build-backend design-api-contracts model-data design-system-architecture design-tests analyze-performance prepare-delivery write-technical-docs",
  },
  {
    path: "templates/PROJECT.template.md",
    category: "template",
    topics: "project context template",
  },
  {
    path: "templates/TASK-PROMPT.template.md",
    category: "template",
    topics: "task prompt template",
  },
  {
    path: "templates/CLAUDE.template.md",
    category: "template",
    topics: "claude template",
  },
  {
    path: "templates/copilot-instructions.template.md",
    category: "template",
    topics: "copilot template",
  },
] as const;

export type RuleEntry = (typeof catalog)[number];
