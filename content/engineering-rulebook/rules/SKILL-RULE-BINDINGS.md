# Skill to Rulebook Bindings

## Rule

When an AI agent selects a VERONICA engineering skill, load every rulebook file bound to that skill before executing the workflow. Use `get_rule` with the exact path, `get_task_guidance` with the task description, or `get_master_rules` for `MASTER.md`. The skill defines the procedure; the bound rules define the constraints that the procedure must satisfy. If a rule conflicts with a step, follow the rule and report the conflict.

`MASTER.md` applies to every skill. Outside VERONICA, read the bound Markdown files directly from `content/engineering-rulebook/`.

## Bindings

| Skill | Required rulebook files | Why |
| --- | --- | --- |
| `plan-engineering-work` | `MASTER.md`, `rules/AI-AGENT-WORKFLOW.md`, `rules/SYSTEM-DESIGN.md` | Scoping, handoff and system boundaries before implementation |
| `design-user-interfaces` | `MASTER.md`, `rules/UI-DESIGN.md`, `rules/FRONTEND.md` | Visual language, accessibility and component structure |
| `build-frontend` | `MASTER.md`, `rules/FRONTEND.md`, `rules/UI-DESIGN.md`, `rules/PERFORMANCE.md` | State ownership, rendering behavior and interaction cost |
| `build-backend` | `MASTER.md`, `rules/BACKEND.md`, `rules/API-DESIGN.md`, `rules/SECURITY.md` | Service boundaries, contracts and safe external calls |
| `design-api-contracts` | `MASTER.md`, `rules/API-DESIGN.md`, `rules/SECURITY.md` | Consistent resources, versioning and authorization |
| `model-data` | `MASTER.md`, `rules/DATABASE.md`, `rules/SYSTEM-DESIGN.md`, `rules/SECURITY.md` | Schema invariants, migrations and data protection |
| `design-system-architecture` | `MASTER.md`, `rules/SYSTEM-DESIGN.md`, `rules/PERFORMANCE.md`, `rules/DEVOPS.md` | Component boundaries, quality goals and operability |
| `design-tests` | `MASTER.md`, `rules/TESTING.md`, `rules/AI-AGENT-WORKFLOW.md` | Behavior-focused coverage and verification handoff |
| `analyze-performance` | `MASTER.md`, `rules/PERFORMANCE.md`, `rules/FRONTEND.md` | Budgets, measurement method and rendering bottlenecks |
| `prepare-delivery` | `MASTER.md`, `rules/DEVOPS.md`, `rules/SECURITY.md`, `rules/DOCUMENTATION.md` | Reproducible builds, release checks and documented steps |
| `write-technical-docs` | `MASTER.md`, `rules/DOCUMENTATION.md`, `rules/AI-AGENT-WORKFLOW.md` | Reader-focused structure and verified instructions |

## Maintenance

Keep this table, `src/modules/engineering-skills/rule-bindings.ts` and the `Required rules` section of each `skills/<id>/SKILL.md` in sync. Add every rulebook file to `src/modules/engineering-rulebook/catalog.ts` so both local and GitHub providers serve it. Run `npm test` to verify the bidirectional bindings.
