import { readFile, readdir } from "node:fs/promises";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { skillIds } from "../../src/modules/engineering-skills/catalog.js";
import { skillRuleBindings } from "../../src/modules/engineering-skills/rule-bindings.js";
import { catalog } from "../../src/modules/engineering-rulebook/catalog.js";

describe("engineering skills", () => {
  it("ships a matching skill and example for each catalog entry", async () => {
    const root = resolve("skills");
    const folders = (await readdir(root, { withFileTypes: true }))
      .filter((entry) => entry.isDirectory()).map((entry) => entry.name);
    expect(folders.sort()).toEqual([...skillIds].sort());
    for (const id of skillIds) {
      expect(id).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
      expect(id.length).toBeLessThanOrEqual(64);
      expect(id).not.toBe("anthropic-skills");
      const markdown = await readFile(resolve(root, id, "SKILL.md"), "utf8");
      const match = markdown.match(/^---\r?\n([\s\S]*?)\r?\n---/);
      expect(match).toBeTruthy();
      const fields = new Map<string, string>();
      for (const line of (match?.[1] ?? "").split(/\r?\n/)) {
        const separator = line.indexOf(":");
        if (separator > 0) {
          fields.set(line.slice(0, separator).trim(), line.slice(separator + 1).trim());
        }
      }
      expect(fields.get("name")).toBe(id);
      const raw = fields.get("description");
      expect(raw).toBeTruthy();
      const description: unknown = raw?.startsWith('"') ? JSON.parse(raw) : raw;
      expect(typeof description).toBe("string");
      expect(String(description).length).toBeGreaterThan(20);
      expect(String(description).length).toBeLessThanOrEqual(1024);
      expect(markdown.split(/\r?\n/).length).toBeLessThan(500);
      expect(markdown).toContain("references/example.md");
      expect((await readFile(resolve(root, id, "references/example.md"), "utf8")).length).toBeGreaterThan(0);
      const boundRules = skillRuleBindings[id];
      expect(boundRules.length).toBeGreaterThan(0);
      expect(boundRules).toContain("MASTER.md");
      for (const path of boundRules) {
        expect(catalog.some((entry) => entry.path === path)).toBe(true);
        expect(markdown).toContain(`\`${path}\``);
        expect((await readFile(resolve("content/engineering-rulebook", path), "utf8")).length).toBeGreaterThan(0);
      }
    }
  });

  it("binds every skill in the rulebook mapping rule", async () => {
    const mapping = await readFile(
      resolve("content/engineering-rulebook/rules/SKILL-RULE-BINDINGS.md"),
      "utf8",
    );
    expect(catalog.some((entry) => entry.path === "rules/SKILL-RULE-BINDINGS.md")).toBe(true);
    for (const id of skillIds) {
      expect(mapping).toContain(`\`${id}\``);
    }
  });
});
