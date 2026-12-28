# Deployment status

The standalone Vercel function entry point is `api/mcp.ts`. The project includes a function configuration and the bundled rulebook content.

The HTTP endpoint is currently for local use. Authentication and permissions remain pending. No production deployment has been made or verified.

For an eventual deployment, the project needs a Vercel environment and a public rulebook repository URL. The relevant content settings are `RULEBOOK_REPOSITORY`, `RULEBOOK_BRANCH` and `RULEBOOK_DIRECTORY`. The deployed endpoint must be verified with an MCP client before deployment is considered complete.

Vercel function instances may restart or run concurrently. Rulebook caches are local to an instance and are not durable.
