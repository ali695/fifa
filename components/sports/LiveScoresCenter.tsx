"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import { RefreshCcw } from "lucide-react";
import type { Locale } from "@/lib/locales";
import type { Fixture } from "@/lib/sports/types";
import { DataModeBanner } from "./DataModeBanner";
import { EmptyState } from "./EmptyState";
import { SportsFixtureCard } from "./SportsFixtureCard";

const sportTabs = ["all", "football", "cricket", "hockey", "basketball", "tennis"] as const;
const filters = ["All", "Live Now", "Today", "Tomorrow", "Finished", "Upcoming"] as const;

export function LiveScoresCenter({
  locale,
  initialFixtures,
  initialMode,
  endpoint = "/api/live-scores",
  initialMessage,
  initialSport = "all",
}: {
  locale: Locale;
  initialFixtures: Fixture[];
  initialMode: "provider" | "mock" | "empty" | "error";
  endpoint?: string;
  initialMessage?: string;
  initialSport?: (typeof sportTabs)[number];
}) {
  const [fixtures, setFixtures] = useState(initialFixtures);
  const [mode, setMode] = useState(initialMode);
  const [message, setMessage] = useState(initialMessage);
  const [sport, setSport] = useState<(typeof sportTabs)[number]>(initialSport);
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [isPending, startTransition] = useTransition();

  const visible = useMemo(() => {
    return fixtures.filter((fixture) => {
      if (sport !== "all" && fixture.sport !== sport) return false;
      if (filter === "Live Now") return ["Live", "First Half", "Second Half", "Extra Time"].includes(fixture.status);
      if (filter === "Finished") return fixture.status === "Finished";
      if (filter === "Upcoming") return ["Not Started", "TBD"].includes(fixture.status);
      return true;
    });
  }, [filter, fixtures, sport]);

  function refresh() {
    startTransition(async () => {
      try {
        const response = await fetch(endpoint, { cache: "no-store" });
        if (!response.ok) throw new Error("Provider unavailable");
        const data = (await response.json()) as { mode: typeof mode; fixtures: Fixture[]; message?: string };
        setFixtures(data.fixtures);
        setMode(data.mode);
        setMessage(data.message);
      } catch {
        setMode("error");
        setMessage("Live data is temporarily unavailable.");
      }
    });
  }

  useEffect(() => {
    const hasLive = fixtures.some((fixture) => fixture.status === "Live");
    if (!hasLive) return;
    const timer = window.setInterval(refresh, 30000);
    return () => window.clearInterval(timer);
  });

  return (
    <div>
      <DataModeBanner mode={mode} />
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="mobile-scroll flex gap-2 overflow-x-auto">
          {sportTabs.map((tab) => (
            <button key={tab} onClick={() => setSport(tab)} className={`shrink-0 rounded-full px-4 py-2 text-sm font-black capitalize ${sport === tab ? "bg-[#32FF8F] text-[#05070D]" : "border border-white/12 bg-white/6 text-[#D9DEE8]"}`}>
              {tab === "all" ? "All" : tab}
            </button>
          ))}
        </div>
        <button onClick={refresh} className="inline-flex items-center gap-2 rounded-full border border-white/12 px-4 py-2 text-sm font-black text-white">
          <RefreshCcw className={`h-4 w-4 ${isPending ? "animate-spin" : ""}`} /> Refresh
        </button>
      </div>
      <div className="mobile-scroll mb-6 flex gap-2 overflow-x-auto">
        {filters.map((item) => (
          <button key={item} onClick={() => setFilter(item)} className={`shrink-0 rounded-full px-4 py-2 text-sm font-bold ${filter === item ? "bg-white text-[#05070D]" : "border border-white/12 bg-white/6 text-[#D9DEE8]"}`}>
            {item}
          </button>
        ))}
      </div>
      {isPending ? (
        <div className="grid gap-4 lg:grid-cols-2">{Array.from({ length: 4 }).map((_, index) => <div key={index} className="h-48 animate-pulse rounded-lg border border-white/10 bg-white/6" />)}</div>
      ) : visible.length ? (
        <div className="grid gap-4 lg:grid-cols-2">{visible.map((fixture) => <SportsFixtureCard key={fixture.id} fixture={fixture} locale={locale} />)}</div>
      ) : (
        <EmptyState title={mode === "error" ? "Live data is temporarily unavailable." : "No live matches right now."} message={message ?? "Check upcoming fixtures once the provider releases data."} tone={mode === "error" ? "warning" : "empty"} />
      )}
    </div>
  );
}
