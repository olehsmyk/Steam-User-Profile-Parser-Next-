import { describe, expect, it, vi } from "vitest";
import { fetchSteamDataAction } from "@/app/actions/fetchSteamData";
import { initialSteamActionState } from "@/lib/steam/actionState";

vi.mock("@/lib/steam/fetchAndNormalize", () => {
  return {
    fetchAndNormalizeSteamApps: vi.fn(async (ids: number[]) => ({
      requested: ids.length,
      successCount: ids.length,
      failedCount: 0,
      data: [],
      failed: []
    }))
  };
});

describe("fetchSteamDataAction", () => {
  it("returns validation error for invalid IDs", async () => {
    const formData = new FormData();
    formData.set("idsRaw", "abc");

    const result = await fetchSteamDataAction(initialSteamActionState, formData);
    expect(result.ok).toBe(false);
    expect(result.message).toContain("valid positive integer");
  });

  it("returns successful shape for valid IDs", async () => {
    const formData = new FormData();
    formData.set("idsRaw", "570, 730");

    const result = await fetchSteamDataAction(initialSteamActionState, formData);
    expect(result.ok).toBe(true);
    expect(result.parsedCount).toBe(2);
    expect(result.result?.requested).toBe(2);
  });
});
