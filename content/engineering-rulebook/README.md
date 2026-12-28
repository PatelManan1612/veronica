# Universal AI Engineering Rulebook

A reusable, language- and framework-independent instruction system for AI coding agents.

**Version:** 1.1

**Prepared:** 2026-12-28

## Purpose

Use these rulebooks to guide AI agents working on UI-only tasks, frontend logic, backend services, databases, system design, security, testing, documentation, DevOps, and AI-enabled workflows.

The rules are technology-agnostic unless a rule explicitly says otherwise. They apply to new projects, prototypes, and maintained systems. Add a project-specific `PROJECT.md` to describe agreed decisions and verified conventions.

## Quick start

1. Copy this folder into a project, or copy the files you need.
2. Put `MASTER.md` in the repository root.
3. Keep the relevant specialist rulebooks in `rules/`.
4. Create `PROJECT.md` from `templates/PROJECT.template.md`.
5. Tell the agent which specialist files apply to the task.
6. Use the adapter instructions below if your coding agent expects a particular filename.

For a new project, begin with the goal, constraints, acceptance criteria, and a first usable milestone. Record undecided choices in `PROJECT.md` as proposals.

For an existing project, inspect the code and available commands first. Record observed conventions in `PROJECT.md` and select the specialist rules relevant to the change. For a partial project, identify what already works and what remains.

## Recommended repository layout

```text
your-project/
├── AGENTS.md                 # Main entry point for Codex and compatible agents
├── MASTER.md                 # Universal engineering rules
├── PROJECT.md                # Actual project context; fill this in
├── rules/
│   ├── UI-DESIGN.md
│   ├── FRONTEND.md
│   ├── BACKEND.md
│   ├── API-DESIGN.md
│   ├── DATABASE.md
│   ├── SYSTEM-DESIGN.md
│   ├── SECURITY.md
│   ├── TESTING.md
│   ├── PERFORMANCE.md
│   ├── DEVOPS.md
│   ├── DOCUMENTATION.md
│   └── AI-AGENT-WORKFLOW.md
└── templates/
    └── PROJECT.template.md
```

You do not need every specialist file for every task. Load only the relevant ones.

## Agent filename adapters

Different tools discover instructions differently. Do not assume that one filename is automatically loaded by every tool.

| Agent/tool | Common project instruction location |
|---|---|
| OpenAI Codex | `AGENTS.md` |
| Claude Code | `CLAUDE.md` |
| GitHub Copilot | `.github/copilot-instructions.md` |
| Cursor | `.cursor/rules/*.mdc` |
| OpenCode | `AGENTS.md` and supported project instructions/configuration |
| Other agents | Their documented repository-instruction mechanism |

For portability, keep the canonical rules in Markdown and make each tool-specific file a short entry point that tells the agent to read `MASTER.md`, `PROJECT.md`, and applicable files in `rules/`. Confirm the current tool's documentation because instruction discovery and supported frontmatter can change.

## Minimal AGENTS.md entry point

```md
# Repository AI Instructions

Before making changes, read the available instructions:
- `MASTER.md`
- `PROJECT.md` when present
- The relevant specialist files in `rules/`

Apply the most specific applicable instruction. For a new project, establish the first milestone and initial structure. For an existing project, inspect the current codebase before editing.
Do not invent project details, dependencies, commands, test results, or requirements.
Follow established conventions when available. Record important decisions as the project takes shape.
Run relevant checks and report exactly what was and was not verified.
```

## Task selection guide

| Task | Read |
|---|---|
| Visual design, styling, layout, responsive UI | `UI-DESIGN.md` |
| Components, state, routing, client-side logic | `FRONTEND.md` |
| Services, business logic, jobs, integrations | `BACKEND.md` |
| REST, GraphQL, webhooks, API contracts | `API-DESIGN.md` |
| Data models, SQL/NoSQL, migrations | `DATABASE.md` |
| Architecture, scalability, distributed systems | `SYSTEM-DESIGN.md` |
| Authentication, authorization, threat prevention | `SECURITY.md` |
| Unit, integration, E2E, regression checks | `TESTING.md` |
| Profiling, latency, memory, rendering | `PERFORMANCE.md` |
| Containers, CI/CD, cloud, deployment | `DEVOPS.md` |
| README, ADRs, technical docs, changelogs | `DOCUMENTATION.md` |
| Planning, tool use, agent behavior, handoff | `AI-AGENT-WORKFLOW.md` |

## Rule priority

1. Applicable law, safety, security, privacy, and explicit user constraints.
2. Explicit task requirements and acceptance criteria.
3. Project-specific architecture and conventions in `PROJECT.md`.
4. Specialist rulebooks.
5. `MASTER.md`.
6. Agent defaults and personal preferences.

If two instructions conflict, explain the conflict briefly and choose the higher-priority instruction. Do not silently ignore a requirement.

## Keep the rules useful

- Treat this as a living engineering standard, not a prompt that must never change.
- Add a rule when a real recurring failure is observed.
- Remove vague, duplicate, outdated, or contradictory rules.
- Prefer measurable acceptance criteria over words such as “beautiful”, “clean”, “modern”, or “fast”.
- Do not blindly follow a rule when it conflicts with usability, accessibility, platform conventions, or the actual product requirement. Explain the exception.

## Research basis

This pack synthesizes public guidance and established standards. It is not an official certification or a substitute for project-specific review.

- OpenAI Codex customization and `AGENTS.md`: https://learn.chatgpt.com/docs/customization/overview
- OpenAI Codex best practices: https://learn.chatgpt.com/guides/best-practices
- Anthropic Claude Code best practices: https://www.anthropic.com/research/claude-code-best-practices
- GitHub Copilot custom instructions: https://docs.github.com/en/copilot/concepts/prompting-and-context/custom-instructions
- W3C WCAG 2.2: https://www.w3.org/TR/WCAG22/
- OWASP ASVS: https://asvs.owasp.org/
- OWASP API Security Top 10: https://owasp.org/www-project-api-security/
- web.dev Core Web Vitals: https://web.dev/articles/vitals

**Review these references periodically.** Standards, thresholds, agent capabilities and instruction-discovery behavior can change.
