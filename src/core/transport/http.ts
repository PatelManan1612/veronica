import { createMcpHandler } from "@modelcontextprotocol/server";
import { createServer } from "../server/server.js";
import { logger } from "../logging/logger.js";

const handler = createMcpHandler(() => createServer(), {
  onerror: (error) => logger.error("mcp.request_failed", { message: error.message }),
});

export function handleMcpRequest(request: Request): Promise<Response> {
  return handler.fetch(request);
}
