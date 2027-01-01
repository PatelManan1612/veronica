# VERONICA

VERONICA is a modular MCP server with an Engineering Rulebook, reusable engineering skills, and a Next.js public site. Version 1.1.0 supports local HTTP and stdio clients.

## Public access

- [Website](https://veronica-lovat.vercel.app)
- [Connect an agent](https://veronica-lovat.vercel.app/connect)
- MCP endpoint: `https://veronica-lovat.vercel.app/api/mcp`
- [Engineering skills](https://veronica-lovat.vercel.app/skills)
- [Agent discovery guide](https://veronica-lovat.vercel.app/llms.txt)

The proposed `veronica.js.org` address is pending an application. See [domain and discovery preparation](docs/DOMAIN-AND-DISCOVERY.md) and the [MCP Registry manifest](server.json).

## Run locally

Use Node.js 22 or newer and npm.

```sh
npm ci
npm run dev
```

Open `http://localhost:3000` for the public site. The MCP endpoint is `http://localhost:3000/api/mcp` and health is at `/api/health`.

For a standalone server without the site, run `npm run build:server` followed by `npm run start:server`. Set `PORT` to change the port.

## Public site

The site includes a homepage, skill catalog, connection guide and release updates. Edit `web/content.ts` to add an announcement or update catalog descriptions. Put the newest announcement first to feature it on the homepage. See [site maintenance](docs/WEBSITE.md).

For a production build, run `npm run build` and `npm start`.

## Global command

From the project directory, install the local package with `npm install -g .`. Then run `veronica` as the command in a stdio MCP client. The process communicates over stdin and stdout. Logs go to stderr.

See [client setup](docs/MCP-CLIENT-SETUP.md) for an example configuration.

## Rulebook

The supplied Markdown lives in `content/engineering-rulebook/`. The build includes it in the package. The original root files, specialist files in `rules/`, and templates in `templates/` retain their layout.

For a public GitHub source, set `RULEBOOK_REPOSITORY` to `owner/repository`. Set `RULEBOOK_BRANCH` to a branch name if it differs from `main`. Set `RULEBOOK_DIRECTORY` if the rulebook lives in a subdirectory of that repository. Without a repository setting, the bundled content is used.

The provider resolves the branch to a commit and reads the catalog files from that commit. Snapshots are cached for five minutes per running instance. Manual cache refresh is not exposed.

## Capabilities

- MCP 2026-07-28 with the `io.modelcontextprotocol/skills` extension: `skills/list`, `skills/get`, `resources/read` and `resources/directory/read` under `skill://`, with SHA-256 digests and verbatim frontmatter.
- `list_modules` lists enabled modules.
- `get_rulebook_overview`, `get_master_rules`, `list_rules`, `get_rule`, `search_rules`, `get_task_guidance` and `get_rulebook_version` provide rulebook access.
- `veronica://platform/info` and `veronica://rulebook/overview` provide resources.
- `plan_task` and `engineering_task` provide prompts.

Set `VERONICA_MODULES` to a comma-separated list of module IDs. The default is `platform,engineering-rulebook,engineering-skills`.

## Engineering skills

The [skills library](skills/README.md) contains 11 independently installable Agent Skills following the [Agent Skills specification](https://agentskills.io/specification). Native MCP clients load them at `skill://<skill-id>/SKILL.md`; older clients can use `list_engineering_skills`, `get_engineering_skill` and the `veronica://skills/index` resource. Each skill declares its `Required rules` from `content/engineering-rulebook/` in `rules/SKILL-RULE-BINDINGS.md`, so agents load the matching rulebook constraints (`get_rule`, `get_master_rules`, `get_task_guidance`) before running the workflow. See the [research and evaluation notes](docs/SKILLS-RESEARCH.md) for the provider comparison, sources and validation approach.

## Verification

```sh
npm run check
npm run test:smoke
npm run test:stdio
npm run test:web
```

Run all local checks with `npm run verify`.

The HTTP smoke test uses port 3187. Set `SMOKE_PORT` if it is occupied.

## Deployment status

The Vercel configuration uses the Next.js framework. In the project settings, clear any previous custom Output Directory of `public` and use the framework default. The build command is `npm run build`. This website has been verified locally and has not been deployed from this workspace. See [release readiness](docs/RELEASE-READINESS.md).

See [architecture](docs/ARCHITECTURE.md), [implementation plan](docs/IMPLEMENTATION-PLAN.md), and [module development](docs/MODULE-DEVELOPMENT.md).
