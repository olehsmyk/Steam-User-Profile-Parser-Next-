export interface SteamCategory {
  id?: number;
  description?: string;
}

export interface SteamGenre {
  id?: string;
  description?: string;
}

export interface SteamAppData {
  name?: string;
  type?: string;
  steam_appid?: number;
  developers?: string[];
  publishers?: string[];
  price_overview?: {
    initial_formatted?: string;
    final_formatted?: string;
  };
  metacritic?: {
    score?: number;
  };
  categories?: SteamCategory[];
  genres?: SteamGenre[];
  release_date?: {
    date?: string;
  };
  header_image?: string;
}

export interface SteamAppDetailsEntry {
  success: boolean;
  data?: SteamAppData;
}

export type SteamAppDetailsResponse = Record<string, SteamAppDetailsEntry>;

export interface NormalizedSteamApp {
  name?: string;
  type?: string;
  steam_appid?: number;
  developers?: string;
  publishers?: string;
  price_initial?: string;
  price_final?: string;
  metacritic?: number;
  categories?: string;
  genres?: string;
  release_date?: string;
  header_image?: string;
}

export interface SteamFetchFailure {
  id: number;
  error: string;
}

export interface SteamFetchResponse {
  requested: number;
  successCount: number;
  failedCount: number;
  data: NormalizedSteamApp[];
  failed: SteamFetchFailure[];
}

export interface SteamActionState {
  ok: boolean;
  parsedCount: number;
  message?: string;
  result?: SteamFetchResponse;
}
