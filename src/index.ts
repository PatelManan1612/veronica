import { createServer } from "node:http";
import { loadConfig } from "./core/config/config.js";
import { logger } from "./core/logging/logger.js";
import { handleMcpRequest } from "./core/transport/http.js";
import { handleHealthRequest } from "./core/transport/health.js";

const { port } = loadConfig();
const server = createServer(async (req, res) => {
  if (req.url?.split("?")[0] === "/api/health") {
    const response = handleHealthRequest(
      new Request(`http://127.0.0.1:${port}/api/health`, {
        method: req.method ?? "GET",
      }),
    );
    res.writeHead(response.status, Object.fromEntries(response.headers));
    res.end(Buffer.from(await response.arrayBuffer()));
    return;
  }
  if (req.url?.split("?")[0] !== "/api/mcp") {
    res.writeHead(404).end();
    return;
  }
  try {
    const chunks: Buffer[] = [];
    for await (const chunk of req) chunks.push(Buffer.from(chunk));
    const headers = new Headers();
    for (const [name, value] of Object.entries(req.headers)) {
      if (Array.isArray(value))
        value.forEach((part) => headers.append(name, part));
      else if (value !== undefined) headers.set(name, value);
    }
    const method = req.method ?? "GET";
    const request = new Request(`http://127.0.0.1:${port}/api/mcp`, {
      method,
      headers,
      body:
        method === "GET" || method === "HEAD"
          ? undefined
          : Buffer.concat(chunks),
    });
    const response = await handleMcpRequest(request);
    res.writeHead(response.status, Object.fromEntries(response.headers));
    res.end(Buffer.from(await response.arrayBuffer()));
  } catch {
    logger.error("local.request_failed");
    if (!res.headersSent) res.writeHead(500);
    res.end();
  }
});
server.listen(port, "127.0.0.1", () =>
  logger.info("local.listening", { port }),
);
