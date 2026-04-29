import axios from "axios";
import pLimit from "p-limit";
import { normalizeSteamApp } from "@/lib/steam/normalize";
import type {
  SteamAppDetailsResponse,
  SteamFetchFailure,
  SteamFetchResponse
} from "@/lib/steam/types";

const CONCURRENCY = 8;

async function fetchOne(id: number) {
  const url = `https://store.steampowered.com/api/appdetails?appids=${id}`;
  const response = await axios.get<SteamAppDetailsResponse>(url, { timeout: 12000 });
  const entry = response.data[String(id)];

  if (!entry?.success) {
    throw new Error("Steam app not found or unavailable");
  }

  return normalizeSteamApp(entry.data);
}

export async function fetchAndNormalizeSteamApps(ids: number[]): Promise<SteamFetchResponse> {
  const limit = pLimit(CONCURRENCY);
  const failures: SteamFetchFailure[] = [];

  const settled = await Promise.all(
    ids.map((id) =>
      limit(async () => {
        try {
          return await fetchOne(id);
        } catch (error) {
          failures.push({
            id,
            error: error instanceof Error ? error.message : "Unknown error"
          });
          return null;
        }
      })
    )
  );

  const data = settled.filter((item) => item !== null);

  return {
    requested: ids.length,
    successCount: data.length,
    failedCount: failures.length,
    data,
    failed: failures
  };
}
