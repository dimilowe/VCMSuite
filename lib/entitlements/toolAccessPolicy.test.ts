import { describe, expect, it } from "vitest";
import {
  gateToolBySlug,
  getEffectiveToolAccess,
  isCostGatedToolSlug,
} from "./toolAccessPolicy";
import type { ToolAccess } from "./gate";

describe("tool access policy", () => {
  it("opens local tools even if their stored tier is Pro", () => {
    const tool: ToolAccess = {
      required_clouds: ["creation"],
      required_tier: "pro",
    };

    for (const slug of ["visualization", "maker-quotes-generator"]) {
      const gate = gateToolBySlug(slug, {
        tool,
        entitlements: [],
        isLoggedIn: false,
      });

      expect(gate.allowed).toBe(true);
      expect(gate.required_tier).toBe("free");
      expect(isCostGatedToolSlug(slug)).toBe(false);
    }
  });

  it("keeps paid AI tools gated even when stored metadata says free", () => {
    const gate = gateToolBySlug("ai-thumbnail-coach", {
      tool: { required_clouds: [], required_tier: "free" },
      entitlements: [],
      isLoggedIn: false,
    });

    expect(gate.allowed).toBe(false);
    expect(gate.reason).toBe("not_logged_in");
    expect(gate.required_tier).toBe("pro");
    expect(gate.checked_cloud_ids).toEqual(["creation"]);
  });

  it("applies the listed lower tier for heavy browser media tools", () => {
    expect(
      getEffectiveToolAccess("gif-maker", {
        required_clouds: [],
        required_tier: "free",
      }),
    ).toEqual({
      required_clouds: ["creation"],
      required_tier: "basic",
    });
  });
});
