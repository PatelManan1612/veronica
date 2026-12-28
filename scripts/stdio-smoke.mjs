import assert from "node:assert/strict";
import { fileURLToPath, URL } from "node:url";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";

const cli = process.env.VERONICA_CLI ?? fileURLToPath(new URL("../dist/src/cli.js", import.meta.url));
const transport = new StdioClientTransport({
  command: process.execPath,
  args: [cli],
  env: { ...process.env, VERONICA_MODULES: "platform,engineering-rulebook", RULEBOOK_REPOSITORY: "" },
  stderr: "pipe",
});
const client = new Client({ name: "veronica-stdio-smoke", version: "1.0.0" });
try {
  await client.connect(transport);
  const tools = await client.listTools();
  assert(tools.tools.some((tool) => tool.name === "get_master_rules"));
  const result = await client.callTool({ name: "get_master_rules", arguments: {} });
  assert.equal(result.isError, undefined);
  assert(JSON.stringify(result.content).includes("MASTER.md"));
  const resource = await client.readResource({ uri: "veronica://rulebook/overview" });
  assert(resource.contents.length > 0);
  console.log("PASS stdio initialization, rulebook tool and resource");
} finally {
  await client.close();
}
