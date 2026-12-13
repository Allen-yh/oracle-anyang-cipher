import coverageData from './scriptCoverage.json';

export type ScriptLayerId =
  | 'oracle'
  | 'bronze'
  | 'jingfeng-zhongshan-seal'
  | 'seal'
  | 'shuowen-seal-kaiyuan'
  | 'clerical'
  | 'clerical-twmoe';

type DecodedRanges = { starts: Uint32Array; ends: Uint32Array };

const rawMap = coverageData as Record<ScriptLayerId, string>;
const decodedCache = new Map<ScriptLayerId, DecodedRanges>();

function getLayerRanges(layerId: ScriptLayerId): DecodedRanges {
  const existing = decodedCache.get(layerId);
  if (existing) return existing;

  const encoded = rawMap[layerId] || '';
  if (!encoded) {
    const empty = { starts: new Uint32Array(0), ends: new Uint32Array(0) };
    decodedCache.set(layerId, empty);
    return empty;
  }

  const tokens = encoded.split(',');
  const starts = new Uint32Array(tokens.length);
  const ends = new Uint32Array(tokens.length);
  let prev = 0;

  for (let i = 0; i < tokens.length; i++) {
    const tok = tokens[i];
    const plus = tok.indexOf('+');
    if (plus >= 0) {
      const d = parseInt(tok.slice(0, plus), 16);
      const span = parseInt(tok.slice(plus + 1), 16);
      const a = prev + d;
      const b = a + span;
      starts[i] = a;
      ends[i] = b;
      prev = b;
    } else {
      const a = prev + parseInt(tok, 16);
      starts[i] = a;
      ends[i] = a;
      prev = a;
    }
  }

  const res = { starts, ends };
  decodedCache.set(layerId, res);
  return res;
}

export function hasCodepointInLayer(ch: string, layerId: ScriptLayerId): boolean {
  const cp = ch.codePointAt(0);
  if (cp === undefined) return false;
  const { starts, ends } = getLayerRanges(layerId);
  let lo = 0;
  let hi = starts.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >>> 1;
    if (cp < starts[mid]) {
      hi = mid - 1;
    } else if (cp > ends[mid]) {
      lo = mid + 1;
    } else {
      return true;
    }
  }
  return false;
}

/**
 * Pick the exact character variant supported by `layerId`, returning `null`
 * if none of `candidates` exist in that authentic typeface/atlas.
 */
export function pickSupportedChar(candidates: string[], layerId: ScriptLayerId): string | null {
  for (const ch of candidates) {
    if (hasCodepointInLayer(ch, layerId)) return ch;
  }
  return null;
}
