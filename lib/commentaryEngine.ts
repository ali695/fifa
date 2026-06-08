import type { MatchEvent } from "./matchEngine";

export type CommentaryMode = "event-only" | "60s" | "30s" | "manual" | "hybrid";
export type VoiceStyle = "Deep English Host" | "Stadium Hype" | "Calm Analyst" | "Cricket Radio" | "Hockey Arena";

export type CommentaryMatch = {
  home: string;
  away: string;
  homeScore: number;
  awayScore: number;
  status: string;
  hype: string;
};

export function generateCommentaryLine(match: CommentaryMatch, event?: MatchEvent, voice: VoiceStyle = "Stadium Hype") {
  if (!event) {
    return `${voice}: ${match.home} ${match.homeScore}, ${match.away} ${match.awayScore}. ${match.hype}`;
  }

  const templates: Record<MatchEvent["type"], string> = {
    goal: `GOOOOOAAAL! ${event.team} have lit the match on fire. The fans are losing themselves in the moment.`,
    "yellow-card": `${event.team} go into the book. The temperature is rising now.`,
    "red-card": `Red card for ${event.team}. The whole match has changed shape.`,
    substitution: `${event.team} make the move. Fresh legs, fresh nerves, fresh noise.`,
    "half-time": "Half-time whistle. The story is still wide open.",
    "full-time": "Full-time. The final whistle is here, and this result will be talked about everywhere.",
  };

  return `${voice}: ${templates[event.type]}`;
}

export const audioArchitecture = [
  "Match data is fetched server-side from API-Football or mock fixtures.",
  "Event detector compares score, card, substitution and status changes.",
  "Commentary generator produces short safe lines from templates or an AI provider.",
  "TTS engine renders speech locally or through a configured external service.",
  "Audio queue prevents overlapping speech before OBS receives browser-source audio.",
];
