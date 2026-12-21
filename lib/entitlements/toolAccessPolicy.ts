import type { GateResult, ToolAccess } from "@/lib/entitlements/gate";
import type { CloudEntitlement, EntitlementTier } from "@/lib/types/cloudEntitlements";

/**
 * VCM Suite tools are publicly accessible. Subscription entitlements remain
 * available for paid products, but no tool slug is gated by this policy.
 */
export function isCostGatedToolSlug(_slug: string): boolean {
  return false;
}

export function getEffectiveToolAccess(_slug: string, tool: ToolAccess): ToolAccess {
  return {
    ...tool,
    required_clouds: [],
    required_tier: "free",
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
  return {
    allowed: true,
    reason: "allowed",
    required_tier: "free",
    user_tier_best: null,
    upgrade_cloud_id: null,
    checked_cloud_ids: [],
  };
}
