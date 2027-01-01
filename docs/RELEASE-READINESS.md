# Release readiness

## Local release

Version 1.1.0 provides a packaged stdio server, a local HTTP endpoint, a modular registry and the read-only Engineering Rulebook. The supplied Markdown is bundled with the package. A public GitHub source can be selected through the documented environment settings.

Run `npm ci` followed by `npm run verify` to check TypeScript, lint, unit tests, stdio and HTTP. The HTTP smoke test requires an available loopback port. Set `SMOKE_PORT` if port 3187 is occupied.

Run `npm pack` to produce the installable archive. A local installation can be made with `npm install -g .`.

## Verification status

`@modelcontextprotocol/client` v2 and `SkillsClient` have been exercised over stdio and local HTTP, including `skills/list`, `skills/get`, digest-verified `resources/read`, and `resources/directory/read`. The owner reported a successful local OpenCode connection. The GitHub provider has fixture coverage. A live GitHub rulebook repository has yet to be verified.

## Production status

The Next.js App Router serves `/api/mcp`, `/api/health`, `/llms.txt` and the public site at `https://veronica-lovat.vercel.app/`; `server.json` registers the hosted MCP endpoint. Authentication and per-user permissions remain pending. The proposed `veronica.js.org` domain and MCP Registry publication remain pending; see [domain and discovery](DOMAIN-AND-DISCOVERY.md).

The health endpoint at `/api/health` reports the application identity. It does not verify GitHub availability or MCP client compatibility.
