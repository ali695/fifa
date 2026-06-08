import type { Locale } from "./locales";

export const pageCopy = {
  liveScores: {
    title: "Live Scores",
    kicker: "Real-time match pulse",
    body: "Follow today, tomorrow, live now and finished matches with API-ready updates, status badges, skeleton states and second-screen matchday rhythm.",
  },
  fixtures: {
    title: "Fixtures",
    kicker: "Every kickoff in local time",
    body: "Browse the full schedule by date, team and stage, then jump straight into the match center when a fixture starts to heat up.",
  },
  groups: {
    title: "Groups and Standings",
    kicker: "The table is the drama",
    body: "Track points, qualification positions, goal difference and the tense arithmetic that makes final group nights unforgettable.",
  },
  teams: {
    title: "Teams",
    kicker: "Choose your colors",
    body: "Explore team hubs with fixtures, fan counts, stories and quick links to create a tournament jersey identity.",
  },
  news: {
    title: "News and Stories",
    kicker: "Original fan-first editorial",
    body: "Read previews, tactical notes, fan culture and viral moments written for the emotional pace of a World Cup month.",
  },
  tools: {
    title: "World Cup Tools",
    kicker: "Tools for fans who feel every minute.",
    body: "Create shareable jerseys, predictions and poster cards without official crests or protected tournament graphics.",
  },
  watchalong: {
    title: "Watchalong",
    kicker: "Second-screen stadium energy",
    body: "Live commentary, score updates, AI-powered match pulse and fan reactions only. No match footage shown.",
  },
};

export const faqs = [
  {
    q: "Is Sports Pulse Arena affiliated with sports bodies or broadcasters?",
    a: "No. Sports Pulse Arena is an independent sports fan platform. It is not affiliated with FIFA, ICC, NHL, UEFA, national teams, clubs, leagues, broadcasters or tournament organizers.",
  },
  {
    q: "Where does live match data come from?",
    a: "Development uses mock data. Production is structured for secure server-side API-Football integration with keys stored in environment variables.",
  },
  {
    q: "Can I use the overlay in OBS?",
    a: "Yes. Add /overlay or /overlay/[matchId] as a browser source at 1920x1080, then trigger events from the admin panel.",
  },
];

export function localizedPath(locale: Locale, path = "") {
  return `/${locale}${path}`;
}
