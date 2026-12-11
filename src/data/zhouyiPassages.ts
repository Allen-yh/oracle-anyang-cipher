import { LangCode } from '../types/oracle';
import passages from './zhouyiPassages.json';

// Classical transcription: muyen/decoding-iching (received Zhouyi).
// English reference wording: jesshewitt/i-ching, CC0.
type Passage = Record<LangCode, string> & { classical: string; reviewed?: boolean };

export function getZhouyiPassage(hexagram: number, position: number, lang: LangCode) {
  const passage: Passage = passages[hexagram - 1][position];
  return {
    classical: passage.classical,
    translation: passage[lang],
    assisted: lang !== 'en' && !passage.reviewed,
  };
}
