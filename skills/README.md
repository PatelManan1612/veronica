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

Use `list_engineering_skills` to discover the catalog and `get_engineering_skill` to retrieve a skill and its example. The `veronica://skills/index` resource lists skill URIs. MCP retrieval supplies instructions as content. Install the directory in the client when native skill discovery is needed.

## Maintenance

Keep the directory and frontmatter name identical. Update the catalog in `src/modules/engineering-skills/catalog.ts` when adding or removing a skill. Run `npm test` and `npm run test:stdio` after changes. Keep examples relevant and verify them against real tasks before relying on them.
