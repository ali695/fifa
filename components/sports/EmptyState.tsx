import { AlertTriangle, Database } from "lucide-react";

export function EmptyState({
  title = "No verified live data available",
  message,
  tone = "empty",
}: {
  title?: string;
  message?: string;
  tone?: "empty" | "warning";
}) {
  const Icon = tone === "warning" ? AlertTriangle : Database;
  return (
    <div className="glass rounded-lg p-8 text-center">
      <Icon className={`mx-auto h-10 w-10 ${tone === "warning" ? "text-[#F5C542]" : "text-[#32FF8F]"}`} />
      <h2 className="mt-4 text-2xl font-black text-white">{title}</h2>
      <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-[#D9DEE8]">
        {message ?? "Fixture data is not available yet from the configured data provider."}
      </p>
    </div>
  );
}
