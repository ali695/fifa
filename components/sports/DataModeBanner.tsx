import { AlertTriangle, CheckCircle2 } from "lucide-react";
import type { DataMode } from "@/lib/sports/types";

export function DataModeBanner({ mode, warnings }: { mode: DataMode; warnings?: string[] }) {
  if (mode === "provider") {
    return (
      <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#32FF8F]/30 bg-[#32FF8F]/10 px-4 py-2 text-sm font-bold text-[#32FF8F]">
        <CheckCircle2 className="h-4 w-4" /> Verified provider data
      </div>
    );
  }

  if (mode === "mock") {
    return (
      <div className="mb-5 rounded-lg border border-[#F5C542]/35 bg-[#F5C542]/10 p-4 text-sm text-[#F8E2A0]">
        <div className="flex items-center gap-2 font-black">
          <AlertTriangle className="h-4 w-4" /> Mock data active
        </div>
        <p className="mt-2">Development mock data is visible because `NEXT_PUBLIC_USE_MOCK_DATA=true`.</p>
        {warnings?.length ? <p className="mt-2">{warnings.join(" ")}</p> : null}
      </div>
    );
  }

  return null;
}
