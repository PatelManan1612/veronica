import type { VeronicaModule, ModuleSummary } from "../registry/types.js";

export function platformModule(
  listModules: () => ModuleSummary[],
): VeronicaModule {
  return {
    id: "platform",
    description: "VERONICA platform information and planning resources.",
    register(server) {
      server.registerTool(
        "list_modules",
        { description: "List the enabled VERONICA modules." },
        async () => ({
          content: [
            { type: "text", text: JSON.stringify(listModules(), null, 2) },
          ],
        }),
      );
      server.registerResource(
        "platform-info",
        "veronica://platform/info",
        {
          description: "Information about the platform and enabled modules.",
          mimeType: "application/json",
        },
        async (uri) => ({
          contents: [
            {
              uri: uri.href,
              mimeType: "application/json",
              text: JSON.stringify({
                name: "VERONICA",
                modules: listModules(),
              }),
            },
          ],
        }),
      );
      server.registerPrompt(
        "plan_task",
        { description: "Prepare a practical implementation plan for a task." },
        () => ({
          messages: [
            {
              role: "user",
              content: {
                type: "text",
                text: "Review the task requirements, identify dependencies and risks, and propose a concise sequence of implementation and verification steps.",
              },
            },
          ],
        }),
      );
    },
  };
}
