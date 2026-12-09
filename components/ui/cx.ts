/** Minimal class joiner for the UI primitives (internal, not re-exported). */
export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}
