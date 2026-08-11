import { describe, expect, it } from "vitest";
import { rewriteProfiles, rewriteSystemPrompt } from "./rewriteProfiles";
describe("rewrite profiles", () => {
  it("defines nine distinct editing modes", () => expect(new Set(Object.values(rewriteProfiles).map(profile => profile.instruction)).size).toBe(9));
  it("forbids invented claims in every prompt", () => { for (const mode of Object.keys(rewriteProfiles) as Array<keyof typeof rewriteProfiles>) { const prompt = rewriteSystemPrompt(mode); expect(prompt).toContain("Never invent"); expect(prompt).toContain("Return only"); } });
});
