# Steam Metadata Exporter (Next.js)

This project was rebuilt from a single browser script into a Next.js + TypeScript app with Server Components, Server Actions, and an Axios-powered server fetch layer for Steam API requests.

## Stack

- Next.js (App Router)
- TypeScript
- Axios
- Zod (payload validation)
- p-limit (concurrency guard)
- Vitest (unit/contract tests)

## What it does

1. `app/page.tsx` renders as a Server Component shell.
2. A nested client component handles textarea input and submission UX.
3. Form submission calls a Server Action (`app/actions/fetchSteamData.ts`).
4. Server fetches Steam app details via shared Axios utility with controlled concurrency.
5. Response is normalized to a stable export shape.
6. Client previews results and exports `steam_data.json`.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` - start development server
- `npm run build` - build production bundle
- `npm run start` - run production server
- `npm run lint` - lint with Next ESLint config
- `npm run test` - run Vitest tests

## API contract

`POST /api/steam/fetch`

Request:

```json
{
  "ids": [47810, 203160, 206440]
}
```

Response:

```json
{
  "requested": 3,
  "successCount": 3,
  "failedCount": 0,
  "data": [],
  "failed": []
}
```

## Architecture notes

- Primary fetch path: **Server Action** from `components/SteamFetcherClient.tsx`.
- API route is still available for external/tool usage and reuses the same shared fetch utility:
  - `lib/steam/fetchAndNormalize.ts`
  - `app/api/steam/fetch/route.ts`
- Shared types and normalization:
  - `lib/steam/types.ts`
  - `lib/steam/normalize.ts`

## Migration note

- Legacy files `index.html` and `index.js` are kept only as reference.
- The active app now lives in `app/*` and `lib/*`.
