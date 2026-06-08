"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BadgeCheck, Bell, CalendarClock, Radio, Shirt, Sparkles, Trophy } from "lucide-react";
import type { Locale } from "@/lib/locales";
import { localeProfiles } from "@/lib/locales";
import { articles, matches, teams } from "@/lib/mockData";
import { localizedPath } from "@/lib/content";
import { MatchCard } from "@/components/scoreboard/MatchCard";
import { ArticleCard } from "@/components/news/ArticleCard";

const tickerItems = [
  "GOAL ALERTS",
  "USA 1-1 ENGLAND 67'",
  "BRAZIL VS GERMANY NEXT",
  "FAN POLL: 54% HOME WIN",
  "WATCHALONG LIVE TONIGHT",
];

export function HomeExperience({ locale }: { locale: Locale }) {
  const profile = localeProfiles[locale];
  const featured = matches[0];

  return (
    <>
      <section className="stadium-bg relative min-h-[92vh] overflow-hidden border-b border-white/10">
        <div className="pitch-lines absolute inset-0 opacity-45" />
        {[10, 34, 58, 82].map((left, index) => (
          <motion.span
            key={left}
            className="absolute top-0 h-[78vh] w-16 origin-top rounded-full bg-[#2F80FF]/15 blur-2xl"
            style={{ left: `${left}%`, rotate: index % 2 ? 16 : -16 }}
            animate={{ opacity: [0.12, 0.55, 0.16], x: [0, index % 2 ? 30 : -30, 0] }}
            transition={{ duration: 4 + index, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
        <div className="ticker-mask absolute inset-x-0 top-0 z-10 border-b border-white/10 bg-[#05070D]/70 py-3">
          <motion.div
            className="flex min-w-max gap-10 text-xs font-black uppercase tracking-[0.28em] text-[#32FF8F]"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
          >
            {[...tickerItems, ...tickerItems].map((item, index) => (
              <span key={`${item}-${index}`}>{item}</span>
            ))}
          </motion.div>
        </div>

        <div className="relative z-20 mx-auto grid min-h-[92vh] max-w-7xl items-center gap-10 px-4 pb-16 pt-28 sm:px-6 lg:grid-cols-[1.05fr_.95fr] lg:px-8">
          <motion.div initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#32FF8F]/30 bg-[#32FF8F]/10 px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-[#32FF8F]">
              <BadgeCheck className="h-4 w-4" /> World Cup 2026 Fan Coverage
            </div>
            <h1 className="mt-7 max-w-5xl text-balance text-5xl font-black leading-[0.95] text-white sm:text-7xl lg:text-8xl">
              {profile.homeHeadline}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#D9DEE8]">{profile.homeSubheadline}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={localizedPath(locale, "/live-scores")} className="focus-ring rounded-full bg-[#32FF8F] px-5 py-3 text-sm font-black text-[#05070D] hover:bg-[#F5C542]">
                {profile.ctas.live}
              </Link>
              <Link href={localizedPath(locale, "/tools/jersey-name-generator")} className="focus-ring rounded-full border border-white/15 px-5 py-3 text-sm font-black text-white hover:bg-white/10">
                {profile.ctas.jersey}
              </Link>
              <Link href={localizedPath(locale, "/news")} className="focus-ring rounded-full border border-[#F5C542]/35 px-5 py-3 text-sm font-black text-[#F5C542] hover:bg-[#F5C542] hover:text-[#05070D]">
                {profile.ctas.news}
              </Link>
            </div>
            <div className="mt-8 grid max-w-xl grid-cols-3 overflow-hidden rounded-lg border border-white/12 bg-white/6">
              {["Days", "Hours", "Minutes"].map((unit, index) => (
                <div key={unit} className="border-r border-white/10 p-4 last:border-r-0">
                  <p className="mono text-3xl font-black text-white">{[6, 13, 42][index]}</p>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8E96A8]">{unit}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.25, duration: 0.8 }} className="relative">
            <div className="absolute inset-0 rounded-full bg-[#32FF8F]/20 blur-3xl" />
            <div className="glass relative rounded-lg p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase tracking-[0.2em] text-[#F5C542]">Featured Match Center</span>
                <span className="rounded-full bg-[#FF315A]/15 px-3 py-1 text-xs font-black text-[#FF315A]">LIVE</span>
              </div>
              <MatchCard match={featured} locale={locale} compact />
              <div className="mt-5 grid grid-cols-3 gap-3">
                {["Form", "Fan poll", "Kickoff"].map((label, index) => (
                  <div key={label} className="rounded-lg border border-white/10 bg-[#10131F]/80 p-4">
                    <p className="text-xs uppercase tracking-[0.16em] text-[#8E96A8]">{label}</p>
                    <p className="mono mt-2 text-lg font-black text-white">{["W-D-W", "54%", "20:00"][index]}</p>
                  </div>
                ))}
              </div>
              <Link href={localizedPath(locale, "/watchalong")} className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-4 py-3 text-sm font-black text-[#05070D]">
                <Radio className="h-4 w-4" /> {profile.ctas.watchalong}
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionTitle kicker="Live Match Pulse" title="Today’s matches with scoreboard energy" />
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {matches.slice(0, 3).map((match) => <MatchCard key={match.id} match={match} locale={locale} />)}
        </div>
      </section>

      <section className="bg-[#080B12] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle kicker="Fan Tools" title="Create something your friends will send around" />
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {[
              { title: "Fan Jersey Name Generator", body: "Name, number, style and a shareable football identity.", href: "/tools/jersey-name-generator", Icon: Shirt },
              { title: "Match Predictor", body: "Pick the winner, scoreline, first scorer and confidence.", href: "/tools/match-predictor", Icon: Trophy },
              { title: "Matchday Poster Generator", body: "Build a social poster for a match-night mood.", href: "/tools/matchday-poster-generator", Icon: Sparkles },
            ].map(({ title, body, href, Icon }) => (
              <Link key={title} href={localizedPath(locale, href)} className="glass group rounded-lg p-6 transition hover:-translate-y-1 hover:border-[#32FF8F]/45">
                <Icon className="h-8 w-8 text-[#32FF8F]" />
                <h2 className="mt-5 text-2xl font-black text-white">{title}</h2>
                <p className="mt-3 text-sm leading-6 text-[#D9DEE8]">{body}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-black text-[#F5C542]">Share CTA <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionTitle kicker="News and Stories" title="Original matchday editorial, not scraped feeds" />
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {articles.slice(0, 4).map((article, index) => <ArticleCard key={article.slug} article={article} locale={locale} featured={index === 0} />)}
        </div>
      </section>

      <section className="bg-[#10131F] py-14">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-[.9fr_1.1fr] lg:px-8">
          <div>
            <SectionTitle kicker="Global Fan Wall" title="Which nation are you backing?" />
            <p className="mt-4 text-[#D9DEE8]">Pick a color, join the poll and watch country support cards climb during matchdays.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {teams.slice(0, 4).map((team) => (
              <button key={team.slug} className="glass focus-ring rounded-lg p-4 text-left transition hover:-translate-y-1">
                <span className="inline-flex h-7 w-7 rounded-full" style={{ background: `linear-gradient(135deg, ${team.colors[0]}, ${team.colors[1]})` }} />
                <p className="mt-3 font-black text-white">{team.name}</p>
                <p className="mono text-sm text-[#32FF8F]">{team.fanCount} backing</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="glass rounded-lg p-8">
          <Bell className="h-8 w-8 text-[#F5C542]" />
          <h2 className="mt-4 text-3xl font-black text-white">Get the Daily Matchday Pulse</h2>
          <p className="mt-3 text-[#D9DEE8]">Fixtures, predictions, big stories, fan tools and live alerts ready for the next kickoff.</p>
          <div className="mt-6 flex overflow-hidden rounded-full border border-white/12 bg-white/6">
            <input aria-label="Email address" className="min-w-0 flex-1 bg-transparent px-4 py-3 outline-none" placeholder="fan@example.com" />
            <button className="bg-[#32FF8F] px-5 font-black text-[#05070D]">Join</button>
          </div>
        </div>
        <div className="glass rounded-lg p-8">
          <CalendarClock className="h-8 w-8 text-[#FF315A]" />
          <h2 className="mt-4 text-3xl font-black text-white">Watchalong nights built for fans</h2>
          <p className="mt-3 text-[#D9DEE8]">No match footage shown. Live commentary, reactions and score updates only.</p>
          <Link href={localizedPath(locale, "/watchalong")} className="mt-6 inline-flex rounded-full bg-white px-5 py-3 font-black text-[#05070D]">
            Join the Live Watchalong
          </Link>
        </div>
      </section>
    </>
  );
}

function SectionTitle({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div>
      <p className="text-sm font-black uppercase tracking-[0.24em] text-[#32FF8F]">{kicker}</p>
      <h2 className="mt-3 max-w-3xl text-balance text-3xl font-black text-white sm:text-5xl">{title}</h2>
    </div>
  );
}
