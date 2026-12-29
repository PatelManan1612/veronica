import { describe, expect, it } from "vitest";
import { ModuleRegistry } from "../../src/core/registry/registry.js";
import { loadConfig } from "../../src/core/config/config.js";
import type { VeronicaModule } from "../../src/core/registry/types.js";

const example: VeronicaModule = {
  id: "example",
  description: "Example module",
  register() {},
};

describe("module registry", () => {
  it("lists only enabled modules", () => {
    expect(new ModuleRegistry([example], ["example"]).list()).toEqual([
      { id: "example", description: "Example module" },
    ]);
    expect(new ModuleRegistry([example], []).list()).toEqual([]);
  });

  it("rejects duplicate and unknown modules", () => {
    expect(() => new ModuleRegistry([example, example], [])).toThrow(
      "Duplicate module",
    );
    expect(() => new ModuleRegistry([example], ["missing"])).toThrow(
      "Unknown module",
    );
    expect(() => new ModuleRegistry([example], ["example", "example"])).toThrow(
      "Duplicate enabled",
    );
  });
});

describe("configuration", () => {
  it("loads defaults and configured modules", () => {
    expect(loadConfig({})).toEqual({
      port: 3000,
      enabledModules: ["platform", "engineering-rulebook", "engineering-skills"],
    });
    expect(
      loadConfig({ PORT: "4000", VERONICA_MODULES: "platform, example" }),
    ).toEqual({
      port: 4000,
      enabledModules: ["platform", "example"],
    });
    expect(() => loadConfig({ PORT: "invalid" })).toThrow();
  });
});
