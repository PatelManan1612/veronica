import { catalog } from "./catalog.js";
import type { RulebookProvider, RulebookSnapshot } from "./provider.js";

export class RulebookService {
  private cached?: { snapshot: RulebookSnapshot; refreshedAt: number };
  private pending?: Promise<RulebookSnapshot>;

  constructor(
    private readonly provider: RulebookProvider,
    private readonly ttlMs = 300_000,
  ) {}

  async snapshot(): Promise<RulebookSnapshot> {
    if (this.cached && Date.now() - this.cached.refreshedAt < this.ttlMs)
      return this.cached.snapshot;
    if (!this.pending) {
      this.pending = this.provider
        .load()
        .then((snapshot) => {
          this.cached = { snapshot, refreshedAt: Date.now() };
          return snapshot;
        })
        .finally(() => {
          this.pending = undefined;
        });
    }
    return this.pending;
  }

  async version() {
    const snapshot = await this.snapshot();
    return {
      source: snapshot.source,
      version: snapshot.version,
      commit: snapshot.commit,
      refreshedAt: this.cached
        ? new Date(this.cached.refreshedAt).toISOString()
        : null,
    };
  }

  async getRule(path: string) {
    const entry = catalog.find((item) => item.path === path);
    if (!entry) throw new Error("Unknown rulebook file");
    const snapshot = await this.snapshot();
    const content = snapshot.files.get(entry.path);
    if (content === undefined) throw new Error("Rulebook file unavailable");
    return {
      ...entry,
      content,
      source: snapshot.source,
      commit: snapshot.commit,
    };
  }

  async search(query: string, limit: number) {
    const stopWords = new Set([
      "the",
      "and",
      "for",
      "with",
      "from",
      "that",
      "this",
      "a",
      "an",
      "to",
      "of",
      "in",
      "create",
      "build",
    ]);
    const terms = [
      ...new Set(
        query
          .toLowerCase()
          .split(/\W+/)
          .filter((term) => term.length > 1 && !stopWords.has(term)),
      ),
    ];
    if (!terms.length) return [];
    const snapshot = await this.snapshot();
    return catalog
      .map((entry) => {
        const metadata =
          `${entry.path} ${entry.category} ${entry.topics}`.toLowerCase();
        const content = (snapshot.files.get(entry.path) ?? "").toLowerCase();
        const score = terms.reduce(
          (sum, term) =>
            sum +
            3 * Number(metadata.includes(term)) +
            Number(content.includes(term)),
          0,
        );
        return {
          path: entry.path,
          category: entry.category,
          score,
          source: snapshot.source,
          commit: snapshot.commit,
        };
      })
      .filter((match) => match.score > 0)
      .sort((a, b) => b.score - a.score || a.path.localeCompare(b.path))
      .slice(0, limit);
  }

  async guidance(task: string, limit: number) {
    const matches = await this.search(task, limit);
    return Promise.all(matches.map(({ path }) => this.getRule(path)));
  }
}
