export const DEFAULT_SITE_ID = "b-tech-bham"

export function getCmsSiteId(): string {
  const raw = process.env.CMS_SITE_ID?.trim()
  if (!raw) return DEFAULT_SITE_ID
  return raw.toLowerCase().replace(/[^a-z0-9-_]/g, "-") || DEFAULT_SITE_ID
}
