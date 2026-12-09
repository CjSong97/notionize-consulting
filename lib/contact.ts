export const CONTACT_EMAIL = 'notionizeconsulting@gmail.com'

export type ContactType = 'general' | 'audit' | 'template'

const CONTACT_TYPES: readonly ContactType[] = ['general', 'audit', 'template']

/** Maps a `?type=` query value to a known contact tab, defaulting to `general`. */
export function parseContactType(value: string | null | undefined): ContactType {
  return CONTACT_TYPES.find((type) => type === value) ?? 'general'
}
