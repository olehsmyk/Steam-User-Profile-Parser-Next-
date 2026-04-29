"use server";

import { z } from "zod";
import { fetchAndNormalizeSteamApps } from "@/lib/steam/fetchAndNormalize";
import type { SteamActionState } from "@/lib/steam/types";

const inputSchema = z.object({
  idsRaw: z.string().min(1, "Please enter at least one Steam app ID.")
});

function parseIds(raw: string): number[] {
  return Array.from(
    new Set(
      raw
        .split(/[,\s]+/)
        .map((part) => Number.parseInt(part.trim(), 10))
        .filter((value) => Number.isInteger(value) && value > 0)
    )
  );
}

export async function fetchSteamDataAction(
  _previousState: SteamActionState,
  formData: FormData
): Promise<SteamActionState> {
  const parsedInput = inputSchema.safeParse({
    idsRaw: formData.get("idsRaw")
  });

  if (!parsedInput.success) {
    return {
      ok: false,
      parsedCount: 0,
      message: parsedInput.error.issues[0]?.message ?? "Invalid input."
    };
  }

  const ids = parseIds(parsedInput.data.idsRaw);
  if (ids.length === 0) {
    return {
      ok: false,
      parsedCount: 0,
      message: "Please enter at least one valid positive integer ID."
    };
  }

  if (ids.length > 500) {
    return {
      ok: false,
      parsedCount: ids.length,
      message: "Please provide at most 500 IDs per request."
    };
  }

  try {
    const result = await fetchAndNormalizeSteamApps(ids);
    return {
      ok: true,
      parsedCount: ids.length,
      result
    };
  } catch {
    return {
      ok: false,
      parsedCount: ids.length,
      message: "Failed to fetch Steam data."
    };
  }
}
