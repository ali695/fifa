import { PageHero } from "@/components/layout/PageHero";
import { SimpleToolShell } from "@/components/tools/SimpleToolShell";
export default function ScorePredictorPage() { return <><PageHero kicker="Score tool" title="Score Predictor"><p>Predict a scoreline or cricket chase without gambling mechanics.</p></PageHero><section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"><SimpleToolShell title="Score Prediction Card" kicker="Fan prediction" fields={["Team A", "Team B", "Sport", "Score"]} resultLabel="Prediction ready for sharing." /></section></>; }
