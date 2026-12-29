import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { loadConfig } from "../config/config.js";
import { logger, type Logger } from "../logging/logger.js";
import { ModuleRegistry } from "../registry/registry.js";
import type { VeronicaModule } from "../registry/types.js";
import { platformModule } from "./platform.js";
import { engineeringRulebookModule } from "../../modules/engineering-rulebook/index.js";
import { platformIdentity } from "../config/identity.js";
import { engineeringSkillsModule } from "../../modules/engineering-skills/index.js";

let rulebookModule: VeronicaModule | undefined;

export function createServer(
  options: {
    enabledModules?: string[];
    modules?: VeronicaModule[];
    log?: Logger;
  } = {},
) {
  const log = options.log ?? logger;
  const platform = platformModule(() => registry.list());
  const registry: ModuleRegistry = new ModuleRegistry(
    [
      platform,
      (rulebookModule ??= engineeringRulebookModule()),
      engineeringSkillsModule(),
      ...(options.modules ?? []),
    ],
    options.enabledModules ?? loadConfig().enabledModules,
  );
  const server = new McpServer(platformIdentity);
  registry.register(server, log);
  return server;
}
