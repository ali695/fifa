import { SportsArenaHome } from "@/components/home/SportsArenaHome";
import type { Locale } from "@/lib/locales";

export default async function HomePage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return <SportsArenaHome locale={locale} />;
}
