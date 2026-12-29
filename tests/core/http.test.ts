import { Client, StreamableHTTPClientTransport } from "@modelcontextprotocol/client";
import { SkillsClient } from "@modelcontextprotocol/client/ext/skills";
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
      const skills = new SkillsClient(client);
      expect(skills.supported).toBe(true);
      expect(skills.directoryRead).toBe(true);
      const { skills: entries, invalid } = await skills.list();
      expect(invalid).toEqual([]);
      expect(entries).toHaveLength(11);
      expect(entries[0]?.frontmatter.name).toBe(entries[0]?.uri.split("/").at(-2));
      const instructions = await skills.read(entries[0]!);
      expect(instructions.verified).toBe(true);
      expect(instructions.frontmatter).toEqual(entries[0]?.frontmatter);
      const example = await skills.read(entries[0]!, "references/example.md");
      expect(example.verified).toBe(true);
      expect((await skills.get(entries[0]!.uri)).skill.uri).toBe(entries[0]?.uri);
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
