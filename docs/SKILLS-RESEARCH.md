# Engineering skills research and evaluation

## Format and scope

The library follows the [Agent Skills specification](https://agentskills.io/specification). Each directory contains a `SKILL.md` with a matching lowercase name and a description of when to use it. Each also links a worked example. The entrypoint stays short so an agent can load the example when needed.

The [skill authoring guidance](https://agentskills.io/skill-creation/best-practices) and [Claude authoring guide](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices) informed the workflow structure. The existing rulebook remains available separately. Skills describe repeatable tasks and can be installed without the VERONICA server.

The [OpenCode guide](https://opencode.ai/docs/skills/), [Claude Code guide](https://code.claude.com/docs/en/skills) and [OpenAI skills guide](https://developers.openai.com/api/docs/guides/tools-skills) describe client-specific loading and packaging. The [OpenAI plugin guide](https://developers.openai.com/plugins/concepts/skills) explains how skills can complement MCP tools. This implementation exposes standard MCP tools and resources.

## Domain references

The examples link to source material for their workflows.

- Planning follows the [Agent Skills authoring guidance](https://agentskills.io/skill-creation/best-practices).
- Interface design uses [WCAG 2.2](https://www.w3.org/TR/WCAG22/).
- Frontend guidance draws on [Thinking in React](https://react.dev/learn/thinking-in-react), as one example of component decomposition.
- Backend guidance uses the [Node.js event loop guide](https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick) for runtime context.
- API contracts refer to [HTTP method semantics](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods).
- Data modeling refers to [PostgreSQL constraints](https://www.postgresql.org/docs/current/ddl-constraints.html) as an example of relational constraints.
- Architecture refers to [Azure architecture design principles](https://learn.microsoft.com/en-us/azure/architecture/guide/design-principles/).
- Test design links the [Vitest guide](https://vitest.dev/guide/) as a test-runner example.
- Performance links [Web Vitals](https://web.dev/articles/vitals) for web experience metrics.
- Delivery uses [GitHub Actions concepts](https://docs.github.com/en/actions/get-started/understand-github-actions) as a CI example.
- Documentation follows [Diátaxis](https://diataxis.fr/) for distinguishing documentation needs.

These sources inform general workflows. Select tools and versions from the target project's requirements.

## Behavioral evaluation

Run each positive prompt in the target client with the relevant skill installed. Try a nearby unrelated prompt as a negative case. Record which skill was selected, whether the output met the criterion, and any unnecessary steps.

| Skill | Positive prompt | Expected evidence |
|---|---|---|
| plan-engineering-work | Plan a new reading-list app | Milestones and acceptance criteria |
| design-user-interfaces | Design an accessible order form | Labels, states and keyboard flow |
| build-frontend | Add a searchable product route | State ownership and interaction checks |
| build-backend | Implement an order submission job | Defined inputs, outcomes and repeat behavior |
| design-api-contracts | Design a paginated task API | Request, response and failure examples |
| model-data | Add a required field to an existing table | Existing-row migration plan |
| design-system-architecture | Compare architectures for a booking app | Decision and tradeoffs |
| design-tests | Test a last-page pagination bug | Reproduction and regression case |
| analyze-performance | Investigate slow dashboard rendering | Baseline and comparable measurements |
| prepare-delivery | Set up a repeatable package build | Build and verification steps |
| write-technical-docs | Write a first-run guide | Reader-focused, verified steps |

An unrelated prompt such as “translate this greeting” should not require any engineering skill. Compare with the skill disabled when assessing whether the instructions improve results. Automated repository checks validate file structure and MCP retrieval; they do not measure model selection or task quality. Repeat client evaluations after substantive changes.
