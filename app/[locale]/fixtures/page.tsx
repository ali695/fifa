import { redirect } from "next/navigation";
import type { Locale } from "@/lib/locales";
export default async function FixturesRedirect({ params }: { params: Promise<{ locale: Locale }> }) { const { locale } = await params; redirect(`/${locale}/football/fixtures`); }
