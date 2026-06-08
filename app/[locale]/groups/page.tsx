import { redirect } from "next/navigation";
import type { Locale } from "@/lib/locales";
export default async function GroupsRedirect({ params }: { params: Promise<{ locale: Locale }> }) { const { locale } = await params; redirect(`/${locale}/football/world-cup-2026`); }
