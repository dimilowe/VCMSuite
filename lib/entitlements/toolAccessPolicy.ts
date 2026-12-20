import { gateTool, type GateResult, type ToolAccess } from "@/lib/entitlements/gate";
import { tierIndex } from "@/lib/entitlements/tiers";
import type { CloudEntitlement, CloudId, EntitlementTier } from "@/lib/types/cloudEntitlements";

/**
 * Tools that have paid provider calls, third-party API quotas, or sustained
 * server/media processing. Keep their existing subscription checks in place.
 */
const COST_GATED_TOOL_POLICIES: Record<
  string,
  { minimumTier: EntitlementTier; requiredClouds: CloudId[] }
> = {
  "ad-copy-analyzer": { minimumTier: "pro", requiredClouds: ["intelligence"] },
  "affirmation-about-self-love": { minimumTier: "pro", requiredClouds: ["intelligence"] },
  "ai-humanizer-free": { minimumTier: "pro", requiredClouds: ["intelligence"] },
  "ai-thumbnail-coach": { minimumTier: "pro", requiredClouds: ["creation"] },
  "beat-tag-generator": { minimumTier: "pro", requiredClouds: ["intelligence"] },
  "calorie-deficit-calculator": { minimumTier: "pro", requiredClouds: ["intelligence"] },
  "gif-maker": { minimumTier: "basic", requiredClouds: ["creation"] },
  "horoscope-of-the-day": { minimumTier: "pro", requiredClouds: ["creation"] },
  "identity-anchor-generator": { minimumTier: "pro", requiredClouds: ["creation"] },
  "image-to-prompt": { minimumTier: "pro", requiredClouds: ["intelligence"] },
  "internal-link-seo-audit": { minimumTier: "pro", requiredClouds: ["intelligence"] },
  "keyword-finder": { minimumTier: "pro", requiredClouds: ["intelligence"] },
  "logo-generator": { minimumTier: "pro", requiredClouds: ["intelligence"] },
  "music-video-parser": { minimumTier: "pro", requiredClouds: ["music"] },
  "outfit-ideas": { minimumTier: "pro", requiredClouds: ["intelligence"] },
  "producer-tag-generator": { minimumTier: "pro", requiredClouds: ["intelligence"] },
  "reach-grabber-tool": { minimumTier: "pro", requiredClouds: ["intelligence"] },
  "site-404-scanner": { minimumTier: "pro", requiredClouds: ["intelligence"] },
  "summarizer": { minimumTier: "pro", requiredClouds: ["writing"] },
  "vcm-motion-compiler": { minimumTier: "pro", requiredClouds: ["music"] },
  "video-assembler": { minimumTier: "pro", requiredClouds: ["video"] },
  "vertical-blur-fill": { minimumTier: "pro", requiredClouds: ["video"] },
  "youtube-title-split-test": { minimumTier: "pro", requiredClouds: ["creation"] },
};

export function isCostGatedToolSlug(slug: string): boolean {
  return Object.prototype.hasOwnProperty.call(
    COST_GATED_TOOL_POLICIES,
    slug.trim().toLowerCase(),
  );
}

export function getEffectiveToolAccess(slug: string, tool: ToolAccess): ToolAccess {
  const policy = isCostGatedToolSlug(slug)
    ? COST_GATED_TOOL_POLICIES[slug.trim().toLowerCase()]
    : undefined;
  if (!policy) return { ...tool, required_tier: "free" };

  const storedTierIndex = tierIndex(tool.required_tier);
  const policyTierIndex = tierIndex(policy.minimumTier);
  return {
    required_clouds: tool.required_clouds?.length
      ? tool.required_clouds
      : policy.requiredClouds,
    required_tier: storedTierIndex > policyTierIndex
      ? tool.required_tier
      : policy.minimumTier,
  };
}

export function gateToolBySlug(
  slug: string,
  params: {
    tool: ToolAccess;
    entitlements: CloudEntitlement[] | undefined;
    isLoggedIn: boolean;
  },
): GateResult {
  if (isCostGatedToolSlug(slug)) {
    return gateTool({
      ...params,
      tool: getEffectiveToolAccess(slug, params.tool),
      forceEntitlementCheck: true,
    });
  }

  return {
    allowed: true,
    reason: "allowed",
    required_tier: "free",
    user_tier_best: null,
    upgrade_cloud_id: null,
    checked_cloud_ids: params.tool.required_clouds ?? [],
  };
}
