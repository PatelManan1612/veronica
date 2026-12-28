# VERONICA architecture

## Scope

VERONICA is a modular MCP platform with one HTTP endpoint. The Engineering Rulebook is the first module. Its Markdown lives in a separate GitHub repository and is retrieved at runtime.

This proposal is for owner review. Implementation begins after approval.

## Decisions

- TypeScript on Node.js, npm, Zod, Vitest, ESLint and Prettier follow the requested stack.
- Use the official TypeScript SDK and Streamable HTTP at /api/mcp. Create a fresh server and transport per request. The SDK main branch documents a newer factory API and legacy protocol support. Pin a published SDK version after checking its release status and testing the target clients.
- Use a Vercel Node.js function under api/. Keep shared code under src/. Stateless requests fit independently scheduled function invocations. Long-lived sessions and resumable streams would need a separate design.
- Keep the module registry separate from the server. Each module declares its identity and capabilities and registers tools, resources and prompts. Enable modules through configuration. Isolate initialization failures and report them in logs.
- Put repository access behind a content provider interface. The GitHub provider owns fetching and version metadata. The rulebook service owns the catalog, search and task guidance. MCP handlers delegate to the service.
- Cache rulebook content opportunistically in memory with an expiry. An instance may restart or run independently of others. Refresh affects the current instance only. No database or shared cache is planned.
- Authentication and permission requirements remain pending. Public deployment must wait for that phase.

## Proposed layout

    api/mcp.ts
    src/core/{server,registry,config,logging}/
    src/modules/engineering-rulebook/
    src/integrations/github/
    src/shared/
    tests/
    docs/

## Rulebook behavior

Expose overview, master rules, listing, retrieval, search, task guidance, version and refresh operations. Provide an overview resource and reusable engineering prompts. Return source references and commit information when available. Maintain an explicit catalog of permitted files. Configuration identifies the rulebook repository and branch. The repository location has not yet been supplied.

## Deployment and compatibility

Vercel supports Node.js functions and Web standard handlers. Function duration and instance lifetime limit long-running operations. Test real MCP initialization, discovery and invocation locally and on a deployed endpoint. Client support for resources, prompts and authentication varies. Document only combinations actually tested.

## References

- [MCP HTTP SDK guide](https://github.com/modelcontextprotocol/typescript-sdk/blob/main/docs/serving/http.md)
- [SDK migration guide](https://github.com/modelcontextprotocol/typescript-sdk/blob/main/docs/migration/support-2026-07-28.md)
- [MCP transport specification](https://modelcontextprotocol.io/specification/2025-06-18/basic/transports)
- [Vercel MCP guide](https://vercel.com/docs/mcp/build)
- [Vercel Node.js runtime](https://vercel.com/docs/functions/runtimes/node-js)
- [Vercel function configuration](https://vercel.com/docs/functions/configuring-functions)
