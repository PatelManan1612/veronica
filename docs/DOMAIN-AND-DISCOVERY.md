# Domain and public discovery

## Current public address

The website and MCP connection guide use https://veronica-lovat.vercel.app. The MCP endpoint is https://veronica-lovat.vercel.app/api/mcp. Connection examples deliberately use this address even when the website runs locally or on a preview deployment.

Public site metadata, sitemap, robots and the text discovery page use the origin in `web/site.ts`. The MCP Registry manifest is `server.json`. Keep its URLs and version aligned with the deployed release and `package.json`.

## JS.ORG application

The proposed address is **veronica.js.org**. Approval depends on JS.ORG review and availability.

1. Deploy the website and confirm the Vercel URL, connection guide and MCP tools work.
2. In the Vercel project, open Settings → Domains and add `veronica.js.org`. Record the CNAME target shown by Vercel.
3. Fork [JS.ORG](https://github.com/js-org/js.org) and add an alphabetical entry to `cnames_active.js` using the target Vercel specifies. Existing Vercel entries commonly use `cname.vercel-dns.com`; confirm the correct target and current JS.ORG conventions before submitting.
4. Open a pull request titled `Add veronica.js.org` against the upstream master branch. Include the Vercel website, GitHub repository and a description of the TypeScript MCP project.
5. After approval and DNS activation, confirm Vercel shows the domain as configured and test the website and MCP connection on it.

See [JS.ORG requirements](https://github.com/js-org/js.org/blob/master/README.md), [contribution instructions](https://github.com/js-org/js.org/blob/master/CONTRIBUTING.md), and [Vercel domain setup](https://vercel.com/docs/domains/working-with-domains/add-a-domain).

Once the domain is working, change `web/site.ts`, `server.json`, the package homepage and relevant documentation to the permanent address. The website metadata and connection examples follow `web/site.ts`.

## MCP Registry

`server.json` describes the remote Streamable HTTP server for a future registry submission. It has not been published. Verify the deployed endpoint, release version and namespace eligibility before submitting. The registry listing is a separate step from obtaining a domain.

See [remote server publishing](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/main/docs/registry/remote-servers.mdx).

## Open-source distribution

Choose a license for the project and verify redistribution rights for supplied rulebook content before adding license terms. The npm package currently has `private: true`, which prevents npm publication. A remote-only registry listing does not require an npm package. Change that setting only when intentionally preparing an npm release.

