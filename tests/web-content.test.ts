import { describe, expect, it } from "vitest";
import { skillIds } from "../src/modules/engineering-skills/catalog.js";
import { skills, updates } from "../web/content.js";

describe("public site content", () => {
  it("lists every MCP skill exactly once", () => {
    expect([...skills.map(skill => skill.id)].sort()).toEqual([...skillIds].sort());
  });

  it("provides unique, route-safe announcement slugs", () => {
    const slugs = updates.map(update => update.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
  });
});
