import type { MetadataRoute } from "next";
import { articles, matches, teams } from "@/lib/mockData";
import { locales } from "@/lib/locales";

const baseUrl = "https://sportspulsearena.example.com";
const staticPaths = [
  "",
  "/live-scores",
  "/sports",
  "/football",
  "/football/world-cup-2026",
  "/football/live-scores",
  "/football/fixtures",
  "/football/teams",
  "/cricket",
  "/cricket/live-scores",
  "/cricket/fixtures",
  "/cricket/series",
  "/cricket/teams",
  "/hockey",
  "/hockey/live-scores",
  "/hockey/teams",
  "/basketball",
  "/tennis",
  "/formula-1",
  "/boxing-ufc",
  "/rugby",
  "/american-football",
  "/olympics",
  "/news",
  "/news/football",
  "/news/cricket",
  "/news/hockey",
  "/news/basketball",
  "/news/tennis",
  "/tools",
  "/tools/fan-jersey-name-generator",
  "/tools/cricket-kit-name-generator",
  "/tools/hockey-jersey-name-generator",
  "/tools/match-predictor",
  "/tools/score-predictor",
  "/tools/group-table-calculator",
  "/tools/tournament-bracket-predictor",
  "/tools/fan-poster-generator",
  "/tools/fan-chant-generator",
  "/tools/sports-trivia-quiz",
  "/watchalong",
  "/about",
  "/contact",
  "/advertise",
  "/newsletter",
  "/privacy",
  "/terms",
  "/disclaimer",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const dynamicPaths = [
    ...teams.map((team) => `/football/teams/${team.slug}`),
    ...matches.map((match) => `/football/matches/${match.id}`),
    ...articles.map((article) => `/news/${article.slug}`),
  ];

  return [...staticPaths, ...dynamicPaths].flatMap((path) =>
    locales.map((locale) => ({
      url: `${baseUrl}/${locale}${path}`,
      lastModified: new Date("2026-06-08"),
      changeFrequency: path.includes("/news/") ? "weekly" : "daily",
      priority: path === "" ? 1 : 0.8,
      alternates: {
        languages: Object.fromEntries([
          ...locales.map((item) => [item, `${baseUrl}/${item}${path}`]),
          ["x-default", `${baseUrl}/en-us${path}`],
        ]),
      },
    }))
  );
}
