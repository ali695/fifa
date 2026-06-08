import { productionEmptyMessage, useMockData } from "../config";
import { mockEvents, mockFixtures, mockTeams } from "../mockSportsData";
import type { Fixture, MatchEvent, SportsDataResult, Team } from "../types";

export async function getHockeyFixtures(): Promise<SportsDataResult<Fixture>> {
  if (useMockData) {
    return {
      mode: "mock",
      items: mockFixtures.filter((fixture) => fixture.sport === "hockey"),
      warnings: ["Mock hockey fixtures are visible because NEXT_PUBLIC_USE_MOCK_DATA=true."],
    };
  }

  return { mode: "empty", items: [], message: productionEmptyMessage };
}

export async function getHockeyTeams(): Promise<SportsDataResult<Team>> {
  if (useMockData) {
    return {
      mode: "mock",
      items: mockTeams.filter((team) => team.sport === "hockey"),
      warnings: ["Mock hockey teams are visible because NEXT_PUBLIC_USE_MOCK_DATA=true."],
    };
  }

  return { mode: "empty", items: [], message: "Hockey team data is not available yet from the configured provider." };
}

export async function getHockeyMatch(id: string): Promise<SportsDataResult<Fixture>> {
  const fixtures = await getHockeyFixtures();
  return { ...fixtures, items: fixtures.items.filter((fixture) => fixture.id === id) };
}

export async function getHockeyEvents(id: string): Promise<SportsDataResult<MatchEvent>> {
  if (useMockData) {
    return {
      mode: "mock",
      items: mockEvents.filter((event) => event.sport === "hockey" && event.fixtureId === id),
      warnings: ["Mock hockey events are visible because NEXT_PUBLIC_USE_MOCK_DATA=true."],
    };
  }

  return { mode: "empty", items: [], message: "Hockey timeline events will appear when the provider releases them." };
}
