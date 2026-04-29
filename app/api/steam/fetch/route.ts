import { NextResponse } from "next/server";
import { z } from "zod";
import { fetchAndNormalizeSteamApps } from "@/lib/steam/fetchAndNormalize";

const requestSchema = z.object({
  ids: z.array(z.number().int().positive()).min(1).max(500)
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = requestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid payload. Expected: { ids: number[] }" },
        { status: 400 }
      );
    }

    const payload = await fetchAndNormalizeSteamApps(parsed.data.ids);
    return NextResponse.json(payload);
  } catch {
    return NextResponse.json(
      { error: "Failed to process request." },
      { status: 500 }
    );
  }
}
