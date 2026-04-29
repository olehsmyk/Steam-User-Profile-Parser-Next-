import { z } from "zod";
import type { SteamFetchResponse } from "@/lib/steam/types";

const normalizedSteamAppSchema = z.object({
  name: z.string().optional(),
  type: z.string().optional(),
  steam_appid: z.number().optional(),
  developers: z.string().optional(),
  publishers: z.string().optional(),
  price_initial: z.string().optional(),
  price_final: z.string().optional(),
  metacritic: z.number().optional(),
  categories: z.string().optional(),
  genres: z.string().optional(),
  release_date: z.string().optional(),
  header_image: z.string().optional()
});

const steamFetchResponseSchema = z.object({
  requested: z.number(),
  successCount: z.number(),
  failedCount: z.number(),
  data: z.array(normalizedSteamAppSchema),
  failed: z.array(
    z.object({
      id: z.number(),
      error: z.string()
    })
  )
});

export function parseSteamFetchResponse(payload: unknown): SteamFetchResponse {
  return steamFetchResponseSchema.parse(payload);
}
