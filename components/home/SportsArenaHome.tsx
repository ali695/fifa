import Link from "next/link";
import { Activity, ArrowRight, Bell, Radio, ShieldCheck, Shirt, Sparkles, Trophy } from "lucide-react";
import { FAQ } from "@/components/layout/FAQ";
import { ArticleCard } from "@/components/news/ArticleCard";
import { DataModeBanner } from "@/components/sports/DataModeBanner";
import { EmptyState } from "@/components/sports/EmptyState";
import { SportsFixtureCard } from "@/components/sports/SportsFixtureCard";
import { localizedPath } from "@/lib/content";
import type { Locale } from "@/lib/locales";
import { articles } from "@/lib/mockData";
import { getLiveScores, sportConfigs } from "@/lib/sports";

const heroLabels = ["World Cup Arena", "Cricket Matchday", "Hockey Night", "Final Whistle", "Live Arena"];

export async function SportsArenaHome({ locale }: { locale: Locale }) {
  const liveScores = await getLiveScores();
  const sportCards = ["football", "cricket", "hockey", "basketball", "tennis", "formula-1"];
  const toolCards = [
    ["Fan Jersey Name Generator", "/tools/fan-jersey-name-generator", Shirt],
    ["Cricket Kit Name Generator", "/tools/cricket-kit-name-generator", Trophy],
    ["Hockey Jersey Name Generator", "/tools/hockey-jersey-name-generator", Activity],
    ["Match Predictor", "/tools/match-predictor", Sparkles],
    ["Tournament Bracket Predictor", "/tools/tournament-bracket-predictor", Trophy],
    ["Fan Poster Generator", "/tools/fan-poster-generator", Shirt],
  ] as const;

  return (
    <>
      <section className="stadium-bg relative min-h-[92vh] overflow-hidden border-b border-white/10">
        <div className="pitch-lines absolute inset-0 opacity-45" />
        <div className="absolute left-1/2 top-0 h-[36rem] w-[56rem] -translate-x-1/2 rounded-full bg-[#2F80FF]/18 blur-3xl" />
        <div className="ticker-mask absolute inset-x-0 top-0 z-10 border-b border-white/10 bg-[#05070D]/75 py-3">
          <div className="flex min-w-max animate-[ticker_28s_linear_infinite] gap-10 text-xs font-black uppercase tracking-[0.28em] text-[#32FF8F]">
            {[...heroLabels, ...heroLabels, ...heroLabels].map((label, index) => <span key={`${label}-${index}`}>{label}</span>)}
          </div>
        </div>

        <div className="relative z-20 mx-auto grid min-h-[92vh] max-w-7xl items-center gap-10 px-4 pb-16 pt-28 sm:px-6 lg:grid-cols-[1.08fr_.92fr] lg:px-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#32FF8F]/30 bg-[#32FF8F]/10 px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-[#32FF8F]">
              <ShieldCheck className="h-4 w-4" /> Independent global sports fan platform
            </div>
            <h1 className="mt-7 max-w-5xl text-balance text-5xl font-black leading-[0.95] text-white sm:text-7xl lg:text-8xl">
              Every Match. Every Moment. One Global Sports Arena.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#D9DEE8]">
              Live scores, matchday stories, fan tools, watchalongs and sports energy across football, cricket, hockey and more.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={localizedPath(locale, "/live-scores")} className="focus-ring rounded-full bg-[#32FF8F] px-5 py-3 text-sm font-black text-[#05070D] hover:bg-[#F5C542]">Open Live Scores</Link>
              <Link href={localizedPath(locale, "/football")} className="focus-ring rounded-full border border-white/15 px-5 py-3 text-sm font-black text-white hover:bg-white/10">Explore Football</Link>
              <Link href={localizedPath(locale, "/tools/fan-jersey-name-generator")} className="focus-ring rounded-full border border-[#F5C542]/35 px-5 py-3 text-sm font-black text-[#F5C542] hover:bg-[#F5C542] hover:text-[#05070D]">Create Your Fan Jersey</Link>
              <Link href={localizedPath(locale, "/news")} className="focus-ring rounded-full border border-white/15 px-5 py-3 text-sm font-black text-white hover:bg-white/10">Read Today&apos;s Sports News</Link>
            </div>
          </div>

          <div className="glass rounded-lg p-5">
            <div className="mb-4 flex items-center justify-between gap-3">
              <p className="text-sm font-black uppercase tracking-[0.22em] text-[#F5C542]">Global Live Ticker</p>
              <Link href={localizedPath(locale, "/live-scores")} className="text-sm font-black text-[#32FF8F]">Open center</Link>
            </div>
            <DataModeBanner mode={liveScores.mode} warnings={liveScores.warnings} />
            <div className="grid gap-3">
              {liveScores.items.length ? liveScores.items.slice(0, 3).map((fixture) => <SportsFixtureCard key={fixture.id} fixture={fixture} locale={locale} compact />) : <EmptyState title="No live matches right now" message={liveScores.message} />}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionTitle kicker="Global Live Pulse" title="All sports, one live center" />
        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          {liveScores.items.length ? liveScores.items.slice(0, 4).map((fixture) => <SportsFixtureCard key={fixture.id} fixture={fixture} locale={locale} />) : <EmptyState message={liveScores.message} />}
        </div>
      </section>

      <section className="bg-[#080B12] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle kicker="Featured Sports Hubs" title="Pick your arena" />
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {sportCards.map((sport) => {
              const config = sportConfigs[sport];
              return (
                <Link key={sport} href={localizedPath(locale, config.path)} className="glass group rounded-lg p-6 transition hover:-translate-y-1" style={{ boxShadow: `0 24px 80px ${config.accent}12` }}>
                  <div className="h-2 w-24 rounded-full" style={{ background: config.accent }} />
                  <h2 className="mt-6 text-3xl font-black text-white">{config.label} Arena</h2>
                  <p className="mt-3 text-sm leading-6 text-[#D9DEE8]">{config.intro}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-black" style={{ color: config.accent }}>Open hub <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <CampaignSection
        locale={locale}
        kicker="World Cup campaign"
        title="Follow the world&apos;s biggest football month with live scores, emotional stories, fan tools and watchalong energy."
        href="/football/world-cup-2026"
        cta="Enter World Cup Arena"
        accent="#32FF8F"
      />
      <CampaignSection
        locale={locale}
        kicker="Cricket campaign"
        title="Cricket Matchday, From First Ball to Final Over."
        body="T20, ODI, Test, leagues and tournaments with cricket-specific scorecards, kit tools and chase-ready predictor architecture."
        href="/cricket"
        cta="Open Cricket Arena"
        accent="#00D4FF"
      />
      <CampaignSection
        locale={locale}
        kicker="Hockey campaign"
        title="Fast breaks, power plays and final-period drama."
        body="Built for ice hockey and field hockey with period-aware live scores, power play states and arena-style overlays."
        href="/hockey"
        cta="Open Hockey Arena"
        accent="#FF315A"
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionTitle kicker="Fan Tools" title="Viral tools for every matchday identity" />
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {toolCards.map(([title, href, Icon]) => (
            <Link key={title} href={localizedPath(locale, href)} className="glass group rounded-lg p-6 transition hover:-translate-y-1">
              <Icon className="h-8 w-8 text-[#32FF8F]" />
              <h2 className="mt-4 text-2xl font-black text-white">{title}</h2>
              <p className="mt-3 text-sm leading-6 text-[#D9DEE8]">Shareable, mobile-first and rights-safe. Generic fan concepts only unless licensed assets are provided.</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-[#080B12] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle kicker="News and Stories" title="Original sports editorial, never scraped feeds" />
          <div className="mt-8 grid gap-4 lg:grid-cols-3">{articles.slice(0, 4).map((article, index) => <ArticleCard key={article.slug} article={article} locale={locale} featured={index === 0} />)}</div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="glass rounded-lg p-8">
          <Radio className="h-8 w-8 text-[#F5C542]" />
          <h2 className="mt-4 text-3xl font-black text-white">Watchalong energy, rights-safe by design</h2>
          <p className="mt-3 text-[#D9DEE8]">No match footage shown. Live commentary, reactions, score updates and fan discussion only.</p>
          <Link href={localizedPath(locale, "/watchalong")} className="mt-6 inline-flex rounded-full bg-white px-5 py-3 font-black text-[#05070D]">Join the Watchalong</Link>
        </div>
        <div className="glass rounded-lg p-8">
          <Bell className="h-8 w-8 text-[#FF315A]" />
          <h2 className="mt-4 text-3xl font-black text-white">Get the Daily Sports Pulse.</h2>
          <p className="mt-3 text-[#D9DEE8]">Scores, fixtures, predictions, stories, fan tools and matchday alerts.</p>
          <div className="mt-6 flex overflow-hidden rounded-full border border-white/12 bg-white/6">
            <input aria-label="Email address" className="min-w-0 flex-1 bg-transparent px-4 py-3 outline-none" placeholder="fan@example.com" />
            <button className="bg-[#32FF8F] px-5 font-black text-[#05070D]">Join</button>
          </div>
        </div>
      </section>
      <FAQ />
    </>
  );
}

function CampaignSection({ locale, kicker, title, body, href, cta, accent }: { locale: Locale; kicker: string; title: string; body?: string; href: string; cta: string; accent: string }) {
  return (
    <section className="border-y border-white/10 bg-[#10131F] py-12">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-[1fr_auto] lg:items-center lg:px-8">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.24em]" style={{ color: accent }}>{kicker}</p>
          <h2 className="mt-3 max-w-4xl text-balance text-3xl font-black text-white sm:text-5xl" dangerouslySetInnerHTML={{ __html: title }} />
          {body ? <p className="mt-4 max-w-3xl text-[#D9DEE8]">{body}</p> : null}
        </div>
        <Link href={localizedPath(locale, href)} className="rounded-full px-5 py-3 text-sm font-black text-[#05070D]" style={{ background: accent }}>{cta}</Link>
      </div>
    </section>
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
