import { describe, expect, it } from "vitest";
import { formatPostDate, parsePostDate, sortNewestFirst } from "./format";

describe("parsePostDate", () => {
  it("parses ISO dates as UTC midnight", () => {
    expect(parsePostDate("2026-06-30")).toBe(Date.UTC(2026, 5, 30));
  });

  it("parses ISO date-times", () => {
    expect(parsePostDate("2026-06-30T10:00:00.000Z")).toBe(Date.UTC(2026, 5, 30, 10));
  });

  it("parses DD/MM/YYYY as day first", () => {
    expect(parsePostDate("27/05/2025")).toBe(Date.UTC(2025, 4, 27));
    expect(parsePostDate("03/04/2025")).toBe(Date.UTC(2025, 3, 3));
  });

  it("accepts single-digit day and month", () => {
    expect(parsePostDate("3/4/2025")).toBe(Date.UTC(2025, 3, 3));
  });

  it("rejects impossible DD/MM/YYYY dates", () => {
    expect(parsePostDate("31/02/2025")).toBeNull();
    expect(parsePostDate("01/13/2025")).toBeNull();
  });

  it("returns null for empty or unparseable values", () => {
    expect(parsePostDate("")).toBeNull();
    expect(parsePostDate("soon")).toBeNull();
  });
});

describe("formatPostDate", () => {
  it("formats ISO dates", () => {
    expect(formatPostDate("2026-06-30")).toBe("Jun 30, 2026");
  });

  it("formats DD/MM/YYYY dates the same way as ISO dates", () => {
    expect(formatPostDate("27/05/2025")).toBe("May 27, 2025");
    expect(formatPostDate("27/05/2025")).toBe(formatPostDate("2025-05-27"));
  });

  it("falls back to the raw string when unparseable", () => {
    expect(formatPostDate("soon")).toBe("soon");
  });
});

describe("sortNewestFirst", () => {
  it("orders mixed ISO and DD/MM/YYYY dates newest first, unparseable last", () => {
    const posts = [
      { id: "a", publishDate: "27/05/2025" },
      { id: "b", publishDate: "2026-06-30" },
      { id: "c", publishDate: "soon" },
      { id: "d", publishDate: "01/06/2025" },
      { id: "e", publishDate: "2025-05-28" },
    ];
    expect(sortNewestFirst(posts).map((p) => p.id)).toEqual(["b", "d", "e", "a", "c"]);
  });
});
