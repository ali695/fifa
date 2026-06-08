import { ShieldAlert } from "lucide-react";
import { assetRightsWarning, canUsePublicAsset } from "@/lib/sports/assetRights";
import type { Team } from "@/lib/sports/types";

export function TeamIdentity({ team, size = "md" }: { team: Team; size?: "sm" | "md" | "lg" }) {
  const warning = assetRightsWarning(team.asset);
  const canUse = canUsePublicAsset(team.asset);
  const dimensions = size === "lg" ? "h-20 w-20 text-2xl" : size === "sm" ? "h-9 w-9 text-xs" : "h-14 w-14 text-lg";
  const initials = team.shortName ?? team.name.split(" ").map((part) => part[0]).join("").slice(0, 3);

  return (
    <div className="flex items-center gap-3">
      <div
        className={`${dimensions} relative grid shrink-0 place-items-center rounded-full border border-white/15 bg-[#10131F] font-black text-white shadow-[0_0_28px_rgba(47,128,255,.18)]`}
        style={{
          background: team.asset.colors
            ? `radial-gradient(circle at 30% 20%, ${team.asset.colors.accent}55, transparent 28%), linear-gradient(135deg, ${team.asset.colors.primary}, ${team.asset.colors.secondary})`
            : undefined,
        }}
        title={warning ?? team.name}
      >
        {canUse && team.asset.logoUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={team.asset.logoUrl} alt={`${team.name} logo`} className="h-3/4 w-3/4 object-contain" />
        ) : (
          <span>{initials}</span>
        )}
        {warning ? <ShieldAlert className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full bg-[#05070D] text-[#F5C542]" /> : null}
      </div>
      <div>
        <p className="font-black text-white">{team.name}</p>
        <p className="text-xs text-[#8E96A8]">{team.country ?? team.shortName ?? "Provider metadata pending"}</p>
      </div>
    </div>
  );
}
