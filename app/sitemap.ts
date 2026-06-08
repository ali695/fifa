import type { MetadataRoute } from "next";
import { articles, matches, teams } from "@/lib/mockData";
import { locales } from "@/lib/locales";

const baseUrl = "https://worldcuppulse.example.com";
const staticPaths = ["", "/live-scores", "/fixtures", "/groups", "/teams", "/news", "/tools", "/tools/jersey-name-generator", "/tools/match-predictor", "/tools/matchday-poster-generator", "/watchalong", "/about", "/contact", "/advertise", "/privacy", "/terms", "/disclaimer"];

export default function sitemap(): MetadataRoute.Sitemap {
  const dynamicPaths = [
    ...teams.map((team) => `/teams/${team.slug}`),
    ...matches.map((match) => `/matches/${match.id}`),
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
