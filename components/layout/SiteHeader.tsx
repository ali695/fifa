import Link from "next/link";
import { Activity, CalendarDays, Newspaper, Radio, Shirt, Table2, Trophy } from "lucide-react";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/lib/locales";
import { localizedPath } from "@/lib/content";

const nav = [
  { key: "scores", href: "/live-scores", icon: Activity },
  { key: "fixtures", href: "/fixtures", icon: CalendarDays },
  { key: "groups", href: "/groups", icon: Table2 },
  { key: "teams", href: "/teams", icon: Trophy },
  { key: "news", href: "/news", icon: Newspaper },
  { key: "tools", href: "/tools", icon: Shirt },
  { key: "watchalong", href: "/watchalong", icon: Radio },
] as const;

export async function SiteHeader({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale });

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#05070D]/82 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link href={localizedPath(locale)} className="group flex items-center gap-3 focus-ring rounded">
          <span className="relative grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/8 shadow-[0_0_32px_rgba(50,255,143,.22)]">
            <span className="absolute inset-2 rounded-full border border-[#32FF8F]/50" />
            <span className="h-3 w-3 rounded-full bg-[#F5C542]" />
          </span>
          <span>
            <span className="block text-sm font-black uppercase tracking-[0.22em] text-white">World Cup</span>
            <span className="block text-xs font-bold uppercase tracking-[0.32em] text-[#32FF8F]">Pulse</span>
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {nav.map(({ key, href, icon: Icon }) => (
            <Link
              key={key}
              href={localizedPath(locale, href)}
              className="focus-ring flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-[#D9DEE8] transition hover:bg-white/10 hover:text-white"
            >
              <Icon aria-hidden className="h-4 w-4 text-[#32FF8F]" />
              {t(`nav.${key}`)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/overlay"
            className="focus-ring hidden rounded-full border border-[#32FF8F]/40 px-3 py-2 text-xs font-black uppercase tracking-[0.18em] text-[#32FF8F] transition hover:bg-[#32FF8F] hover:text-[#05070D] sm:inline-flex"
          >
            OBS
          </Link>
          <Link
            href={localizedPath(locale, "/live-scores")}
            className="focus-ring rounded-full bg-[#32FF8F] px-4 py-2 text-sm font-black text-[#05070D] transition hover:bg-[#F5C542]"
          >
            {t("nav.scores")}
          </Link>
        </div>
      </div>
      <div className="mobile-scroll flex gap-2 overflow-x-auto border-t border-white/8 px-4 py-2 lg:hidden">
        {nav.map(({ key, href, icon: Icon }) => (
          <Link
            key={key}
            href={localizedPath(locale, href)}
            className="flex shrink-0 items-center gap-2 rounded-full border border-white/10 bg-white/6 px-3 py-2 text-xs font-semibold text-[#D9DEE8]"
          >
            <Icon aria-hidden className="h-3.5 w-3.5 text-[#32FF8F]" />
            {t(`nav.${key}`)}
          </Link>
        ))}
      </div>
    </header>
  );
}
