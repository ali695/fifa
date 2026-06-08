import type { Locale } from "@/lib/locales";
import { SportTeams } from "@/components/sports/SportTeams";
export default async function HockeyTeamsPage({ params }: { params: Promise<{ locale: Locale }> }) { const { locale } = await params; return <SportTeams locale={locale} sport="hockey" />; }
