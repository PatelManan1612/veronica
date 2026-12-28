# VERONICA

VERONICA is a modular MCP server with an Engineering Rulebook module. Version 1.0.0 supports local HTTP and stdio clients.

## Run locally

Use Node.js 22 or newer and npm.

```sh
npm ci
npm run build
npm start
```

The HTTP endpoint is `http://127.0.0.1:3000/api/mcp`. Set `PORT` to change the port. The server currently supports POST with JSON responses.

## Global command

From the project directory, install the local package with `npm install -g .`. Then run `veronica` as the command in a stdio MCP client. The process communicates over stdin and stdout. Logs go to stderr.

See [client setup](docs/MCP-CLIENT-SETUP.md) for an example configuration.

## Rulebook

The supplied Markdown lives in `content/engineering-rulebook/`. The build includes it in the package. The original root files, specialist files in `rules/`, and templates in `templates/` retain their layout.

For a public GitHub source, set `RULEBOOK_REPOSITORY` to `owner/repository`. Set `RULEBOOK_BRANCH` to a branch name if it differs from `main`. Set `RULEBOOK_DIRECTORY` if the rulebook lives in a subdirectory of that repository. Without a repository setting, the bundled content is used.

The provider resolves the branch to a commit and reads the catalog files from that commit. Snapshots are cached for five minutes per running instance. Manual cache refresh is not exposed.

## Capabilities

- `list_modules` lists enabled modules.
- `get_rulebook_overview`, `get_master_rules`, `list_rules`, `get_rule`, `search_rules`, `get_task_guidance` and `get_rulebook_version` provide rulebook access.
- `veronica://platform/info` and `veronica://rulebook/overview` provide resources.
- `plan_task` and `engineering_task` provide prompts.

Set `VERONICA_MODULES` to a comma-separated list of module IDs. The default is `platform,engineering-rulebook`.

## Verification

```sh
npm run check
npm run test:smoke
npm run test:stdio
```

Run all local checks with `npm run verify`.

The HTTP smoke test uses port 3187. Set `SMOKE_PORT` if it is occupied.

## Deployment status

The Vercel entry point and configuration are present. The HTTP endpoint has no authentication yet and is intended for local use. Production deployment and live GitHub retrieval have not been verified. See [release readiness](docs/RELEASE-READINESS.md).

See [architecture](docs/ARCHITECTURE.md), [implementation plan](docs/IMPLEMENTATION-PLAN.md), and [module development](docs/MODULE-DEVELOPMENT.md).
