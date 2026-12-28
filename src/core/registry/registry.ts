import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import type { Logger } from "../logging/logger.js";
import type { ModuleSummary, VeronicaModule } from "./types.js";

export class ModuleRegistry {
  private readonly modules = new Map<string, VeronicaModule>();

  constructor(modules: readonly VeronicaModule[], enabled: readonly string[]) {
    const available = new Map<string, VeronicaModule>();
    for (const module of modules) {
      if (available.has(module.id))
        throw new Error(`Duplicate module: ${module.id}`);
      available.set(module.id, module);
    }
    for (const id of enabled) {
      const module = available.get(id);
      if (!module) throw new Error(`Unknown module: ${id}`);
      if (this.modules.has(id))
        throw new Error(`Duplicate enabled module: ${id}`);
      this.modules.set(id, module);
    }
  }

  list(): ModuleSummary[] {
    return [...this.modules.values()].map(({ id, description }) => ({
      id,
      description,
    }));
  }

  register(server: McpServer, log: Logger): void {
    for (const module of this.modules.values()) {
      try {
        module.register(server);
        log.info("module.registered", { module: module.id });
      } catch (error) {
        log.error("module.registration_failed", { module: module.id });
        // Registration can mutate the server. Fail this instance rather than expose partial capabilities.
        throw new Error(`Could not register module ${module.id}`, {
          cause: error,
        });
      }
    }
  }
}
