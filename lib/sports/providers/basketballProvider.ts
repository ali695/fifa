import type { Fixture, SportsDataResult } from "../types";

export async function getBasketballFixtures(): Promise<SportsDataResult<Fixture>> {
  return {
    mode: "empty",
    items: [],
    message: "Basketball provider is not connected yet. No demo scores are shown in production.",
  };
}
