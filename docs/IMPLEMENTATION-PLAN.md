# Implementation plan

1. Phase 1 — Review the architecture and approve the approach.
2. Phase 2 — SDK server, HTTP entry point, registry, configuration and logging implemented. SDK client integration tests verify initialization and capability discovery. Vercel deployment remains unverified.
3. Phase 3 — Address the requested authentication and permissions before public use.
4. Phase 4 — The read-only rulebook module, local provider and GitHub provider are implemented. Local HTTP tests and a mocked GitHub provider test pass. Live GitHub verification and manual cache refresh remain pending.
5. Phase 5 — Vercel configuration is present. Production deployment and verification remain pending.
6. Phase 6 — SDK clients pass local HTTP and stdio smoke tests. An isolated global package installation also passes the stdio test. Other clients remain unverified.
7. Phase 7 — TypeScript, lint, unit tests and local smoke tests pass. Production verification remains pending.

Each phase requires verification before it is marked complete. Deployment requires access to the owner's Vercel project. The rulebook repository URL and branch are needed for live content verification.

## Current state

The server now uses `@modelcontextprotocol/server` and `@modelcontextprotocol/client` v2 with the `io.modelcontextprotocol/skills` extension, native `skill://` catalog, consolidated `app/styles/` CSS, and a single Next.js API surface under `app/api/`. See [architecture](ARCHITECTURE.md), [skills research](SKILLS-RESEARCH.md), [deployment status](DEPLOYMENT.md) and [release readiness](RELEASE-READINESS.md).
