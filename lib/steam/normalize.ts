import { NormalizedSteamApp, SteamAppData } from "@/lib/steam/types";

function toCsv(values: Array<{ description?: string } | undefined>): string | undefined {
  const formatted = values.map((item) => item?.description).filter(Boolean);
  return formatted.length > 0 ? formatted.join(", ") : undefined;
}

export function normalizeSteamApp(data: SteamAppData | undefined): NormalizedSteamApp {
  return {
    name: data?.name,
    type: data?.type,
    steam_appid: data?.steam_appid,
    developers: data?.developers?.join(", "),
    publishers: data?.publishers?.join(", "),
    price_initial: data?.price_overview?.initial_formatted,
    price_final: data?.price_overview?.final_formatted,
    metacritic: data?.metacritic?.score,
    categories: toCsv(data?.categories ?? []),
    genres: toCsv(data?.genres ?? []),
    release_date: data?.release_date?.date,
    header_image: data?.header_image
  };
}
