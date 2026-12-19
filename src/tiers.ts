import { TOOL_TIERS } from "./tool-tiers.js";
import type { Tier } from "./utils/types.js";

export const DEFAULT_TIERS: readonly Tier[] = ["read"];

/** Return the tool tiers enabled through the PANDORA_TOOL_TIERS environment variable. */
export function getEnabledTiers(env: NodeJS.ProcessEnv = process.env): readonly Tier[] {
  const raw = (env.PANDORA_TOOL_TIERS ?? "read").trim().toLowerCase();
  if (!raw) return [...DEFAULT_TIERS];
  const tiers = raw.split(",").map((tier) => tier.trim().toLowerCase()).filter(Boolean);
  if (tiers.length === 0) return [...DEFAULT_TIERS];
  const invalid = tiers.filter((tier) => tier !== "read" && tier !== "write" && tier !== "admin");
  if (invalid.length > 0) {
    throw new Error(`Invalid PANDORA_TOOL_TIERS value: ${raw}`);
  }
  return [...new Set(tiers)] as Tier[];
}

/** Return whether the named tool is enabled in the supplied tier set. */
export function isToolEnabled(tool: string, enabledTiers: readonly Tier[]): boolean {
  const tier = TOOL_TIERS[tool]?.tier;
  if (!tier) return false;
  return enabledTiers.includes(tier);
}
