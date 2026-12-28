import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";

export interface VeronicaModule {
  id: string;
  description: string;
  register(server: McpServer): void;
}

export interface ModuleSummary {
  id: string;
  description: string;
}
