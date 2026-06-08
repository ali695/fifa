export type Sport =
  | "football"
  | "cricket"
  | "hockey"
  | "basketball"
  | "tennis"
  | "formula-1"
  | "boxing-ufc"
  | "rugby"
  | "american-football"
  | "baseball"
  | "olympics"
  | "other";

export type DataMode = "provider" | "mock" | "empty" | "error";

export type MatchStatus =
  | "Not Started"
  | "Live"
  | "First Half"
  | "Half-Time"
  | "Second Half"
  | "Extra Time"
  | "Penalties"
  | "Finished"
  | "Postponed"
  | "Cancelled"
  | "Suspended"
  | "TBD"
  | "Toss"
  | "Innings Break"
  | "Stumps"
  | "Lunch"
  | "Tea"
  | "Period Break"
  | "Overtime"
  | "Shootout";

export type TeamAsset = {
  teamId: string;
  sport: Sport;
  name: string;
  shortName?: string;
  country?: string;
  flagUrl?: string;
  logoUrl?: string;
  badgeUrl?: string;
  jerseyImageUrl?: string;
  jerseySource?: "licensed-feed" | "manual-upload" | "provider" | "fan-concept";
  colors?: {
    primary: string;
    secondary: string;
    accent: string;
  };
  assetRightsStatus: "provider-allowed" | "licensed" | "manual-owned" | "unknown" | "fan-concept";
};

export type Team = {
  id: string;
  slug: string;
  sport: Sport;
  name: string;
  shortName?: string;
  country?: string;
  group?: string;
  status?: string;
  editorialLine: string;
  asset: TeamAsset;
};

export type Fixture = {
  id: string;
  sport: Sport;
  competition: string;
  round?: string;
  group?: string;
  homeTeam: Team;
  awayTeam: Team;
  kickoffUtc?: string;
  venue?: {
    name?: string;
    city?: string;
    country?: string;
  };
  status: MatchStatus;
  score?: {
    home?: number;
    away?: number;
    summary?: string;
  };
  cricket?: {
    format?: "T20" | "ODI" | "Test" | "League";
    innings?: string;
    homeScore?: string;
    awayScore?: string;
    overs?: string;
    runRate?: string;
    requiredRunRate?: string;
  };
  hockey?: {
    period?: string;
    timeRemaining?: string;
    powerPlay?: boolean;
  };
  dataSource: DataMode;
};

export type MatchEvent = {
  id: string;
  sport: Sport;
  fixtureId: string;
  type:
    | "goal"
    | "yellow-card"
    | "red-card"
    | "penalty"
    | "four"
    | "six"
    | "wicket"
    | "fifty"
    | "hundred"
    | "period-break"
    | "power-play"
    | "final";
  minute?: number;
  over?: string;
  teamName?: string;
  text: string;
  dataSource: DataMode;
};

export type SportsDataResult<T> = {
  mode: DataMode;
  items: T[];
  message?: string;
  warnings?: string[];
};
