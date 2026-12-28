import { resolve } from "node:path";
import { describe, expect, it, vi } from "vitest";
import { catalog } from "../../src/modules/engineering-rulebook/catalog.js";
import {
  GitHubRulebookProvider,
  LocalRulebookProvider,
} from "../../src/modules/engineering-rulebook/provider.js";
import { RulebookService } from "../../src/modules/engineering-rulebook/service.js";

describe("engineering rulebook", () => {
  it("loads supplied files and returns matching guidance", async () => {
    const provider = new LocalRulebookProvider(
      resolve("content/engineering-rulebook"),
    );
    const service = new RulebookService(provider);
    const snapshot = await service.snapshot();
    expect(snapshot.files.size).toBe(catalog.length);
    expect((await service.getRule("MASTER.md")).content.length).toBeGreaterThan(
      0,
    );
    expect(
      (await service.guidance("React frontend components", 3)).some(
        (rule) => rule.path === "rules/FRONTEND.md",
      ),
    ).toBe(true);
    expect((await service.version()).source).toContain("local:");
  });

  it("reuses a loaded snapshot until it expires", async () => {
    const load = vi.fn(async () => ({
      source: "fixture",
      version: "1",
      commit: null,
      files: new Map([["MASTER.md", "Example"]]),
    }));
    const service = new RulebookService({ load }, 1000);
    await Promise.all([service.snapshot(), service.snapshot()]);
    await service.snapshot();
    expect(load).toHaveBeenCalledTimes(1);
  });

  it("reloads expired snapshots and retries after a failed load", async () => {
    const clock = vi.spyOn(Date, "now").mockReturnValue(1000);
    const snapshot = {
      source: "fixture",
      version: "1",
      commit: null,
      files: new Map([["MASTER.md", "Example"]]),
    };
    const load = vi
      .fn()
      .mockResolvedValueOnce(snapshot)
      .mockRejectedValueOnce(new Error("Source unavailable"))
      .mockResolvedValueOnce({ ...snapshot, version: "2" });
    try {
      const service = new RulebookService({ load }, 100);
      expect((await service.snapshot()).version).toBe("1");
      clock.mockReturnValue(1101);
      await expect(service.snapshot()).rejects.toThrow("Source unavailable");
      expect((await service.snapshot()).version).toBe("2");
      expect(load).toHaveBeenCalledTimes(3);
    } finally {
      clock.mockRestore();
    }
  });

  it("loads a GitHub snapshot at the resolved commit", async () => {
    const commit = "a".repeat(40);
    const fetchMock = vi.fn(async (url: string) => {
      if (url.startsWith("https://api.github.com/"))
        return Response.json({ sha: commit });
      return new Response("Example content");
    });
    vi.stubGlobal("fetch", fetchMock);
    try {
      const snapshot = await new GitHubRulebookProvider(
        "example",
        "rulebook",
        "main",
      ).load();
      expect(snapshot.commit).toBe(commit);
      expect(snapshot.files.size).toBe(catalog.length);
      expect(fetchMock).toHaveBeenCalledTimes(catalog.length + 1);
      expect(
        fetchMock.mock.calls.slice(1).every(([url]) => url.includes(commit)),
      ).toBe(true);
    } finally {
      vi.unstubAllGlobals();
    }
  });
});
