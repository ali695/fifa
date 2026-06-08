import { productionEmptyMessage, useMockData } from "../config";
import { mockEvents, mockFixtures, mockTeams } from "../mockSportsData";
import type { Fixture, MatchEvent, SportsDataResult, Team } from "../types";

export async function getCricketFixtures(): Promise<SportsDataResult<Fixture>> {
  if (useMockData) {
    return {
      mode: "mock",
      items: mockFixtures.filter((fixture) => fixture.sport === "cricket"),
      warnings: ["Mock cricket fixtures are visible because NEXT_PUBLIC_USE_MOCK_DATA=true."],
    };
  }

  return { mode: "empty", items: [], message: productionEmptyMessage };
}

export async function getCricketTeams(): Promise<SportsDataResult<Team>> {
  if (useMockData) {
    return {
      mode: "mock",
      items: mockTeams.filter((team) => team.sport === "cricket"),
      warnings: ["Mock cricket teams are visible because NEXT_PUBLIC_USE_MOCK_DATA=true."],
    };
  }

  return { mode: "empty", items: [], message: "Cricket team data is not available yet from the configured provider." };
}

export async function getCricketMatch(id: string): Promise<SportsDataResult<Fixture>> {
  const fixtures = await getCricketFixtures();
  return { ...fixtures, items: fixtures.items.filter((fixture) => fixture.id === id) };
}

export async function getCricketEvents(id: string): Promise<SportsDataResult<MatchEvent>> {
  if (useMockData) {
    return {
      mode: "mock",
      items: mockEvents.filter((event) => event.sport === "cricket" && event.fixtureId === id),
      warnings: ["Mock cricket events are visible because NEXT_PUBLIC_USE_MOCK_DATA=true."],
    };
  }

  return { mode: "empty", items: [], message: "Cricket scorecard events will appear when the provider releases them." };
}
