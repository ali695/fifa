import { productionEmptyMessage, useMockData } from "../config";
import { mockEvents, mockFixtures, mockTeams } from "../mockSportsData";
import type { Fixture, MatchEvent, SportsDataResult, Team } from "../types";

export async function getFootballFixtures(): Promise<SportsDataResult<Fixture>> {
  if (useMockData) {
    return {
      mode: "mock",
      items: mockFixtures.filter((fixture) => fixture.sport === "football"),
      warnings: ["Mock football fixtures are visible because NEXT_PUBLIC_USE_MOCK_DATA=true."],
    };
  }

  return {
    mode: "empty",
    items: [],
    message: productionEmptyMessage,
  };
}

export async function getFootballTeams(): Promise<SportsDataResult<Team>> {
  if (useMockData) {
    return {
      mode: "mock",
      items: mockTeams.filter((team) => team.sport === "football"),
      warnings: ["Mock football teams are visible because NEXT_PUBLIC_USE_MOCK_DATA=true."],
    };
  }

  return {
    mode: "empty",
    items: [],
    message: "Football team data is not available yet from the configured provider.",
  };
}

export async function getFootballMatch(id: string): Promise<SportsDataResult<Fixture>> {
  const fixtures = await getFootballFixtures();
  return {
    ...fixtures,
    items: fixtures.items.filter((fixture) => fixture.id === id),
  };
}

export async function getFootballEvents(id: string): Promise<SportsDataResult<MatchEvent>> {
  if (useMockData) {
    return {
      mode: "mock",
      items: mockEvents.filter((event) => event.sport === "football" && event.fixtureId === id),
      warnings: ["Mock football events are visible because NEXT_PUBLIC_USE_MOCK_DATA=true."],
    };
  }

  return {
    mode: "empty",
    items: [],
    message: "Timeline events will appear when the football data provider releases them.",
  };
}
