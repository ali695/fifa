import { PageHero } from "@/components/layout/PageHero";
import { HockeyJerseyGenerator } from "@/components/tools/HockeyJerseyGenerator";
export default function HockeyJerseyPage() { return <><PageHero kicker="Hockey fan tool" title="Hockey Jersey Name Generator"><p>Create a shareable hockey jersey identity. Generic fan concept only, not official jersey artwork.</p></PageHero><section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"><HockeyJerseyGenerator /></section></>; }
