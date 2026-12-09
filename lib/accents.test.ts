import { describe, expect, it } from "vitest";
import { accentStyles, type Accent } from "@/lib/accents";

const accents: Accent[] = ["templates", "audits", "automation"];

describe("accentStyles", () => {
  it.each(accents)("%s has a non-empty string for every field", (accent) => {
    const fields = Object.values(accentStyles[accent]);
    expect(fields.length).toBe(5);
    for (const value of fields) {
      expect(typeof value).toBe("string");
      expect(value.length).toBeGreaterThan(0);
    }
  });

  it("builds class strings from the tokens", () => {
    expect(accentStyles.templates.text).toBe("text-templates");
  });
});
