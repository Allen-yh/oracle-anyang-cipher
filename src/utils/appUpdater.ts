import { Capacitor } from '@capacitor/core';
import { LangCode } from '../types/oracle';
import { sanitizeDomesticBaseUrl } from './domesticUrl';

export interface RemoteReleaseInfo {
  version: string;
  releasedAt?: string;
  notes: string[];
  apkUrl?: string;
  webUrl?: string;
  source: 'manifest' | 'github-release' | 'sw';
}

const DISMISSED_KEY = 'oracle_dismissed_update_v1';
const LAST_CHECK_KEY = 'oracle_last_update_check_ts';

export const getCurrentAppVersion = (): string =>
  typeof __APP_VERSION__ !== 'undefined' ? __APP_VERSION__ : '1.0.0';

export function compareVersions(a: string, b: string): number {
  const parse = (v: string) =>
    v
      .replace(/^v/i, '')
      .split('-')[0]
      .split('.')
      .map((n) => parseInt(n, 10) || 0);
  const pa = parse(a);
  const pb = parse(b);
  const len = Math.max(pa.length, pb.length);
  for (let i = 0; i < len; i++) {
    const da = pa[i] ?? 0;
    const db = pb[i] ?? 0;
    if (da > db) return 1;
    if (da < db) return -1;
  }
  return 0;
}

export function isUpdateDismissed(version: string): boolean {
  try {
    return localStorage.getItem(DISMISSED_KEY) === version;
  } catch {
    return false;
  }
}

export function dismissUpdateVersion(version: string): void {
  try {
    localStorage.setItem(DISMISSED_KEY, version);
  } catch {
    // ignore storage errors
  }
}

async function fetchJsonNoCache<T>(url: string): Promise<T | null> {
  try {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 5000);
    const sep = url.includes('?') ? '&' : '?';
    const res = await fetch(`${url}${sep}_t=${Date.now()}`, {
      cache: 'no-store',
      signal: controller.signal,
    });
    window.clearTimeout(timer);
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

interface RawManifest {
  version?: string;
  releasedAt?: string;
  notes?: Partial<Record<LangCode, string[]>> | string[];
  apkUrl?: string;
  webUrl?: string;
}

interface GitHubReleaseApi {
  tag_name?: string;
  published_at?: string;
  body?: string;
  html_url?: string;
  assets?: Array<{ name?: string; browser_download_url?: string }>;
}

function extractNotes(raw: RawManifest['notes'], lang: LangCode): string[] {
  if (!raw) return [];
  if (Array.isArray(raw)) return raw.filter(Boolean);
  return (raw[lang] || raw.zh || raw.en || []).filter(Boolean);
}

export async function checkForAppUpdate(
  lang: LangCode,
  force = false
): Promise<RemoteReleaseInfo | null> {
  const now = Date.now();
  if (!force) {
    try {
      const prev = Number(localStorage.getItem(LAST_CHECK_KEY) || '0');
      if (prev && now - prev < 5 * 60 * 1000) return null;
      localStorage.setItem(LAST_CHECK_KEY, String(now));
    } catch {
      // ignore storage errors
    }
  }

  const current = getCurrentAppVersion();
  const repo = import.meta.env.VITE_GITHUB_REPO?.trim();
  const domesticBase = sanitizeDomesticBaseUrl(import.meta.env.VITE_DOMESTIC_BASE_URL);
  const explicitUrl = import.meta.env.VITE_UPDATE_URL?.trim();
  const isNative = Capacitor.isNativePlatform();

  const candidateManifestUrls: string[] = [];
  if (explicitUrl) candidateManifestUrls.push(explicitUrl);
  if (isNative && domesticBase) {
    candidateManifestUrls.push(`${domesticBase}/version.json`);
  }
  if (isNative && repo) {
    candidateManifestUrls.push(`https://raw.githubusercontent.com/${repo}/main/public/version.json`);
  }
  if (!isNative && typeof window !== 'undefined' && window.location.protocol.startsWith('http')) {
    candidateManifestUrls.push('./version.json');
  }

  let best: RemoteReleaseInfo | null = null;

  for (const url of candidateManifestUrls) {
    const manifest = await fetchJsonNoCache<RawManifest>(url);
    if (manifest?.version && compareVersions(manifest.version, current) > 0) {
      if (!best || compareVersions(manifest.version, best.version) > 0) {
        best = {
          version: manifest.version,
          releasedAt: manifest.releasedAt,
          notes: extractNotes(manifest.notes, lang),
          apkUrl:
            manifest.apkUrl ||
            (domesticBase ? `${domesticBase}/downloads/oracle-anyang.apk` : undefined) ||
            (repo ? `https://github.com/${repo}/releases/latest/download/oracle-anyang.apk` : undefined),
          webUrl: manifest.webUrl || domesticBase,
          source: 'manifest',
        };
      }
    }
  }

  // Enrich or detect directly from GitHub Releases API (CORS-enabled) for native APK installs
  if (isNative && repo) {
    const gh = await fetchJsonNoCache<GitHubReleaseApi>(
      `https://api.github.com/repos/${repo}/releases/latest`
    );
    if (gh?.tag_name) {
      const ghVer = gh.tag_name.replace(/^v/i, '');
      if (compareVersions(ghVer, current) > 0) {
        const apkAsset = gh.assets?.find((a) => a.name?.toLowerCase().endsWith('.apk'));
        const releaseNotes = gh.body
          ? gh.body
              .split(/\r?\n/)
              .map((line) => line.replace(/^[-*]\s*/, '').trim())
              .filter(Boolean)
              .slice(0, 4)
          : [];

        if (!best || compareVersions(ghVer, best.version) >= 0) {
          best = {
            version: ghVer,
            releasedAt: gh.published_at?.slice(0, 10),
            notes: best?.notes.length ? best.notes : releaseNotes,
            apkUrl: apkAsset?.browser_download_url || best?.apkUrl || gh.html_url,
            webUrl: best?.webUrl,
            source: 'github-release',
          };
        }
      }
    }
  }

  if (best && !force && isUpdateDismissed(best.version)) {
    return null;
  }
  return best;
}

export async function applyWebHotUpdate(): Promise<void> {
  try {
    if ('serviceWorker' in navigator) {
      const reg = await navigator.serviceWorker.getRegistration();
      if (reg?.waiting) {
        reg.waiting.postMessage({ type: 'SKIP_WAITING' });
      }
      await reg?.update().catch(() => {});
    }
    if ('caches' in window) {
      const keys = await caches.keys();
      await Promise.all(keys.map((k) => caches.delete(k)));
    }
  } catch {
    // ignore cleanup failures
  }
  window.location.reload();
}
