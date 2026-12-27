import { describe, expect, it } from "vitest";
import { toSlug } from "./slug";
describe("toSlug", () => {
  it("normalises words into a URL-friendly slug", () => expect(toSlug("People, Knowledge & Ideas")).toBe("people-knowledge-ideas"));
  it("removes diacritics and trims separators", () => expect(toSlug("  Café Culture  ")).toBe("cafe-culture"));
  it("returns an empty string for punctuation-only input", () => expect(toSlug(" — !!! ")).toBe(""));
});
