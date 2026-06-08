import { redirect } from "next/navigation";
import type { Locale } from "@/lib/locales";
export default async function MatchRedirect({ params }: { params: Promise<{ locale: Locale }> }) { const { locale } = await params; redirect(`/${locale}/live-scores`); }
