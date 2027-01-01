export const webRoutes = [
  { path: "/", purpose: "Platform introduction and latest release." },
  { path: "/skills", purpose: "Catalog of the 11 engineering skills and their IDs." },
  { path: "/manual", purpose: "This manual: routes, usage workflow and real scenarios." },
  { path: "/connect", purpose: "Copyable client setup for the hosted MCP server." },
  { path: "/updates", purpose: "Release archive and version history." },
  { path: "/llms.txt", purpose: "Plain-text index of MCP endpoints, tools, resources and skill IDs for AI readers." },
] as const;

export const apiRoutes = [
  { path: "/api/mcp", method: "Streamable HTTP", purpose: "Main MCP endpoint (protocol 2026-07-28 plus stateless 2025-era requests)." },
  { path: "/api/health", method: "GET", purpose: "Liveness/health check returning service status." },
  { path: "/sitemap.xml", method: "GET", purpose: "Public page list for search engines." },
  { path: "/robots.txt", method: "GET", purpose: "Crawler rules and sitemap pointer." },
] as const;

export const mcpSurface = [
  {
    group: "Skills extension (io.modelcontextprotocol/skills)",
    items: [
      { name: "skills/list", detail: "Enumerate the 11 skills with descriptions, URIs, digests and file manifests." },
      { name: "skills/get", detail: "Return one skill entry by URI, including skills not present in the listing." },
      { name: "resources/read", detail: "Read skill://<skill-id>/SKILL.md and supporting files such as references/example.md." },
      { name: "resources/directory/read", detail: "List direct children of a skill directory for scoped navigation." },
    ],
  },
  {
    group: "Skill & rulebook tools (work with every MCP client)",
    items: [
      { name: "list_engineering_skills", detail: "List skills, optionally filtered by query; includes bound rules and skill:// URIs." },
      { name: "get_engineering_skill", detail: "Read a full SKILL.md plus its worked example and rule list by skill ID." },
      { name: "get_rulebook_overview / get_master_rules", detail: "Survey the rulebook categories or read MASTER.md." },
      { name: "list_rules / get_rule / search_rules", detail: "Find and read any rulebook file, for example rules/API-DESIGN.md." },
      { name: "get_task_guidance", detail: "Describe a task and receive the most relevant rulebook files." },
      { name: "get_rulebook_version / list_modules", detail: "Inspect the rulebook source/version and enabled platform modules." },
    ],
  },
  {
    group: "Resources & prompts",
    items: [
      { name: "skill://<skill-id>/SKILL.md", detail: "Native Agent Skill instructions with SHA-256 digests." },
      { name: "veronica://skills/<skill-id>", detail: "Skill entrypoint; /example returns the worked scenario." },
      { name: "veronica://rulebook/overview, veronica://platform/info", detail: "Rulebook and platform metadata." },
      { name: "plan_task, engineering_task", detail: "Prompt templates that kick off planning and rule-guided engineering." },
    ],
  },
] as const;

export const usageSteps = [
  {
    step: "01",
    title: "Connect your agent",
    body: "Follow /connect to add https://veronica-lovat.vercel.app/api/mcp to OpenCode, Claude Code, VS Code, Cursor, Windsurf, Codex CLI, Claude Desktop or any Streamable HTTP MCP client. For local stdio use, install the package globally and run the veronica command.",
    code: "# Remote MCP endpoint (most clients)\nURL: https://veronica-lovat.vercel.app/api/mcp\n\n# Or stdio via the npm package\nnpm install -g .\ncommand: veronica",
  },
  {
    step: "02",
    title: "Discover available skills",
    body: "Ask your agent to list VERONICA's skills. Native-skill hosts call skills/list; every other MCP client calls list_engineering_skills.",
    code: '"List the engineering skills available from VERONICA."',
  },
  {
    step: "03",
    title: "Load the skill and its bound rules",
    body: "Pick the skill matching your task and load it, then read the rulebook files listed under Required rules. Native hosts load skill://<id>/SKILL.md; other clients call get_engineering_skill and get_rule.",
    code: '"Use the design-api-contracts skill, then load MASTER.md, rules/API-DESIGN.md and rules/SECURITY.md before we design the endpoint."',
  },
  {
    step: "04",
    title: "Apply it to your own repository",
    body: "The skill gives a step-by-step workflow and references/example.md gives a worked scenario. Tell the agent your real stack, files and constraints so it adapts the guidance instead of copying a template.",
    code: '"Apply that workflow to add GET /v1/orders in our Express + PostgreSQL service, with cursor pagination and backward compatibility."',
  },
  {
    step: "05",
    title: "Verify against the quality checklist",
    body: "Each rulebook file ends with a checklist. Ask the agent to run the relevant tests, typecheck and build, and to report any checklist item it could not verify.",
    code: '"Run the tests and typecheck, then show me the API-DESIGN and SECURITY checklist with verified/unverified items."',
  },
] as const;

export const scenarios = [
  {
    title: "Adding a public REST endpoint to an existing service",
    prompt: '"We need a new paginated GET /v1/orders endpoint for our Express + PostgreSQL API. Use VERONICA to design the contract and implement it safely."',
    skills: ["design-api-contracts", "build-backend", "model-data"],
    rules: ["MASTER.md", "rules/API-DESIGN.md", "rules/SECURITY.md", "rules/BACKEND.md"],
    outcome: "The agent defines request/response schemas, status codes, pagination and auth before coding; adds a safe parameterized query and index; and verifies with contract and integration tests.",
  },
  {
    title: "Planning a feature across a messy codebase",
    prompt: '"Plan how to add CSV export to our dashboard, then break it into milestones with acceptance criteria."',
    skills: ["plan-engineering-work", "design-system-architecture"],
    rules: ["MASTER.md", "rules/AI-AGENT-WORKFLOW.md", "rules/SYSTEM-DESIGN.md"],
    outcome: "The agent inspects the repo, defines scope and boundaries, identifies risks and dependencies, and produces a verifiable milestone plan before writing code.",
  },
  {
    title: "A page is slow on mobile",
    prompt: '"Our reports page has poor LCP on mobile. Use VERONICA to find the bottleneck and fix it without breaking layout."',
    skills: ["analyze-performance", "build-frontend", "design-tests"],
    rules: ["MASTER.md", "rules/PERFORMANCE.md", "rules/FRONTEND.md"],
    outcome: "The agent records a baseline, profiles the dominant cause, applies a targeted fix (bundle split, image sizing or query tuning), re-measures and checks for regressions.",
  },
  {
    title: "Redesigning a form flow for accessibility",
    prompt: '"Redesign the checkout address form with clear states and keyboard/accessibility support."',
    skills: ["design-user-interfaces", "build-frontend"],
    rules: ["MASTER.md", "rules/UI-DESIGN.md", "rules/FRONTEND.md"],
    outcome: "The agent maps user flow, empty/loading/error/success states, labels and focus order, then implements responsive markup consistent with WCAG guidance.",
  },
  {
    title: "Preparing a production release with a migration",
    prompt: '"Prepare our CI and release plan for a schema change that must not cause downtime."',
    skills: ["prepare-delivery", "design-tests", "write-technical-docs"],
    rules: ["MASTER.md", "rules/DEVOPS.md", "rules/SECURITY.md", "rules/DOCUMENTATION.md"],
    outcome: "The agent plans expand/contract migration steps, CI checks, canary rollout, health/smoke tests, rollback ownership and release notes.",
  },
  {
    title: "Documenting an API for other developers",
    prompt: '"Write a runbook and API reference for the webhook endpoints we just shipped."',
    skills: ["write-technical-docs", "design-api-contracts"],
    rules: ["MASTER.md", "rules/DOCUMENTATION.md", "rules/API-DESIGN.md"],
    outcome: "The agent inspects the real implementation, writes task-oriented docs with verified commands and examples, and flags anything it could not verify.",
  },
] as const;
