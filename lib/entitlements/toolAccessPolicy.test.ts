import { describe, expect, it } from "vitest";
import {
  gateToolBySlug,
  getEffectiveToolAccess,
  isCostGatedToolSlug,
} from "./toolAccessPolicy";
import type { ToolAccess } from "./gate";

describe("tool access policy", () => {
  it("opens every tool publicly even when stored metadata says Pro", () => {
    const tool: ToolAccess = {
      required_clouds: ["creation"],
      required_tier: "pro",
    };

    for (const slug of [
      "visualization",
      "maker-quotes-generator",
      "producer-tag-generator",
      "ai-thumbnail-coach",
      "video-assembler",
      "gif-maker",
    ]) {
      const gate = gateToolBySlug(slug, {
        tool,
        entitlements: [],
        isLoggedIn: false,
      });

      expect(gate.allowed).toBe(true);
      expect(gate.required_tier).toBe("free");
      expect(isCostGatedToolSlug(slug)).toBe(false);
      expect(getEffectiveToolAccess(slug, tool)).toEqual({
        required_clouds: [],
        required_tier: "free",
      });
    }
  });
});
