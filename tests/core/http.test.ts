import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";
import { describe, expect, it } from "vitest";
import { handleMcpRequest } from "../../src/core/transport/http.js";

describe("MCP HTTP endpoint", () => {
  it("initializes and exposes tools, resources and prompts to the SDK client", async () => {
    const transport = new StreamableHTTPClientTransport(
      new URL("http://localhost/api/mcp"),
      {
        fetch: async (input, init) =>
          handleMcpRequest(new Request(input, init)),
      },
    );
    const client = new Client({ name: "test-client", version: "1.0.0" });
    try {
      await client.connect(transport);
      expect(
        (await client.listTools()).tools.map((tool) => tool.name),
      ).toContain("list_modules");
      const result = await client.callTool({
        name: "list_modules",
        arguments: {},
      });
      expect(result.content).toEqual([
        { type: "text", text: expect.stringContaining("platform") },
      ]);
      const resources = await client.listResources();
      expect(resources.resources[0]?.uri).toBe("veronica://platform/info");
      const resource = await client.readResource({
        uri: "veronica://platform/info",
      });
      expect(resource.contents[0]).toMatchObject({
        mimeType: "application/json",
      });
      expect((await client.listPrompts()).prompts[0]?.name).toBe("plan_task");
      expect(
        (await client.getPrompt({ name: "plan_task" })).messages,
      ).toHaveLength(1);
    } finally {
      await client.close();
    }
  });

  it("returns method not allowed for unsupported methods", async () => {
    const response = await handleMcpRequest(
      new Request("http://localhost/api/mcp"),
    );
    expect(response.status).toBe(405);
  });
});
