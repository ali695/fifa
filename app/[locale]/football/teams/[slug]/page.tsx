import { PageHero } from "@/components/layout/PageHero";
import { EmptyState } from "@/components/sports/EmptyState";
import { TeamIdentity } from "@/components/sports/TeamIdentity";
import { JerseyGenerator } from "@/components/tools/JerseyGenerator";
import type { Locale } from "@/lib/locales";
import { getSportTeams } from "@/lib/sports";
export default async function FootballTeamDetailPage({ params }: { params: Promise<{ locale: Locale; slug: string }> }) { const { slug } = await params; const teams = await getSportTeams("football"); const team = teams.items.find((item) => item.slug === slug); if (!team) return <><PageHero kicker="Football team" title="Team data unavailable"><p>Real team data is not available yet from the configured football provider.</p></PageHero><section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"><EmptyState message={teams.message} /></section></>; return <><PageHero kicker="Football team hub" title={team.name}><TeamIdentity team={team} size="lg" /></PageHero><section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"><p className="mb-6 text-[#D9DEE8]">{team.editorialLine}</p><JerseyGenerator preselectedTeam={team.slug} /></section></>; }
