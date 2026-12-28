# Release readiness

## Local release

Version 0.2.0 provides a packaged stdio server, a local HTTP endpoint, a modular registry and the read-only Engineering Rulebook. The supplied Markdown is bundled with the package. A public GitHub source can be selected through the documented environment settings.

Run `npm ci` followed by `npm run verify` to check TypeScript, lint, unit tests, stdio and HTTP. The HTTP smoke test requires an available loopback port. Set `SMOKE_PORT` if port 3187 is occupied.

Run `npm pack` to produce the installable archive. A local installation can be made with `npm install -g .`.

## Verification status

The official SDK client has been exercised over stdio and local HTTP. The owner reported a successful local OpenCode connection. The GitHub provider has fixture coverage. A live GitHub rulebook repository has yet to be verified.

## Production status

The Vercel function entry points and configuration exist. No production deployment has been verified. Authentication and permissions remain pending, so the HTTP service is for local use and is not ready for public launch.

The health endpoint at `/api/health` reports the application identity. It does not verify GitHub availability or MCP client compatibility.
