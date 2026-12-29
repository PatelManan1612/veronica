import { z } from "zod";

const configSchema = z.object({
  port: z.coerce.number().int().min(1).max(65535).default(3000),
  enabledModules: z
    .array(z.string().min(1))
    .default(["platform", "engineering-rulebook", "engineering-skills"]),
});

export function loadConfig(env: Record<string, string | undefined> = process.env) {
  return configSchema.parse({
    port: env.PORT,
    enabledModules: env.VERONICA_MODULES?.split(",").map((id) => id.trim()),
  });
}
