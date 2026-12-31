# VERONICA architecture

## Runtime

VERONICA is a modular MCP server built with `@modelcontextprotocol/server` and `@modelcontextprotocol/client` v2. It serves both the 2026-07-28 protocol revision (with `server/discover` and the `io.modelcontextprotocol/skills` extension) and stateless 2025-era requests.

Three entry points share one server factory, `createServer()` in `src/core/server/server.ts`:

- `app/api/mcp/route.ts` delegates to `handleMcpRequest()` in `src/core/transport/http.ts`, backed by `createMcpHandler()`.
- `src/index.ts` runs a standalone Node HTTP server with the same handler plus `/api/health`.
- `src/cli.ts` runs `serveStdio()` for stdio clients.

## Layout

    app/api/{mcp,health}/route.ts       Next.js App Router handlers
    app/llms.txt/route.ts               Agent discovery guide
    app/styles/{globals,hologram,glass}.css
    app/{page,layout,...}               Public site routes
    web/{content,site}.ts               Site catalog and URLs
    web/components/                     UI components
    skills/<skill-id>/SKILL.md          Agent Skills (references/, scripts/, assets/)
    content/engineering-rulebook/       Bundled rulebook Markdown
    src/core/{config,content-root,logging,registry,server,transport}/
    src/modules/{platform,engineering-rulebook,engineering-skills}/
    tests/, scripts/, docs/

`dist/api/` and the root `api/` directory were from the earlier standalone Vercel-function layout and are no longer part of the build. `tsconfig.build.json` compiles only `src/**/*.ts`; `scripts/copy-content.mjs` copies `content/engineering-rulebook/` and `skills/` into `dist/`.

## Modules

`ModuleRegistry` enables modules through `VERONICA_MODULES` (default `platform,engineering-rulebook,engineering-skills`). Each module declares an `id`, `description`, and `register(server)` method. Registration failures discard that server instance rather than expose partial capabilities.

- `platform`: `list_modules`, `veronica://platform/info`, `plan_task`.
- `engineering-rulebook`: catalog-allowlisted tools (`get_rulebook_overview`, `get_master_rules`, `list_rules`, `get_rule`, `search_rules`, `get_task_guidance`, `get_rulebook_version`), `veronica://rulebook/overview`, `engineering_task`. Content is read through `RulebookService` from either `LocalRulebookProvider` (default) or `GitHubRulebookProvider` (`RULEBOOK_REPOSITORY`, `RULEBOOK_BRANCH`, `RULEBOOK_DIRECTORY`) with a five-minute single-flight snapshot cache.
- `engineering-skills`: backward-compatible `list_engineering_skills` and `get_engineering_skill` tools and `veronica://skills/...` resources over the `skills/` directory.

## Skills delivery

`createServer()` loads the `skills/` folder once with `loadSkills()` from `@modelcontextprotocol/server/ext/skills/node` and passes the catalog in `McpServer`'s `extensions` option. This declares `capabilities.extensions["io.modelcontextprotocol/skills"]` with `directoryRead: true` and serves:

- `skills/list` and `skills/get` with verbatim frontmatter, SHA-256 digests, and byte sizes
- `resources/read` for `skill://<id>/SKILL.md` and every supporting file
- `resources/directory/read` for skill directories and subdirectories

Legacy tools and `veronica://` resources remain for clients that cannot load MCP skills natively.

## Rulebook and skill bindings

Skills define procedures; rulebook files define constraints. Each `skills/<id>/SKILL.md` has a `Required rules` section, `src/modules/engineering-skills/rule-bindings.ts` holds the canonical 11-skill mapping, and `content/engineering-rulebook/rules/SKILL-RULE-BINDINGS.md` publishes the same mapping as an enforceable rulebook file (allowlisted in `src/modules/engineering-rulebook/catalog.ts`, so `search_rules` and `get_task_guidance` find it for any skill name). `get_engineering_skill` returns bound paths in `rules`; agents load them via `get_rule` or `get_master_rules` before executing the workflow. Tests verify the mapping in both directions. See [skills research](SKILLS-RESEARCH.md) for the provider comparison and authoring contract.

## Deployment and compatibility

`next.config.mjs` uses `serverExternalPackages` for the MCP packages and `outputFileTracingIncludes` to bundle the rulebook and skills into `/api/mcp`. Vercel function instances are stateless and may restart or run concurrently; rulebook caches are per-instance. Every HTTP request constructs a fresh server from the shared skills catalog. See [deployment status](DEPLOYMENT.md) and [client setup](MCP-CLIENT-SETUP.md).

## References

- [MCP Skills extension](https://modelcontextprotocol.io/extensions/skills/overview)
- [MCP TypeScript SDK v2 skills guide](https://ts.sdk.modelcontextprotocol.io/v2/servers/skills)
- [Agent Skills specification](https://agentskills.io/specification)
- [Claude MCP skills guide](https://claude.com/docs/connectors/building/skills)
