import { PageHero } from "@/components/layout/PageHero";
import { CricketKitGenerator } from "@/components/tools/CricketKitGenerator";
export default function CricketKitPage() { return <><PageHero kicker="Cricket fan tool" title="Cricket Kit Name Generator"><p>Create a shareable cricket kit identity. Generic fan concept only, not official kit artwork.</p></PageHero><section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"><CricketKitGenerator /></section></>; }
