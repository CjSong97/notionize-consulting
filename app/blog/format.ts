const DMY = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/;

/**
 * Parses a post date to a UTC timestamp. Accepts ISO strings ("2025-06-01",
 * full date-times) and the DD/MM/YYYY strings some Notion posts use.
 * Returns null when the value is empty or not a real date.
 */
export function parsePostDate(value: string): number | null {
  const trimmed = value.trim();
  if (!trimmed) return null;

  const dmy = DMY.exec(trimmed);
  if (dmy) {
    const [day, month, year] = [Number(dmy[1]), Number(dmy[2]), Number(dmy[3])];
    const time = Date.UTC(year, month - 1, day);
    const date = new Date(time);
    // Reject rollovers such as 31/02 or month 13.
    if (date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) return null;
    return time;
  }

  const time = Date.parse(trimmed);
  return Number.isNaN(time) ? null : time;
}

/** Formats a post date for display, e.g. "May 27, 2025". Falls back to the raw string. */
export function formatPostDate(value: string): string {
  const time = parsePostDate(value);
  if (time === null) return value;
  return new Date(time).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

/** Newest first. Unparseable dates sort last. */
export function sortNewestFirst<T extends { publishDate: string }>(posts: T[]): T[] {
  const time = (value: string) => parsePostDate(value) ?? -Infinity;
  return [...posts].sort((a, b) => time(b.publishDate) - time(a.publishDate));
}
