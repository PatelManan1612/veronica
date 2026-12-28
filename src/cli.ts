#!/usr/bin/env node
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { createServer } from "./core/server/server.js";
import type { Logger } from "./core/logging/logger.js";

// The stdio transport reserves stdout for protocol messages.
const log: Logger = {
  info(event, details) {
    console.error(JSON.stringify({ level: "info", event, ...details }));
  },
  error(event, details) {
    console.error(JSON.stringify({ level: "error", event, ...details }));
  },
};

try {
  const server = createServer({ log });
  await server.connect(new StdioServerTransport());
} catch {
  log.error("stdio.start_failed");
  process.exitCode = 1;
}
