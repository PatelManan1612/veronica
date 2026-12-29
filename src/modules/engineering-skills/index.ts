import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { contentRoot } from "../../core/content-root.js";
import { z } from "zod";
import type { VeronicaModule } from "../../core/registry/types.js";
import { skillIds, type SkillId } from "./catalog.js";

const root = resolve(contentRoot(import.meta.url), "skills");
const readSkillFile = (id: SkillId, example = false) =>
  readFile(
    resolve(root, id, example ? "references/example.md" : "SKILL.md"),
    "utf8",
  );

function describeSkill(id: SkillId, markdown: string) {
  const match = markdown.match(/^---\r?\nname: ([^\r\n]+)\r?\ndescription: ([^\r\n]+)\r?\n---/);
  if (!match || match[1] !== id || !match[2]) throw new Error(`Invalid skill metadata: ${id}`);
  const description: unknown = JSON.parse(match[2]);
  if (typeof description !== "string") throw new Error(`Invalid description: ${id}`);
  return { id, description, uri: `veronica://skills/${id}` };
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
