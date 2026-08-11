import { describe, expect, it } from "vitest";
import { generateWritingIdeas } from "./writingGenerators";

describe("generateWritingIdeas", () => {
  it("requires a subject", () => expect(generateWritingIdeas("faq", "  ")).toEqual([]));
  it("creates multiple business names", () => expect(generateWritingIdeas("business-name", "coffee")).toContain("Coffee Works"));
  it("creates structured outlines", () => expect(generateWritingIdeas("blog-outline", "email marketing", "shops").join("\n")).toContain("Introduction:"));
  it("keeps meta descriptions within 160 characters", () => expect(generateWritingIdeas("meta-description", "local accounting", "small businesses").every(value => value.length <= 160)).toBe(true));
  it("creates four-option polls", () => expect(generateWritingIdeas("poll", "remote work")[0]).toContain("D. Simplicity"));
  it("creates title alternatives", () => expect(generateWritingIdeas("title-rewriter", "email strategy").length).toBe(6));
  it("creates a complete landing page skeleton", () => expect(generateWritingIdeas("landing-page-copy", "bookkeeping", "freelancers").join("\n")).toContain("CALL TO ACTION"));
  it("includes cold-email personalization placeholders", () => expect(generateWritingIdeas("cold-email", "inventory planning", "retailers")[0]).toContain("[specific, researched observation"));
  it("creates a nine-section business plan", () => expect(generateWritingIdeas("business-plan", "repair marketplace").length).toBe(9));
  it("creates timed short-form script sections", () => expect(generateWritingIdeas("tiktok-script", "meal prep").join("\n")).toContain("27–30 seconds"));
  it("creates an article editorial check", () => expect(generateWritingIdeas("article-writer", "data backups").at(-1)).toContain("Verify claims"));
  it("creates an escalating story framework", () => expect(generateWritingIdeas("story-generator", "a lost map").join("\n")).toContain("CLIMAX"));
});
