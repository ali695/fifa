# Sports Pulse Arena

Premium independent multilingual sports fan platform built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion and next-intl.

Sports Pulse Arena covers football, cricket, hockey and other major sports with live scores, fixtures, match centers, original editorial, fan tools, watchalongs, OBS overlays, AI commentary-ready architecture, admin controls, SEO routing and monetization-ready sections.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000/en-us`.

## Environment Variables

Create `.env.local`:

```bash
API_FOOTBALL_KEY=
API_FOOTBALL_HOST=
CRICKET_API_KEY=
HOCKEY_API_KEY=
SPORTSDB_API_KEY=
LICENSED_MERCH_API_KEY=
NEXT_PUBLIC_USE_MOCK_DATA=false
ADMIN_PASSWORD=
```

API keys are used only in backend routes and provider modules. Never call sports APIs directly from client components.

## Mock Data

Development mock data appears only when:

```bash
NEXT_PUBLIC_USE_MOCK_DATA=true
```

When mock mode is active, public data banners and the admin panel show `Mock data active`. Production should use `NEXT_PUBLIC_USE_MOCK_DATA=false`, which makes pages show professional empty states instead of invented scores, fixtures, teams, venues or events.

## Sports APIs

Provider abstraction lives in:

```text
lib/sports/providers/
```

Current provider modules:

- `footballApiProvider.ts`
- `cricketApiProvider.ts`
- `hockeyApiProvider.ts`
- `basketballProvider.ts`
- `tennisProvider.ts`
- `sportsDbAssetProvider.ts`
- `licensedMerchProvider.ts`

Normalize provider responses into the internal `Fixture`, `Team`, `TeamAsset`, `MatchEvent`, `Standing`, `Score`, `Venue`, `Player`, `Lineup` and `MatchStats` shapes before rendering.

## Add a Sport

1. Add the sport to `lib/sports/types.ts`.
2. Add config in `lib/sports/index.ts`.
3. Create a provider module in `lib/sports/providers/`.
4. Add routes under `app/[locale]/<sport>/`.
5. Add API routes under `app/api/<sport>/`.
6. Add SEO, sitemap and navigation links.

## Add a Language

1. Add the locale to `lib/locales.ts`.
2. Add native emotional copy in `localeProfiles`.
3. Add `messages/<locale>.json`.
4. Hreflang and sitemap alternates are generated from `locales`.

## Add News Articles

Original editorial content currently lives in `lib/mockData.ts` as `articles`. Move this to MDX or a CMS when ready. Do not scrape or rewrite copyrighted sports news.

## Team Assets and Rights

Team assets use this model:

```ts
type TeamAsset = {
  teamId: string;
  sport: "football" | "cricket" | "hockey" | "basketball" | "tennis" | "other";
  logoUrl?: string;
  badgeUrl?: string;
  jerseyImageUrl?: string;
  jerseySource?: "licensed-feed" | "manual-upload" | "provider" | "fan-concept";
  assetRightsStatus: "provider-allowed" | "licensed" | "manual-owned" | "unknown" | "fan-concept";
};
```

If `assetRightsStatus` is `unknown`, do not show the asset on production public pages. Use a verified provider asset, licensed feed, manual-owned upload, legal flag source or clearly labeled generic fan concept.

## OBS Browser Sources

Recommended size: `1920x1080`.

Routes:

- `/overlay/global`
- `/overlay/football/[matchId]`
- `/overlay/cricket/[matchId]`
- `/overlay/hockey/[matchId]`

Overlay pages do not include normal site header/footer and are built for transparent OBS browser sources.

## Admin Panel

Route:

```text
/admin
```

The admin UI includes sport selector, match selector, overlay selector, sport-specific animation triggers, ticker editing, AI voice-line controls, asset-right warnings, mock-data warnings and licensed upload placeholders. Add real authentication before production.

## Deploy on Vercel

1. Push the repo to GitHub.
2. Import the project in Vercel.
3. Add environment variables.
4. Set `NEXT_PUBLIC_USE_MOCK_DATA=false`.
5. Connect provider modules to real APIs.
6. Replace `https://sportspulsearena.example.com` in `lib/seo.ts` and `app/sitemap.ts` with your production domain.

## Production Launch Checklist

- `NEXT_PUBLIC_USE_MOCK_DATA=false`
- No demo match cards visible
- No fake fan counts visible
- No gradient placeholder team cards visible
- Fixtures, times, venues and match IDs come from real APIs
- Visible logos, badges and jerseys have verified rights
- Missing data pages show empty states, not invented data
- Sitemap includes only useful pages with real content
- Admin panel shows unresolved data and rights warnings

## Legal Safety

Sports Pulse Arena is an independent sports fan platform. It is not affiliated with FIFA, ICC, NHL, UEFA, national teams, clubs, leagues, broadcasters or tournament organizers.

Do not use official FIFA, ICC, NHL, UEFA, Olympics, club, league or federation logos unless licensed. Do not use official broadcast graphics, copyrighted match footage or official broadcast audio. Real jersey/product images must come from licensed merchandise APIs, affiliate feeds or verified manual uploads.
