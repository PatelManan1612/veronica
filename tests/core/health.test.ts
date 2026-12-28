import { describe, expect, it } from "vitest";
import { handleHealthRequest } from "../../src/core/transport/health.js";

describe("health endpoint", () => {
  it("reports the application identity", async () => {
    const response = handleHealthRequest(
      new Request("http://localhost/api/health"),
    );
    expect(response.status).toBe(200);
    expect(await response.json()).toMatchObject({
      status: "ok",
      name: "veronica",
    });
  });

  it("supports HEAD and reports unsupported methods", () => {
    expect(
      handleHealthRequest(
        new Request("http://localhost/api/health", { method: "HEAD" }),
      ).status,
    ).toBe(200);
    expect(
      handleHealthRequest(
        new Request("http://localhost/api/health", { method: "POST" }),
      ).status,
    ).toBe(405);
  });
});
