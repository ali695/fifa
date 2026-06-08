import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { pageCopy } from "@/lib/content";
import type { Locale } from "@/lib/locales";
import { standings } from "@/lib/mockData";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(locale, "/groups", "World Cup 2026 Groups and Standings", pageCopy.groups.body);
}

export default function GroupsPage() {
  return (
    <>
      <PageHero kicker={pageCopy.groups.kicker} title={pageCopy.groups.title}><p>{pageCopy.groups.body}</p></PageHero>
      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-12 sm:px-6 lg:px-8">
        {standings.map((group) => (
          <div key={group.group} className="glass overflow-hidden rounded-lg">
            <h2 className="border-b border-white/10 p-5 text-2xl font-black text-white">{group.group}</h2>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-left">
                <thead className="bg-white/6 text-xs uppercase tracking-[0.16em] text-[#8E96A8]"><tr>{["Team", "P", "W", "D", "L", "G", "Pts"].map((h) => <th key={h} className="p-4">{h}</th>)}</tr></thead>
                <tbody>
                  {group.rows.map((row, index) => (
                    <tr key={row.team} className={`border-t border-white/8 ${index < 2 ? "bg-[#32FF8F]/8" : ""}`}>
                      <td className="p-4 font-black text-white">{row.team}</td>
                      <td className="p-4 mono">{row.played}</td><td className="p-4 mono">{row.wins}</td><td className="p-4 mono">{row.draws}</td><td className="p-4 mono">{row.losses}</td><td className="p-4 mono">{row.goals}</td><td className="p-4 mono font-black text-[#32FF8F]">{row.points}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </section>
    </>
  );
}
