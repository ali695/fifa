import { PageHero } from "@/components/layout/PageHero";
import { EmptyState } from "@/components/sports/EmptyState";
import { TeamIdentity } from "@/components/sports/TeamIdentity";
import { CricketKitGenerator } from "@/components/tools/CricketKitGenerator";
import { getSportTeams } from "@/lib/sports";
export default async function CricketTeamDetailPage({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const teams = await getSportTeams("cricket"); const team = teams.items.find((item) => item.slug === slug); if (!team) return <><PageHero kicker="Cricket team" title="Team data unavailable"><p>Real cricket team data is not available yet from the configured provider.</p></PageHero><section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"><EmptyState message={teams.message} /></section></>; return <><PageHero kicker="Cricket team hub" title={team.name}><TeamIdentity team={team} size="lg" /></PageHero><section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"><CricketKitGenerator /></section></>; }
