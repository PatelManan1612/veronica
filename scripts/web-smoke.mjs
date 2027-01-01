import { spawn } from "node:child_process";
import assert from "node:assert/strict";
import { URL } from "node:url";
import { Client, StreamableHTTPClientTransport } from "@modelcontextprotocol/client";

const port = process.env.WEB_SMOKE_PORT ?? "3188";
const base = "http://127.0.0.1:" + port;
const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", port, "-H", "127.0.0.1"], {
  env: { ...process.env, VERONICA_MODULES: "platform,engineering-rulebook,engineering-skills", RULEBOOK_REPOSITORY: "" },
  stdio: ["ignore", "pipe", "pipe"],
});
const client = new Client({ name: "veronica-web-smoke", version: "1.0.0" });
try {
  await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("Next startup timed out")), 20000);
    server.stdout.on("data", data => {
      if (data.toString().includes("Ready")) { clearTimeout(timer); resolve(); }
    });
    server.once("error", error => { clearTimeout(timer); reject(error); });
    server.once("exit", code => { clearTimeout(timer); reject(new Error("Next exited: " + code)); });
  });
  for (const [path, expected] of [
    ["/", "Engineering rules and skills"],
    ["/skills", "Engineering skills"],
    ["/manual", "Using VERONICA"],
    ["/connect", "Connect your agent"],
    ["/updates", "Release notes"],
    ["/updates/engineering-skills-enhancement", "Expanded skills, rule bindings and a usage manual"],
    ["/updates/veronica-1-0", "The first VERONICA release"],
    ["/skills/design-api-contracts", "API contracts"],
  ]) {
    const response = await globalThis.fetch(base + path);
    assert.equal(response.status, 200, path);
    assert.ok((await response.text()).includes(expected), path);
    console.log("PASS " + path);
  }
  assert.equal((await globalThis.fetch(base + "/updates/unknown")).status, 404);
  assert.equal((await globalThis.fetch(base + "/api/health")).status, 200);
  for (const path of ["/robots.txt", "/sitemap.xml", "/llms.txt", "/connect"]) {
    const response = await globalThis.fetch(base + path);
    assert.equal(response.status, 200, path);
    assert.ok((await response.text()).includes("https://veronica-lovat.vercel.app"), path);
    console.log("PASS public URL " + path);
  }
  await client.connect(new StreamableHTTPClientTransport(new URL(base + "/api/mcp")));
  for (const [name, args] of [
    ["get_engineering_skill", { id: "design-tests" }],
    ["get_master_rules", {}],
  ]) {
    const result = await client.callTool({ name, arguments: args });
    assert.ok(!result.isError, name + ": " + JSON.stringify(result));
    assert.ok(result.content?.length, name);
    console.log("PASS " + name);
  }
} finally {
  await client.close();
  server.kill();
}
