import { HomeExperience } from "@/components/home/HomeExperience";
import { FAQ } from "@/components/layout/FAQ";
import { localeProfiles, type Locale } from "@/lib/locales";

export default async function HomePage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const profile = localeProfiles[locale];

  return (
    <>
      <HomeExperience locale={locale} />
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="glass rounded-lg p-8">
          <h2 className="text-3xl font-black text-white">World Cup 2026 fan coverage for {profile.market}</h2>
          <p className="mt-4 max-w-4xl text-[#D9DEE8]">
            World Cup Pulse blends live score energy, original editorial, fan tools, watchalong scheduling,
            sponsor-ready placements and multilingual SEO so supporters can follow the tournament in their own rhythm.
          </p>
        </div>
      </section>
      <FAQ />
    </>
  );
}
