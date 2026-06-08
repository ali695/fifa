import { getBasketballFixtures } from "./providers/basketballProvider";
import { getCricketEvents, getCricketFixtures, getCricketMatch, getCricketTeams } from "./providers/cricketApiProvider";
import { getFootballEvents, getFootballFixtures, getFootballMatch, getFootballTeams } from "./providers/footballApiProvider";
import { getHockeyEvents, getHockeyFixtures, getHockeyMatch, getHockeyTeams } from "./providers/hockeyApiProvider";
import { getTennisFixtures } from "./providers/tennisProvider";
import type { Fixture, MatchEvent, Sport, SportsDataResult, Team } from "./types";

export const sportConfigs: Record<string, { label: string; accent: string; path: string; headline: string; intro: string }> = {
  football: {
    label: "Football",
    accent: "#32FF8F",
    path: "/football",
    headline: "Football Arena",
    intro: "Live football scores, World Cup energy, fixtures, teams, stories, predictions and fan tools.",
  },
  cricket: {
    label: "Cricket",
    accent: "#00D4FF",
    path: "/cricket",
    headline: "Every Ball. Every Boundary. Every Wicket.",
    intro: "Follow cricket live scores, fixtures, series, predictions and stories from T20 thrillers to Test match battles.",
  },
  hockey: {
    label: "Hockey",
    accent: "#FF315A",
    path: "/hockey",
    headline: "Speed, Ice, Turf and Last-Minute Drama.",
    intro: "Follow hockey live scores, fixtures, match stories and fast-paced arena energy for ice and field hockey.",
  },
  basketball: {
    label: "Basketball",
    accent: "#F97316",
    path: "/basketball",
    headline: "Court Heat, Clutch Runs and Fourth-Quarter Noise.",
    intro: "Basketball scores, fixtures, stories and predictor tools with API-ready architecture.",
  },
  tennis: {
    label: "Tennis",
    accent: "#C6FF00",
    path: "/tennis",
    headline: "Sets, Break Points and Tournament Pressure.",
    intro: "Tennis live scores, tournament hubs, player stories and match predictor architecture.",
  },
  "formula-1": {
    label: "Formula 1",
    accent: "#F5C542",
    path: "/formula-1",
    headline: "Race Weekends, Qualifying Pressure and Podium Dreams.",
    intro: "Grand Prix calendars, previews, standings architecture and podium predictor tools.",
  },
  "boxing-ufc": {
    label: "Boxing/UFC",
    accent: "#FF315A",
    path: "/boxing-ufc",
    headline: "Fight Nights Without the Noise Filter.",
    intro: "Fight cards, predictions, result stories and watchalong disclaimers without copyrighted footage.",
  },
  rugby: {
    label: "Rugby",
    accent: "#32FF8F",
    path: "/rugby",
    headline: "Contact, Territory and Final-Whistle Nerves.",
    intro: "Rugby scores, fixtures, tournament pages and team stories with provider-ready data.",
  },
  "american-football": {
    label: "American Football",
    accent: "#2F80FF",
    path: "/american-football",
    headline: "Drives, Red Zones and Game-Day Drama.",
    intro: "American football live center, fixtures, stories and predictor architecture.",
  },
  olympics: {
    label: "Olympics",
    accent: "#F5C542",
    path: "/olympics",
    headline: "Every Event, Every Flag, Every Medal Moment.",
    intro: "Olympic event coverage architecture with rights-safe assets and no official marks unless licensed.",
  },
};

export async function getLiveScores(sport?: Sport): Promise<SportsDataResult<Fixture>> {
  const results = await Promise.all([getFootballFixtures(), getCricketFixtures(), getHockeyFixtures(), getBasketballFixtures(), getTennisFixtures()]);
  const items = results.flatMap((result) => result.items).filter((fixture) => !sport || fixture.sport === sport);
  const warnings = results.flatMap((result) => result.warnings ?? []);
  const hasMock = results.some((result) => result.mode === "mock");

  return {
    mode: items.length ? (hasMock ? "mock" : "provider") : "empty",
    items,
    warnings,
    message: items.length ? undefined : "No live matches right now. Check upcoming fixtures.",
  };
}

export async function getSportFixtures(sport: Sport): Promise<SportsDataResult<Fixture>> {
  if (sport === "football") return getFootballFixtures();
  if (sport === "cricket") return getCricketFixtures();
  if (sport === "hockey") return getHockeyFixtures();
  if (sport === "basketball") return getBasketballFixtures();
  if (sport === "tennis") return getTennisFixtures();
  return {
    mode: "empty",
    items: [],
    message: `${sportConfigs[sport]?.label ?? "Sport"} provider is not connected yet. No demo fixtures are shown in production.`,
  };
}

export async function getSportTeams(sport: Sport): Promise<SportsDataResult<Team>> {
  if (sport === "football") return getFootballTeams();
  if (sport === "cricket") return getCricketTeams();
  if (sport === "hockey") return getHockeyTeams();
  return {
    mode: "empty",
    items: [],
    message: `${sportConfigs[sport]?.label ?? "Sport"} team data is not available yet from the configured provider.`,
  };
}

export async function getSportMatch(sport: Sport, id: string): Promise<SportsDataResult<Fixture>> {
  if (sport === "football") return getFootballMatch(id);
  if (sport === "cricket") return getCricketMatch(id);
  if (sport === "hockey") return getHockeyMatch(id);
  return {
    mode: "empty",
    items: [],
    message: `${sportConfigs[sport]?.label ?? "Sport"} match data is not available yet from the configured provider.`,
  };
}

export async function getSportEvents(sport: Sport, id: string): Promise<SportsDataResult<MatchEvent>> {
  if (sport === "football") return getFootballEvents(id);
  if (sport === "cricket") return getCricketEvents(id);
  if (sport === "hockey") return getHockeyEvents(id);
  return {
    mode: "empty",
    items: [],
    message: "Timeline events will appear when the data provider releases them.",
  };
}
