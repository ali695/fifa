import type { TeamAsset } from "./types";

export function canUsePublicAsset(asset?: TeamAsset) {
  if (!asset) return false;
  return ["provider-allowed", "licensed", "manual-owned"].includes(asset.assetRightsStatus);
}

export function assetRightsWarning(asset?: TeamAsset) {
  if (!asset) return "Missing team asset.";
  if (asset.assetRightsStatus === "unknown") return "Asset usage rights not verified.";
  if (asset.assetRightsStatus === "fan-concept") return "Fan concept asset. Do not present as official.";
  return null;
}
