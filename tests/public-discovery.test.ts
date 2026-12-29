import { readFile } from "node:fs/promises";
import { describe, expect, it } from "vitest";
import { publicMcpUrl, publicSiteUrl, repositoryUrl } from "../web/site.js";

describe("public discovery metadata", () => {
  it("keeps the registry manifest aligned with the public site and release", async () => {
    const manifest = JSON.parse(await readFile("server.json", "utf8"));
    const pkg = JSON.parse(await readFile("package.json", "utf8"));
    expect(manifest.websiteUrl).toBe(publicSiteUrl);
    expect(manifest.remotes).toEqual([{ type: "streamable-http", url: publicMcpUrl }]);
    expect(manifest.repository.url).toBe(repositoryUrl);
    expect(manifest.version).toBe(pkg.version);
    expect(pkg.homepage).toBe(publicSiteUrl);
  });
});
