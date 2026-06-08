"use client";

import { useMemo, useState, useTransition } from "react";
import { motion } from "framer-motion";
import { RefreshCcw } from "lucide-react";
import type { Locale } from "@/lib/locales";
import { matches as seedMatches, type Match } from "@/lib/mockData";
import { MatchCard } from "./MatchCard";

const filters = ["Today", "Tomorrow", "Group Stage", "Knockouts", "Live Now", "Finished"] as const;

export function LiveScoresBoard({ locale }: { locale: Locale }) {
  const [filter, setFilter] = useState<(typeof filters)[number]>("Today");
  const [matches, setMatches] = useState<Match[]>(seedMatches);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState("");

  const visible = useMemo(() => {
    if (filter === "Live Now") return matches.filter((match) => match.status === "Live");
    if (filter === "Finished") return matches.filter((match) => match.status === "Full-Time");
    if (filter === "Group Stage") return matches.filter((match) => match.stage === "Group Stage");
    if (filter === "Knockouts") return matches.filter((match) => match.stage === "Knockouts");
    return matches;
  }, [filter, matches]);

  function refresh() {
    setError("");
    startTransition(async () => {
      try {
        const response = await fetch("/api/fixtures", { cache: "no-store" });
        if (!response.ok) throw new Error("Could not refresh fixtures");
        const data = (await response.json()) as { matches: Match[] };
        setMatches(data.matches);
      } catch {
        setError("Live refresh failed. Showing cached mock data.");
      }
    });
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="mobile-scroll flex gap-2 overflow-x-auto">
          {filters.map((item) => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              className={`focus-ring shrink-0 rounded-full px-4 py-2 text-sm font-bold transition ${filter === item ? "bg-[#32FF8F] text-[#05070D]" : "border border-white/12 bg-white/6 text-[#D9DEE8]"}`}
            >
              {item}
            </button>
          ))}
        </div>
        <button onClick={refresh} className="focus-ring inline-flex items-center gap-2 rounded-full border border-white/12 px-4 py-2 text-sm font-black text-white hover:bg-white/10">
          <RefreshCcw className={`h-4 w-4 ${isPending ? "animate-spin" : ""}`} /> Refresh
        </button>
      </div>

      {error ? <p className="mt-4 rounded-lg border border-[#FF315A]/30 bg-[#FF315A]/10 p-3 text-sm text-[#FFB2C0]">{error}</p> : null}

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        {isPending
          ? Array.from({ length: 4 }).map((_, index) => <div key={index} className="h-56 animate-pulse rounded-lg border border-white/10 bg-white/6" />)
          : visible.map((match, index) => (
              <motion.div key={match.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }}>
                <MatchCard match={match} locale={locale} />
              </motion.div>
            ))}
      </div>
    </div>
  );
}
