export const skills = [
  { id: "plan-engineering-work", name: "Engineering planning", category: "Strategy", summary: "Turn a new idea or existing feature into milestones and acceptance criteria." },
  { id: "design-user-interfaces", name: "Interface design", category: "Design", summary: "Shape accessible, responsive screens and their interaction states." },
  { id: "build-frontend", name: "Frontend development", category: "Build", summary: "Build coherent routes, components and client-side state." },
  { id: "build-backend", name: "Backend development", category: "Build", summary: "Implement server workflows with clear inputs and outcomes." },
  { id: "design-api-contracts", name: "API contracts", category: "Build", summary: "Define service interfaces, examples and compatibility expectations." },
  { id: "model-data", name: "Data modeling", category: "Build", summary: "Model entities and plan changes to existing data structures." },
  { id: "design-system-architecture", name: "System architecture", category: "Strategy", summary: "Compare structures and document technical tradeoffs." },
  { id: "design-tests", name: "Test design", category: "Quality", summary: "Plan meaningful behavioral tests and regression coverage." },
  { id: "analyze-performance", name: "Performance analysis", category: "Quality", summary: "Measure a baseline and evaluate targeted improvements." },
  { id: "prepare-delivery", name: "Delivery preparation", category: "Delivery", summary: "Prepare reproducible builds and release checks." },
  { id: "write-technical-docs", name: "Technical documentation", category: "Delivery", summary: "Create useful guides for the people using and maintaining a project." },
] as const;

export const updates = [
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
] as const;

