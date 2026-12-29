# Deployment status

The public Next.js App Router serves the website and MCP endpoints:

- `app/api/mcp/route.ts` → `/api/mcp` (Streamable HTTP; 2026-07-28 and stateless 2025-era)
- `app/api/health/route.ts` → `/api/health`
- `app/llms.txt/route.ts` → `/llms.txt`

`server.json` registers the public streamable HTTP endpoint `https://veronica-lovat.vercel.app/api/mcp`, and `web/site.ts` uses the same address for the site and connection guide. The proposed `veronica.js.org` domain and MCP Registry publication remain pending; see [domain and discovery](DOMAIN-AND-DISCOVERY.md).

Build with `npm run build` (compiles `src/` to `dist/`, copies bundled rulebook and skills, then builds Next.js) and leave the Vercel Output Directory at the framework default. `next.config.mjs` includes `./content/engineering-rulebook/**/*` and `./skills/**/*` in the `/api/mcp` file trace.

The public HTTP endpoint has no authentication or per-user permissions. Function instances may restart or run concurrently; rulebook caches are local to an instance and are not durable. Set `RULEBOOK_REPOSITORY`, `RULEBOOK_BRANCH`, and `RULEBOOK_DIRECTORY` to read the rulebook from GitHub instead of the bundled copy.

Verify with `npm run verify` and `npm run test:web` before deploying, then check `/api/health`, `/llms.txt`, and an MCP client connection to the deployed endpoint.
