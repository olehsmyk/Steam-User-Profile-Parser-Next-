import { describe, expect, it } from "vitest";
import { POST } from "@/app/api/steam/fetch/route";

describe("POST /api/steam/fetch contract", () => {
  it("rejects invalid payloads", async () => {
    const request = new Request("http://localhost/api/steam/fetch", {
      method: "POST",
      body: JSON.stringify({ ids: [] }),
      headers: { "content-type": "application/json" }
    });

    const response = await POST(request);
    expect(response.status).toBe(400);
  });
});
