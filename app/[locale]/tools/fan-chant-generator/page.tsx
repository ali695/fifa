import { PageHero } from "@/components/layout/PageHero";
import { SimpleToolShell } from "@/components/tools/SimpleToolShell";
export default function FanChantGeneratorPage() { return <><PageHero kicker="Chant tool" title="Fan Chant Generator"><p>Generate rights-safe original chant ideas for fan discussion and watchalongs.</p></PageHero><section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"><SimpleToolShell title="Original Chant" kicker="Fan voice" fields={["Team", "Mood", "Keyword"]} resultLabel="Original chant line placeholder." /></section></>; }
