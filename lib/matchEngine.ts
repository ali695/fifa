import type { Match } from "./mockData";

export type MatchEvent = {
  id: string;
  type: "goal" | "yellow-card" | "red-card" | "substitution" | "half-time" | "full-time";
  minute: number;
  team: string;
  text: string;
};

export function buildTimeline(match: Match): MatchEvent[] {
  const events: MatchEvent[] = [
    { id: `${match.id}-start`, type: "substitution", minute: 1, team: match.home, text: "Kickoff. The pulse is live." },
    { id: `${match.id}-card`, type: "yellow-card", minute: 28, team: match.away, text: "Tactical foul stops a dangerous break." },
  ];

  if (match.homeScore > 0) {
    events.push({ id: `${match.id}-goal-home`, type: "goal", minute: match.minute ? Math.max(12, match.minute - 18) : 36, team: match.home, text: "GOOOOOAAAL! A finish that shakes the fan wall." });
  }

  if (match.awayScore > 0) {
    events.push({ id: `${match.id}-goal-away`, type: "goal", minute: match.minute ? Math.max(18, match.minute - 8) : 61, team: match.away, text: "Equalizer energy. The stadium mood flips in seconds." });
  }

  events.push({ id: `${match.id}-half`, type: "half-time", minute: 45, team: "Match", text: "Half-time whistle. The story is still wide open." });

  if (match.status === "Full-Time") {
    events.push({ id: `${match.id}-full`, type: "full-time", minute: 90, team: "Match", text: "Full-time. This result will be talked about everywhere." });
  }

  return events.sort((a, b) => a.minute - b.minute);
}

export function detectScoreChange(previous: Match, next: Match) {
  if (previous.homeScore !== next.homeScore) return { team: next.home, side: "home" as const };
  if (previous.awayScore !== next.awayScore) return { team: next.away, side: "away" as const };
  return null;
}
