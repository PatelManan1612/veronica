import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { contentRoot } from "../../core/content-root.js";
import { z } from "zod";
import type { VeronicaModule } from "../../core/registry/types.js";
import { skillIds, type SkillId } from "./catalog.js";
import { skillRuleBindings } from "./rule-bindings.js";

const root = resolve(contentRoot(import.meta.url), "skills");
const readSkillFile = (id: SkillId, example = false) =>
  readFile(
    resolve(root, id, example ? "references/example.md" : "SKILL.md"),
    "utf8",
  );

function frontmatter(markdown: string) {
  const match = markdown.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match?.[1]) return new Map<string, string>();
  const fields = new Map<string, string>();
  for (const line of match[1].split(/\r?\n/)) {
    const separator = line.indexOf(":");
    if (separator > 0) {
      fields.set(line.slice(0, separator).trim(), line.slice(separator + 1).trim());
    }
  }
  return fields;
}

function describeSkill(id: SkillId, markdown: string) {
  const fields = frontmatter(markdown);
  const name = fields.get("name");
  const raw = fields.get("description");
  if (name !== id || !raw) throw new Error(`Invalid skill metadata: ${id}`);
  const description: unknown = raw?.startsWith('"') ? JSON.parse(raw) : raw;
  if (typeof description !== "string" || !description.trim()) {
    throw new Error(`Invalid description: ${id}`);
  }
  return {
    id,
    description,
    rules: skillRuleBindings[id],
    uri: `veronica://skills/${id}`,
    skillUri: `skill://${id}/SKILL.md`,
  };
}

async function listSkills() {
  return Promise.all(skillIds.map(async (id) => describeSkill(id, await readSkillFile(id))));
}

export function engineeringSkillsModule(): VeronicaModule {
  return {
    id: "engineering-skills",
    description: "Portable engineering Agent Skills and worked examples.",
    register(server) {
      server.registerTool("list_engineering_skills", {
        description: "List portable engineering skills, optionally matching a keyword.",
        inputSchema: { query: z.string().optional() },
      }, async ({ query }) => {
        const skills = await listSkills();
        const term = query?.trim().toLowerCase();
        const matches = term
          ? skills.filter((skill) => `${skill.id} ${skill.description}`.toLowerCase().includes(term))
          : skills;
        return { content: [{ type: "text", text: JSON.stringify(matches, null, 2) }] };
      });
      server.registerTool("get_engineering_skill", {
        description: "Read a portable engineering skill and its worked example.",
        inputSchema: { id: z.enum(skillIds) },
      }, async ({ id }) => {
        const markdown = await readSkillFile(id);
        return { content: [{ type: "text", text: JSON.stringify({
          ...describeSkill(id, markdown), markdown,
          example: await readSkillFile(id, true),
          exampleUri: `veronica://skills/${id}/example`,
        }, null, 2) }] };
      });
      server.registerResource("engineering-skills", "veronica://skills/index", {
        description: "Engineering skill catalog.",
        mimeType: "application/json",
      }, async (uri) => ({
        contents: [{ uri: uri.href, mimeType: "application/json", text: JSON.stringify(await listSkills()) }],
      }));
      for (const id of skillIds) {
        for (const example of [false, true]) {
          server.registerResource(
            `${id}${example ? "-example" : ""}`,
            `veronica://skills/${id}${example ? "/example" : ""}`,
            { description: example ? "Worked skill example." : "Agent Skill instructions.", mimeType: "text/markdown" },
            async (uri) => ({
              contents: [{ uri: uri.href, mimeType: "text/markdown", text: await readSkillFile(id, example) }],
            }),
          );
        }
      }
    },
  };
}
