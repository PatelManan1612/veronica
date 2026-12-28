import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { catalog } from "./catalog.js";

export interface RulebookSnapshot {
  source: string;
  version: string;
  commit: string | null;
  files: Map<string, string>;
}

export interface RulebookProvider {
  load(): Promise<RulebookSnapshot>;
}

export class LocalRulebookProvider implements RulebookProvider {
  constructor(private readonly directory: string) {}

  async load(): Promise<RulebookSnapshot> {
    const files = await Promise.all(
      catalog.map(
        async ({ path }) =>
          [
            path,
            await readFile(resolve(this.directory, path), "utf8"),
          ] as const,
      ),
    );
    return {
      source: "local:universal-ai-engineering-rulebook",
      version: "local",
      commit: null,
      files: new Map(files),
    };
  }
}

export class GitHubRulebookProvider implements RulebookProvider {
  constructor(
    private readonly owner: string,
    private readonly repository: string,
    private readonly branch: string,
    private readonly directory = "",
  ) {}

  async load(): Promise<RulebookSnapshot> {
    const repo = `${encodeURIComponent(this.owner)}/${encodeURIComponent(this.repository)}`;
    const response = await fetch(
      `https://api.github.com/repos/${repo}/commits/${encodeURIComponent(this.branch)}`,
      {
        headers: { Accept: "application/vnd.github+json" },
        signal: AbortSignal.timeout(15000),
      },
    );
    if (!response.ok)
      throw new Error(`GitHub commit request failed (${response.status})`);
    const data: unknown = await response.json();
    if (
      !data ||
      typeof data !== "object" ||
      !("sha" in data) ||
      typeof data.sha !== "string" ||
      !/^[a-f0-9]{40}$/i.test(data.sha)
    ) {
      throw new Error("GitHub returned an invalid commit");
    }
    const commit = data.sha;
    const prefix = this.directory
      ? `${this.directory.replace(/^\/+|\/+$/g, "")}/`
      : "";
    const files = await Promise.all(
      catalog.map(async ({ path }) => {
        const file = `${prefix}${path}`
          .split("/")
          .map(encodeURIComponent)
          .join("/");
        const result = await fetch(
          `https://raw.githubusercontent.com/${repo}/${commit}/${file}`,
          {
            signal: AbortSignal.timeout(15000),
          },
        );
        if (!result.ok)
          throw new Error(
            `GitHub file request failed (${result.status}): ${path}`,
          );
        return [path, await result.text()] as const;
      }),
    );
    return {
      source: `https://github.com/${repo}`,
      version: commit,
      commit,
      files: new Map(files),
    };
  }
}
