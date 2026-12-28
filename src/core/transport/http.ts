import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import { createServer } from "../server/server.js";
import { logger } from "../logging/logger.js";

export async function handleMcpRequest(request: Request): Promise<Response> {
  if (request.method !== "POST") {
    return new Response("Method not supported", {
      status: 405,
      headers: { Allow: "POST" },
    });
  }
  let server: ReturnType<typeof createServer> | undefined;
  try {
    server = createServer();
    const transport = new WebStandardStreamableHTTPServerTransport({
      sessionIdGenerator: undefined,
      enableJsonResponse: true,
    });
    await server.connect(transport);
    return await transport.handleRequest(request);
  } catch {
    logger.error("mcp.request_failed");
    return Response.json(
      { error: "Request could not be processed" },
      { status: 500 },
    );
  } finally {
    await server?.close();
  }
}
