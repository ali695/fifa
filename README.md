# World Cup Pulse

Premium independent World Cup 2026 fan platform built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion and next-intl.

## Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000/en-us`.

## Environment Variables

Create `.env.local`:

```bash
API_FOOTBALL_KEY=your_server_side_key
API_FOOTBALL_HOST=v3.football.api-sports.io
NEXT_PUBLIC_USE_MOCK_DATA=true
ADMIN_PASSWORD=change-me
```

`API_FOOTBALL_KEY` is only used in backend routes. Do not call API-Football directly from client components.

## API-Football

Server routes are already prepared:

- `/api/fixtures`
- `/api/live-match?matchId=usa-eng-2026`
- `/api/match-events?matchId=usa-eng-2026`
- `/api/standings`
- `/api/teams`

Set `NEXT_PUBLIC_USE_MOCK_DATA=false` and add a valid API key/host to connect production data. Add provider-specific league, cup or fixture IDs in `lib/apiFootball.ts` and the route handlers.

## OBS Browser Source

Use these URLs as OBS browser sources:

- `/overlay`
- `/overlay/usa-eng-2026`

Recommended size: `1920x1080`. The overlay has transparent-background styling and includes scoreboard, ticker, sponsor placeholder and goal animation preview. Use `/admin` to trigger overlay and voice-line placeholders.

## Languages

Locales live in `lib/locales.ts` and `messages/*.json`. To add a language:

1. Add the locale code to `locales`.
2. Add a native `localeProfiles` entry with headline, SEO title, meta description and CTAs.
3. Add `messages/<locale>.json`.
4. The sitemap and hreflang alternates update automatically.

## Blog Posts

Original editorial content is stored in `lib/mockData.ts` as `articles`. Add slug, title, excerpt, category, author, date, read time and body paragraphs. Article routes generate metadata and JSON-LD Article schema.

## Deploy on Vercel

1. Push the repo to GitHub.
2. Import the project in Vercel.
3. Add environment variables in Vercel Project Settings.
4. Keep mock mode on until API-Football IDs are mapped.
5. Replace `https://worldcuppulse.example.com` in `lib/seo.ts` and `app/sitemap.ts` with your production domain.

## Legal and Copyright Safety

World Cup Pulse is an independent football fan platform. Not affiliated with FIFA, national teams, broadcasters or tournament organizers.

Do not use official FIFA logos, official World Cup logos, protected team crests, official broadcast graphics or copyrighted match footage. The included visuals are abstract, custom and fan-media oriented. Watchalong pages are commentary/reaction only and explicitly do not show match footage or official broadcast audio.
