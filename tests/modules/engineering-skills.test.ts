import { readFile, readdir } from "node:fs/promises";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { skillIds } from "../../src/modules/engineering-skills/catalog.js";

describe("engineering skills", () => {
  it("ships a matching skill and example for each catalog entry", async () => {
    const root = resolve("skills");
    const folders = (await readdir(root, { withFileTypes: true }))
      .filter((entry) => entry.isDirectory()).map((entry) => entry.name);
    expect(folders.sort()).toEqual([...skillIds].sort());
    for (const id of skillIds) {
      expect(id).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
      expect(id.length).toBeLessThanOrEqual(64);
      const markdown = await readFile(resolve(root, id, "SKILL.md"), "utf8");
      const match = markdown.match(/^---\r?\nname: ([^\r\n]+)\r?\ndescription: ([^\r\n]+)\r?\n---/);
      expect(match?.[1]).toBe(id);
      const description: unknown = JSON.parse(match?.[2] ?? "null");
      expect(typeof description).toBe("string");
      expect(String(description).length).toBeGreaterThan(20);
      expect(String(description).length).toBeLessThanOrEqual(1024);
      expect(markdown).toContain("references/example.md");
      expect((await readFile(resolve(root, id, "references/example.md"), "utf8")).length).toBeGreaterThan(0);
    }
  });
});
