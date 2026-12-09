import { describe, expect, it } from "vitest";
import { CONTACT_EMAIL, parseContactType } from "@/lib/contact";

describe("parseContactType", () => {
  it("accepts audit and template", () => {
    expect(parseContactType("audit")).toBe("audit");
    expect(parseContactType("template")).toBe("template");
  });

  it("accepts general", () => {
    expect(parseContactType("general")).toBe("general");
  });

  it.each(["automation", "<x>", "", "AUDIT"])("falls back to general for %j", (value) => {
    expect(parseContactType(value)).toBe("general");
  });

  it("falls back to general for null and undefined", () => {
    expect(parseContactType(null)).toBe("general");
    expect(parseContactType(undefined)).toBe("general");
  });
});

describe("CONTACT_EMAIL", () => {
  it("is the single live contact address", () => {
    expect(CONTACT_EMAIL).toBe("notionizeconsulting@gmail.com");
  });
});
