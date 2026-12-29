import { spawn } from "node:child_process";
import assert from "node:assert/strict";
import { URL } from "node:url";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";

const port = process.env.SMOKE_PORT ?? "3187";
const server = spawn(process.execPath, ["dist/src/index.js"], {
  env: {
    ...process.env,
    PORT: port,
    VERONICA_MODULES: "platform,engineering-rulebook,engineering-skills",
    RULEBOOK_REPOSITORY: "",
  },
  stdio: ["ignore", "pipe", "pipe"],
});
const client = new Client({ name: "veronica-smoke", version: "1.0.0" });

try {
  await new Promise((resolve, reject) => {
    const timer = setTimeout(
      () => reject(new Error("Server startup timed out")),
      10000,
    );
    server.stdout.on("data", (data) => {
      if (data.toString().includes("local.listening")) {
        clearTimeout(timer);
        resolve();
      }
    });
    server.once("error", (error) => {
      clearTimeout(timer);
      reject(error);
    });
    server.once("exit", (code) => {
      clearTimeout(timer);
      reject(new Error(`Server exited before startup: ${code}`));
    });
  });
  await client.connect(
    new StreamableHTTPClientTransport(
      new URL(`http://127.0.0.1:${port}/api/mcp`),
    ),
  );
  const health = await globalThis.fetch(`http://127.0.0.1:${port}/api/health`);
  assert.equal(health.status, 200);
  assert.equal((await health.json()).status, "ok");
  console.log("PASS health");
  console.log("PASS initialize");
  const tools = await client.listTools();
  assert(tools.tools.some((tool) => tool.name === "list_modules"));
  const result = await client.callTool({ name: "list_modules", arguments: {} });
  assert.equal(result.isError, undefined);
  assert(JSON.stringify(result.content).includes("platform"));
  console.log("PASS tool discovery and invocation");
  assert(tools.tools.some((tool) => tool.name === "get_master_rules"));
  const master = await client.callTool({
    name: "get_master_rules",
    arguments: {},
  });
  assert.equal(master.isError, undefined);
  assert(JSON.stringify(master.content).includes("MASTER.md"));
  const guidance = await client.callTool({
    name: "get_task_guidance",
    arguments: { task: "React frontend components" },
  });
  assert.equal(guidance.isError, undefined);
  assert(JSON.stringify(guidance.content).includes("FRONTEND.md"));
  console.log("PASS rulebook retrieval and task guidance");
  const skills = await client.callTool({ name: "list_engineering_skills", arguments: {} });
  assert.equal(skills.isError, undefined);
  assert(JSON.stringify(skills.content).includes("plan-engineering-work"));
  const skill = await client.callTool({ name: "get_engineering_skill", arguments: { id: "design-tests" } });
  assert.equal(skill.isError, undefined);
  assert(JSON.stringify(skill.content).includes("design-tests"));
  console.log("PASS engineering skill discovery and retrieval");
  const resources = await client.listResources();
  assert(
    resources.resources.some(
      (resource) => resource.uri === "veronica://platform/info",
    ),
  );
  const resource = await client.readResource({
    uri: "veronica://platform/info",
  });
  assert(JSON.stringify(resource.contents).includes("VERONICA"));
  console.log("PASS resource discovery and read");
  const prompts = await client.listPrompts();
  assert(prompts.prompts.some((prompt) => prompt.name === "plan_task"));
  const prompt = await client.getPrompt({ name: "plan_task" });
  assert.equal(prompt.messages.length, 1);
  console.log("PASS prompt discovery and retrieval");
} finally {
  await client.close();
  server.kill();
}
