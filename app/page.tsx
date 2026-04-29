import { defaultSteamIds } from "@/lib/steam/defaultIds";
import SteamFetcherClient from "@/components/SteamFetcherClient";

export default function HomePage() {
  return (
    <main>
      <h1>Steam Metadata Exporter</h1>
      <p>
        Paste Steam app IDs, fetch normalized metadata via Server Action, and export
        JSON.
      </p>
      <SteamFetcherClient initialIds={defaultSteamIds} />
    </main>
  );
}
