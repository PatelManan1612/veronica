# Public website

The Next.js App Router serves the public site and the existing MCP endpoints.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Platform introduction and latest announcement |
| `/skills` | Engineering skill catalog (cards link to detail pages) |
| `/skills/[id]` | Individual skill detail: description, bound rules, MCP usage and example prompt |
| `/manual` | Usage manual: routes, MCP surface, workflow and real scenarios |
| `/connect` | Client configuration and copyable connection examples |
| `/updates` | Announcement archive |
| `/updates/[slug]` | Individual announcement |
| `/api/mcp` | MCP endpoint |
| `/api/health` | Health response |
| `/llms.txt` | Agent discovery guide |

## Publish an announcement

Add an entry at the beginning of `updates` in `web/content.ts`. Give it a unique lowercase, hyphenated slug, a label such as Release or Announcement, a version or short identifier, a title, a summary, and an array of paragraphs in `sections`. The first entry appears on the homepage. Each slug has its own page and can be shared directly.

Run `npm run check` and `npm run test:web` before deploying. The latter builds the site and checks the pages and MCP responses on a local port. Set `WEB_SMOKE_PORT` if port 3188 is occupied.

## Maintain the catalog and design

The public catalog lives in `web/content.ts`. Tests check that its IDs match the MCP catalog. Update both when adding or removing a skill. The usage manual content lives in `web/manual-content.ts` and is rendered by `app/manual/page.tsx`; keep its route, tool and scenario descriptions aligned with the MCP server and rulebook bindings.

Shared navigation and metadata live in `app/layout.tsx`. Global styles are loaded in cascade order from `app/styles/globals.css` (tokens, layout, spark canvases), `app/styles/hologram.css` (hologram scenes and motion), and `app/styles/glass.css` (frosted surfaces). The connection guide and illustration live in `web/components/`.

## Deploy to Vercel

Select Next.js as the framework preset, use `npm run build` for the build command, and leave the Output Directory at the framework default. Remove any old `public` output override in project settings. The Next.js configuration includes the bundled rulebook and skills in the MCP function's file trace.
