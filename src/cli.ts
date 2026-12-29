#!/usr/bin/env node
import { serveStdio } from "@modelcontextprotocol/server/stdio";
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
  serveStdio(() => createServer({ log }), {
    onerror: (error) => log.error("stdio.request_failed", { message: error.message }),
  });
} catch {
  log.error("stdio.start_failed");
  process.exitCode = 1;
}
