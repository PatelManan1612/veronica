# VERONICA Engineering Skills

Each subdirectory is an independently installable Agent Skill. Copy the whole directory, including `references/`, to the client's skills directory. The `SKILL.md` description helps the agent decide when to load it.

## Catalog

| Skill | Use for |
|---|---|
| [plan-engineering-work](plan-engineering-work/SKILL.md) | Scope a project or feature and plan milestones |
| [design-user-interfaces](design-user-interfaces/SKILL.md) | Design responsive, accessible interaction flows |
| [build-frontend](build-frontend/SKILL.md) | Implement routes, components and client state |
| [build-backend](build-backend/SKILL.md) | Implement server-side business workflows |
| [design-api-contracts](design-api-contracts/SKILL.md) | Define or evolve service contracts |
| [model-data](model-data/SKILL.md) | Model entities and plan schema changes |
| [design-system-architecture](design-system-architecture/SKILL.md) | Evaluate software structure and tradeoffs |
| [design-tests](design-tests/SKILL.md) | Plan and implement behavioral tests |
| [analyze-performance](analyze-performance/SKILL.md) | Measure and improve performance |
| [prepare-delivery](prepare-delivery/SKILL.md) | Prepare reproducible builds and release workflows |
| [write-technical-docs](write-technical-docs/SKILL.md) | Write and verify technical documentation |

## Install

For Codex and OpenCode, copy the desired skill directory into `.agents/skills/` in the target project. For Claude Code, use `.claude/skills/`. Create the destination directory if needed.

For example, from the VERONICA repository in PowerShell, replace the destination with your project path.

```powershell
New-Item -ItemType Directory -Force "D:\Projects\my-app\.agents\skills"
Copy-Item -Recurse -LiteralPath "skills\design-tests" -Destination "D:\Projects\my-app\.agents\skills"
```

Start a new agent session and ask it to design tests for a feature. Skill discovery depends on the client and its version. The skill can also be read directly as Markdown.

## MCP access

VERONICA serves this directory through the official [MCP Skills extension](https://modelcontextprotocol.io/extensions/skills/overview) (`io.modelcontextprotocol/skills`) using `@modelcontextprotocol/server`'s `loadSkills()`. Clients that support it discover native skills over `skills/list` and `skills/get` at `skill://<skill-id>/SKILL.md`, read `SKILL.md` and `references/example.md` via `resources/read`, and list directories via `resources/directory/read`. Each file is published with its SHA-256 digest and byte size; clients verify content against the manifest before loading it.

Older clients can still use the `list_engineering_skills` and `get_engineering_skill` tools, or the `veronica://skills/index` and `veronica://skills/<skill-id>` resources. Install the directory locally in the client when native filesystem skills are needed.

## Rulebook bindings

Every `SKILL.md` has a `Required rules` section listing the exact files in `content/engineering-rulebook/` that constrain its workflow. The complete 11-skill mapping is defined by `rules/SKILL-RULE-BINDINGS.md` in the rulebook and `src/modules/engineering-skills/rule-bindings.ts` in code; `get_engineering_skill` also returns the bound paths as `rules`. Load those rules with `get_rule` (or `get_master_rules` for `MASTER.md`) before executing the skill.

## Maintenance

Keep the directory and frontmatter `name` identical, use only lowercase letters, digits and single inner hyphens, and keep `description` between 20 and 1024 characters describing both what the skill does and when to use it. Add `scripts/`, `references/`, or `assets/` beside `SKILL.md` and reference them with relative paths one level deep. When adding or removing a skill, update `src/modules/engineering-skills/catalog.ts`, `src/modules/engineering-skills/rule-bindings.ts`, `content/engineering-rulebook/rules/SKILL-RULE-BINDINGS.md`, and `web/content.ts`, then run `npm test`, `npm run test:stdio` and `npm run test:smoke`. `loadSkills(..., { strict: true })` rejects invalid skills at startup.
