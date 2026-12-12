/**
 * Normalize a domestic mirror base URL (e.g. Tencent CloudBase default domain)
 * into a safe `https://host` origin, rejecting console admin URLs or invalid strings.
 */
export function sanitizeDomesticBaseUrl(raw?: string | null): string {
  const trimmed = (raw || '').trim();
  if (!trimmed || trimmed.includes('__VITE_DOMESTIC_BASE_URL__')) return '';
  const withScheme = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(withScheme);
    const host = parsed.hostname.toLowerCase();
    if (!host || host === 'console.cloud.tencent.com') return '';
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return '';
    return parsed.origin;
  } catch {
    return '';
  }
}
