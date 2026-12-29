import { resolve } from "node:path";
import { contentRoot } from "../../core/content-root.js";
import { z } from "zod";
import type { VeronicaModule } from "../../core/registry/types.js";
import { catalog } from "./catalog.js";
import { GitHubRulebookProvider, LocalRulebookProvider } from "./provider.js";
import { RulebookService } from "./service.js";

function createRulebookService(env: NodeJS.ProcessEnv) {
  if (env.RULEBOOK_REPOSITORY) {
    const parts = env.RULEBOOK_REPOSITORY.split("/");
    if (parts.length !== 2 || !parts[0] || !parts[1]) {
      throw new Error(
        "RULEBOOK_REPOSITORY must have the form owner/repository",
      );
    }
    return new RulebookService(
      new GitHubRulebookProvider(
        parts[0],
        parts[1],
        env.RULEBOOK_BRANCH ?? "main",
        env.RULEBOOK_DIRECTORY ?? "",
      ),
    );
  }
  return new RulebookService(
    new LocalRulebookProvider(
      resolve(contentRoot(import.meta.url), "content/engineering-rulebook"),
    ),
  );
}

export function engineeringRulebookModule(
  env: NodeJS.ProcessEnv = process.env,
): VeronicaModule {
  const service = createRulebookService(env);
  const result = (value: unknown) => ({
    content: [{ type: "text" as const, text: JSON.stringify(value, null, 2) }],
  });
  const overview = async () => ({
    purpose: "Reusable engineering guidance for AI coding agents.",
    categories: [
      ...new Set(
        catalog
          .filter((entry) => entry.category !== "template")
          .map((entry) => entry.category),
      ),
    ],
    templates: catalog
      .filter((entry) => entry.category === "template")
      .map((entry) => entry.path),
    usage: "Read MASTER.md and select relevant specialist files for the task.",
    ...(await service.version()),
  });
  return {
    id: "engineering-rulebook",
    description: "Universal AI Engineering Rulebook.",
    register(server) {
      server.registerTool(
        "get_rulebook_overview",
        { description: "Describe the rulebook and its categories." },
        async () => result(await overview()),
      );
      server.registerTool(
        "get_master_rules",
        { description: "Read the universal master rules." },
        async () => result(await service.getRule("MASTER.md")),
      );
      server.registerTool(
        "list_rules",
        {
          description: "List rulebook files, optionally filtered by category.",
          inputSchema: { category: z.string().optional() },
        },
        async ({ category }) =>
          result(
            catalog.filter((entry) => !category || entry.category === category),
          ),
      );
      server.registerTool(
        "get_rule",
        {
          description: "Read a rulebook file by its catalog path.",
          inputSchema: { path: z.string() },
        },
        async ({ path }) => result(await service.getRule(path)),
      );
      server.registerTool(
        "search_rules",
        {
          description: "Search rulebook files by keyword.",
          inputSchema: {
            query: z.string().min(1),
            limit: z.number().int().min(1).max(19).default(5),
          },
        },
        async ({ query, limit }) => result(await service.search(query, limit)),
      );
      server.registerTool(
        "get_task_guidance",
        {
          description: "Find relevant rule content for a task description.",
          inputSchema: {
            task: z.string().min(1),
            limit: z.number().int().min(1).max(19).default(4),
          },
        },
        async ({ task, limit }) => result(await service.guidance(task, limit)),
      );
      server.registerTool(
        "get_rulebook_version",
        { description: "Report the rulebook source and cached version." },
        async () => result(await service.version()),
      );
      server.registerResource(
        "rulebook-overview",
        "veronica://rulebook/overview",
        {
          description: "Rulebook overview and source information.",
          mimeType: "application/json",
        },
        async (uri) => ({
          contents: [
            {
              uri: uri.href,
              mimeType: "application/json",
              text: JSON.stringify(await overview()),
            },
          ],
        }),
      );
      server.registerPrompt(
        "engineering_task",
        {
          description: "Plan an engineering task using the rulebook.",
          argsSchema: { task: z.string().min(1) },
        },
        ({ task }) => ({
          messages: [
            {
              role: "user",
              content: {
                type: "text",
                text: `For this task, read MASTER.md and use get_task_guidance to select applicable rulebook files. Task: ${task}`,
              },
            },
          ],
        }),
      );
    },
  };
}
