import { describe, expect, it } from "vitest";
import { normalizeSteamApp } from "@/lib/steam/normalize";

describe("normalizeSteamApp", () => {
  it("maps Steam response fields into export shape", () => {
    const normalized = normalizeSteamApp({
      name: "Sample Game",
      type: "game",
      steam_appid: 123,
      developers: ["Dev A", "Dev B"],
      publishers: ["Pub A"],
      price_overview: {
        initial_formatted: "$19.99",
        final_formatted: "$9.99"
      },
      metacritic: {
        score: 85
      },
      categories: [{ description: "Single-player" }, { description: "Steam Achievements" }],
      genres: [{ description: "Action" }, { description: "Indie" }],
      release_date: {
        date: "1 Jan, 2026"
      },
      header_image: "https://example.com/img.jpg"
    });

    expect(normalized).toEqual({
      name: "Sample Game",
      type: "game",
      steam_appid: 123,
      developers: "Dev A, Dev B",
      publishers: "Pub A",
      price_initial: "$19.99",
      price_final: "$9.99",
      metacritic: 85,
      categories: "Single-player, Steam Achievements",
      genres: "Action, Indie",
      release_date: "1 Jan, 2026",
      header_image: "https://example.com/img.jpg"
    });
  });
});
