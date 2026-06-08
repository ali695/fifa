import type { Fixture, SportsDataResult } from "../types";

export async function getTennisFixtures(): Promise<SportsDataResult<Fixture>> {
  return {
    mode: "empty",
    items: [],
    message: "Tennis provider is not connected yet. No demo scores are shown in production.",
  };
}
