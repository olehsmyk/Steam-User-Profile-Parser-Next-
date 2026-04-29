"use client";

import { useActionState, useMemo, useState } from "react";
import { useFormStatus } from "react-dom";
import { fetchSteamDataAction } from "@/app/actions/fetchSteamData";
import { downloadJsonFile } from "@/lib/download";
import { initialSteamActionState } from "@/lib/steam/actionState";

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

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button type="submit" disabled={pending}>
      {pending ? "Fetching..." : "Fetch Steam Data"}
    </button>
  );
}

interface SteamFetcherClientProps {
  initialIds: number[];
}

export default function SteamFetcherClient({ initialIds }: SteamFetcherClientProps) {
  const [rawIds, setRawIds] = useState(initialIds.join(", "));
  const parsedIds = useMemo(() => parseIds(rawIds), [rawIds]);
  const [state, formAction] = useActionState(fetchSteamDataAction, initialSteamActionState);

  return (
    <>
      <form action={formAction}>
        <textarea
          rows={8}
          style={{ width: "100%", marginTop: 12 }}
          value={rawIds}
          onChange={(event) => setRawIds(event.target.value)}
        />
        <input type="hidden" name="idsRaw" value={rawIds} readOnly />

        <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
          <button type="button" onClick={() => setRawIds(initialIds.join(", "))}>
            Use preset IDs
          </button>
          <SubmitButton />
          <button
            type="button"
            disabled={!state.result}
            onClick={() => state.result && downloadJsonFile("steam_data.json", state.result.data)}
          >
            Export JSON
          </button>
        </div>
      </form>

      <p style={{ marginTop: 12 }}>Parsed IDs: {parsedIds.length}</p>

      {!state.ok && state.message ? <p style={{ color: "#f87171" }}>Error: {state.message}</p> : null}

      {state.result ? (
        <>
          <p>
            Requested: {state.result.requested} | Success: {state.result.successCount} | Failed:{" "}
            {state.result.failedCount}
          </p>
          <pre
            style={{
              background: "#111827",
              padding: 12,
              borderRadius: 8,
              overflowX: "auto",
              maxHeight: 320
            }}
          >
            {JSON.stringify(state.result.data, null, 2)}
          </pre>
        </>
      ) : null}
    </>
  );
}
