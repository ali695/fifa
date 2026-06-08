import Link from "next/link";
import { Clock, MapPin } from "lucide-react";
import type { Locale } from "@/lib/locales";
import type { Match } from "@/lib/mockData";
import { findTeam } from "@/lib/mockData";
import { localizedPath } from "@/lib/content";

function statusClass(status: Match["status"]) {
  if (status === "Live") return "bg-[#FF315A]/20 text-[#FF315A] ring-[#FF315A]/30";
  if (status === "Half-Time") return "bg-[#F5C542]/20 text-[#F5C542] ring-[#F5C542]/30";
  if (status === "Full-Time") return "bg-white/10 text-[#D9DEE8] ring-white/15";
  return "bg-[#32FF8F]/14 text-[#32FF8F] ring-[#32FF8F]/25";
}

export function MatchCard({ match, locale, compact = false }: { match: Match; locale: Locale; compact?: boolean }) {
  const home = findTeam(match.home);
  const away = findTeam(match.away);

  return (
    <Link
      href={localizedPath(locale, `/matches/${match.id}`)}
      className={`glass group block rounded-lg p-5 transition hover:-translate-y-1 hover:border-[#32FF8F]/45 ${match.status === "Live" ? "goal-pulse" : ""}`}
    >
      <div className="flex items-center justify-between gap-3">
        <span className={`rounded-full px-3 py-1 text-xs font-black uppercase tracking-[0.16em] ring-1 ${statusClass(match.status)}`}>
          {match.status}
        </span>
        <span className="mono text-xs text-[#8E96A8]">{match.stage}</span>
      </div>

      <div className="mt-5 grid grid-cols-[1fr_auto_1fr] items-center gap-3">
        <div className="text-left">
          <span className="inline-flex h-8 w-8 rounded-full border border-white/15" style={{ background: `linear-gradient(135deg, ${home?.colors[0]}, ${home?.colors[1]})` }} />
          <p className="mt-2 font-black text-white">{match.home}</p>
        </div>
        <div className="text-center">
          <p className="mono text-4xl font-black text-white">{match.homeScore} - {match.awayScore}</p>
          <p className="mono mt-1 text-xs text-[#32FF8F]">{match.minute ? `${match.minute}'` : new Date(match.date).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</p>
        </div>
        <div className="text-right">
          <span className="inline-flex h-8 w-8 rounded-full border border-white/15" style={{ background: `linear-gradient(135deg, ${away?.colors[0]}, ${away?.colors[1]})` }} />
          <p className="mt-2 font-black text-white">{match.away}</p>
        </div>
      </div>

      {!compact ? (
        <div className="mt-5 flex flex-wrap gap-3 text-xs text-[#8E96A8]">
          <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> {new Date(match.date).toLocaleString()}</span>
          <span className="inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" /> {match.venue}</span>
        </div>
      ) : null}
    </Link>
  );
}
