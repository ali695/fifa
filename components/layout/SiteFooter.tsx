import Link from "next/link";
import { Mail, Megaphone, Radio, ShieldCheck } from "lucide-react";
import { localeProfiles, locales, type Locale } from "@/lib/locales";
import { localizedPath } from "@/lib/content";

const links = [
  ["Live Scores", "/live-scores"],
  ["Football", "/football"],
  ["Cricket", "/cricket"],
  ["Hockey", "/hockey"],
  ["All Sports", "/sports"],
  ["News", "/news"],
  ["Tools", "/tools"],
  ["Watchalong", "/watchalong"],
  ["Advertise", "/advertise"],
  ["Privacy", "/privacy"],
  ["Terms", "/terms"],
  ["Disclaimer", "/disclaimer"],
] as const;

export async function SiteFooter({ locale }: { locale: Locale }) {
  const profile = localeProfiles[locale];

  return (
    <footer className="border-t border-white/10 bg-[#080B12]">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1.2fr_.8fr_.8fr] lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/8">
              <span className="h-4 w-4 rounded-full bg-[#32FF8F]" />
            </span>
            <div>
              <p className="text-lg font-black uppercase tracking-[0.18em]">Sports Pulse Arena</p>
              <p className="text-sm text-[#8E96A8]">{profile.footerLine}</p>
            </div>
          </div>
          <p className="mt-5 max-w-xl text-sm leading-6 text-[#D9DEE8]">
            Sports Pulse Arena is an independent sports fan platform. It is not affiliated with FIFA, ICC, NHL, UEFA, national teams, clubs, leagues, broadcasters or tournament organizers. Fan-first live scores, original editorial, watchalong tools,
            sponsor-ready placements and API-ready multi-sport data architecture.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-xs text-[#D9DEE8]">
              <ShieldCheck className="h-4 w-4 text-[#32FF8F]" /> Rights-safe fan platform
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-xs text-[#D9DEE8]">
              <Radio className="h-4 w-4 text-[#F5C542]" /> No match footage shown
            </span>
          </div>
        </div>

        <div>
          <h2 className="text-sm font-black uppercase tracking-[0.22em] text-[#32FF8F]">Explore</h2>
          <div className="mt-4 grid grid-cols-2 gap-2">
            {links.map(([label, href]) => (
              <Link key={href} href={localizedPath(locale, href)} className="text-sm text-[#D9DEE8] hover:text-white">
                {label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-sm font-black uppercase tracking-[0.22em] text-[#F5C542]">Daily Matchday Pulse</h2>
          <div className="mt-4 flex overflow-hidden rounded-full border border-white/12 bg-white/6">
            <label className="sr-only" htmlFor="newsletter-footer">Email</label>
            <input id="newsletter-footer" className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm outline-none placeholder:text-[#8E96A8]" placeholder="fan@example.com" />
            <button className="focus-ring inline-flex items-center gap-2 bg-[#32FF8F] px-4 text-sm font-black text-[#05070D]">
              <Mail className="h-4 w-4" /> Join
            </button>
          </div>
          <Link href={localizedPath(locale, "/advertise")} className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/12 px-4 py-2 text-sm font-bold text-white hover:bg-white/10">
            <Megaphone className="h-4 w-4 text-[#FF315A]" /> Sponsor the Pulse
          </Link>
          <div className="mt-5 flex flex-wrap gap-2">
            {locales.slice(0, 12).map((item) => (
              <Link key={item} href={`/${item}`} className="rounded-full bg-white/6 px-2.5 py-1 text-xs text-[#8E96A8] hover:text-white">
                {localeProfiles[item].label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
