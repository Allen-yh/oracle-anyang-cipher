import { DecodedToken, LangCode, NameRootMatch, OracleGlyph, SemanticConcept } from '../types/oracle';
import {
  COMPOUND_WORDS,
  fallbackNameChars,
  getConceptByChar,
  NAME_ROOTS,
  SEMANTIC_CONCEPTS,
  SIMP_TO_TRAD,
  YINXU_SITES,
} from '../data/semanticHub';

export function findGlyphByChar(corpusMap: Map<string, OracleGlyph>, ch: string): OracleGlyph | null {
  const norm = SIMP_TO_TRAD[ch] || ch;
  return corpusMap.get(norm) || corpusMap.get(ch) || null;
}

export function decodeNameToOracle(
  rawName: string,
  lang: LangCode,
  corpusMap: Map<string, OracleGlyph>
): {
  displayName: string;
  origin: string;
  meaning: string;
  blessing: string;
  tokens: DecodedToken[];
} {
  const trimmed = rawName.trim() || 'Aurora';
  const lower = trimmed.toLowerCase().replace(/[^a-z\u0400-\u04ff]/g, '');

  const aliases: Record<string, string> = {
    luke: 'lucas',
    sophie: 'sophia',
    alex: 'alexander',
    claire: 'clara',
    olivia: 'oliver',
    victoria: 'victor',
    leon: 'leo',
    max: 'alexander',
    аврора: 'aurora',
    софия: 'sophia',
    софья: 'sophia',
    александр: 'alexander',
    александра: 'alexander',
    лука: 'lucas',
    лев: 'leo',
    клара: 'clara',
    виктор: 'victor',
    виктория: 'victor',
  };
  const key = aliases[lower] || lower;
  const curated: NameRootMatch | undefined = NAME_ROOTS[key];

  if (curated) {
    const tokens: DecodedToken[] = curated.chars.map((ch) => {
      const concept = getConceptByChar(ch) || SEMANTIC_CONCEPTS[0];
      return {
        sourceWord: curated.matchedName,
        concept,
        glyph: findGlyphByChar(corpusMap, ch),
        mode: 'attested',
      };
    });
    return {
      displayName: curated.matchedName,
      origin: curated.origin,
      meaning: curated.meaning[lang],
      blessing: curated.poeticBlessing[lang],
      tokens,
    };
  }

  const fb = fallbackNameChars(trimmed);
  const tokens: DecodedToken[] = fb.chars.map((ch) => {
    const glyph = findGlyphByChar(corpusMap, ch);
    const concept = getConceptByChar(ch) || {
      id: `char-${ch}`,
      char: glyph?.char || ch,
      keywords: { en: [ch], zh: [ch], fr: [ch], de: [ch], es: [ch], ja: [ch], ru: [ch] },
      gloss: {
        en: `Character "${ch}" (${glyph?.pinyin || 'Shang'})`,
        zh: `汉字「${ch}」(${glyph?.pinyin || '商代字形'})`,
        fr: `Caractère « ${ch} »`,
        de: `Zeichen „${ch}“`,
        es: `Carácter «${ch}»`,
        ja: `漢字「${ch}」`,
        ru: `Иероглиф «${ch}» (${glyph?.pinyin || 'Шан'})`,
      },
      etymology: {
        en: `Attested Shang Dynasty oracle glyph #${glyph?.id ?? '—'} preserved in the npj Heritage Science 1,203-glyph vector corpus.`,
        zh: `收录于甲骨文矢量考证库第 #${glyph?.id ?? '—'} 号，源自安阳殷墟出土契刻甲骨。`,
        fr: `Glyphe Shang attesté n°${glyph?.id ?? '—'} issu des archives d’Anyang.`,
        de: `Belegtes Shang-Zeichen Nr. ${glyph?.id ?? '—'} aus Anyang.`,
        es: `Glifo Shang autenticado n.º ${glyph?.id ?? '—'} de Anyang.`,
        ja: `安陽殷墟出土の甲骨文字コーパス第 #${glyph?.id ?? '—'} 番に収録された考証字形。`,
        ru: `Засвидетельствованный знак шанских гадательных костей #${glyph?.id ?? '—'} из архива Аньяна (корпус 1203 знаков).`,
      },
      excavationSite: YINXU_SITES.yh127,
    };
    return {
      sourceWord: trimmed,
      concept,
      glyph,
      mode: glyph ? 'attested' : 'compound',
    };
  });

  return {
    displayName: trimmed,
    origin: { zh: '跨语种音意共鸣 · 安阳甲骨名章', en: 'Cross-Cultural Phonetic-Semantic Seal', fr: 'Sceau du nom, entre son et sens', de: 'Namenssiegel aus Klang und Bedeutung', es: 'Sello del nombre por sonido y significado', ja: '音と意味を結ぶ安陽の甲骨印', ru: 'Именная печать · звук и образ Аньяна' }[lang],
    meaning: fb.originNote[lang],
    blessing: {
      zh: '甲骨承名，历三千年风霜而字意长存。',
      en: 'Carved in the spirit of Anyang’s 3,200-year-old royal archives.',
      fr: 'Que votre nom garde la mémoire des archives royales d’Anyang, gravées il y a 3 200 ans.',
      de: 'Dein Name trägt den Geist der 3.200 Jahre alten Königsarchive von Anyang.',
      es: 'Tu nombre guarda el espíritu de los archivos reales de Anyang de hace 3200 años.',
      ja: '名を甲骨に託せば、三千年を越えて文字の心が伝わる。',
      ru: 'Вырезано в духе царских архивов Аньяна возрастом 3200 лет.',
    }[lang],
    tokens,
  };
}

const stripAccents = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ß/g, 'ss')
    .toLowerCase();

function matchWordToConcept(rawWord: string): SemanticConcept | undefined {
  const norm = stripAccents(rawWord);
  const candidates = new Set<string>([
    norm,
    norm.replace(/s$/i, ''),
    norm.replace(/es$/i, ''),
    norm.replace(/x$/i, ''),
    norm.replace(/aux$/i, 'al'),
    norm.replace(/ies$/i, 'y'),
    norm.replace(/en$/i, ''),
    norm.replace(/e$/i, ''),
    norm.replace(/n$/i, ''),
    norm.replace(/(ing|ed)$/i, ''),
    norm.replace(/(euse|eux)$/i, ''),
  ]);

  return SEMANTIC_CONCEPTS.find((c) =>
    Object.values(c.keywords).some((list) =>
      list.some((kw) => {
        const kNorm = stripAccents(kw);
        return candidates.has(kNorm);
      })
    )
  );
}

const CJK_PARTICLES = new Set([
  '的', '了', '着', '过', '与', '和', '同', '之', '间', '里', '中', '上', '下',
  '甚', '很', '而', '且', '在', '把', '被', '是', '有', '入', '到', '于', '为',
  'の', 'は', 'が', 'を', 'に', 'へ', 'と', 'で', 'や', 'も', 'た', 'て', 'し',
]);

export function decodePhraseToOracle(
  input: string,
  lang: LangCode,
  corpusMap: Map<string, OracleGlyph>,
  allowNameFallback = true,
): DecodedToken[] {
  const clean = input.trim();
  if (!clean) return [];

  const tokens: DecodedToken[] = [];
  const seenChar = new Set<string>();

  // 1. CJK / Japanese Kanji & Kana Aware Extraction
  const hasCjk = /[\u4e00-\u9fff\u3040-\u30ff]/.test(clean);
  if (hasCjk) {
    // Pass A: Match known 2-char & 1-char semantic concepts cleanly first (e.g. 星, 月, 山, 川, 犬, 行, 雨, 水, 心, 喜)
    const cjkChars = [...clean].filter((ch) => /[\u4e00-\u9fff\u3040-\u30ff]/.test(ch));

    // Check Japanese kana words too (split non-kanji runs)
    const kanaRuns = clean.match(/[\u3040-\u30ff]+/g) || [];
    for (const kr of kanaRuns) {
      const matched = matchWordToConcept(kr);
      if (matched && !seenChar.has(matched.char)) {
        seenChar.add(matched.char);
        tokens.push({
          sourceWord: kr,
          concept: matched,
          glyph: findGlyphByChar(corpusMap, matched.char),
          mode: 'attested',
        });
      }
    }

    for (const ch of cjkChars) {
      if (CJK_PARTICLES.has(ch)) continue;
      const norm = SIMP_TO_TRAD[ch] || ch;
      const concept = getConceptByChar(norm) || matchWordToConcept(ch);
      if (concept && !seenChar.has(concept.char)) {
        seenChar.add(concept.char);
        tokens.push({
          sourceWord: ch,
          concept,
          glyph: findGlyphByChar(corpusMap, concept.char),
          mode: 'attested',
        });
      }
    }

    // Pass B: If user explicitly typed a direct Chinese word/name with few semantic concepts, include direct corpus glyphs
    if (tokens.length === 0 && allowNameFallback) {
      for (const ch of cjkChars) {
        if (CJK_PARTICLES.has(ch)) continue;
        const norm = SIMP_TO_TRAD[ch] || ch;
        const glyph = findGlyphByChar(corpusMap, norm);
        if (glyph && !seenChar.has(glyph.char)) {
          seenChar.add(glyph.char);
          tokens.push({
            sourceWord: ch,
            glyph,
            mode: 'attested',
            concept: {
              id: `direct-${glyph.id}`,
              char: glyph.char,
              keywords: { en: [ch], zh: [ch], fr: [ch], de: [ch], es: [ch], ja: [ch], ru: [ch] },
              gloss: {
                en: `${glyph.char} (${glyph.pinyin})`,
                zh: `「${glyph.char}」· ${glyph.pinyin}`,
                fr: `${glyph.char} (${glyph.pinyin})`,
                de: `${glyph.char} (${glyph.pinyin})`,
                es: `${glyph.char} (${glyph.pinyin})`,
                ja: `${glyph.char} (${glyph.pinyin})`,
                ru: `${glyph.char} (${glyph.pinyin})`,
              },
              etymology: {
                en: `Verified glyph #${glyph.id} (${glyph.variants} source variants, confidence: ${glyph.confidence}).`,
                zh: `已考证甲骨字形 #${glyph.id}（收录 ${glyph.variants} 种异体拓片对照，可信度：${glyph.confidence}）。`,
                fr: `Glyphe vérifié n°${glyph.id} (${glyph.variants} variantes).`,
                de: `Geprüfte Glyphe Nr. ${glyph.id} (${glyph.variants} Varianten).`,
                es: `Glifo verificado n.º ${glyph.id} (${glyph.variants} variantes).`,
                ja: `検証済み甲骨字形 #${glyph.id}（異体字参照数: ${glyph.variants}）。`,
                ru: `Подтверждённый знак #${glyph.id} (вариантов: ${glyph.variants}, достоверность: ${glyph.confidence}).`,
              },
              excavationSite: YINXU_SITES.yh127,
            },
          });
        }
      }
    if (tokens.length > 0 && allowNameFallback) return tokens.slice(0, 12);
    }

  }

  // 2. Multilingual Alphabetic Matching (EN / FR / DE / ES) with Stem & Accent Normalization
  const words = clean
    .split(/[\s,.;:!?'"()’‘“”«»\-—/]+/)
    .filter(Boolean);

  for (const w of words) {
    const lower = stripAccents(w);
    if (COMPOUND_WORDS[lower]) {
      const comp = COMPOUND_WORDS[lower];
      for (const ch of comp.chars) {
        const concept = getConceptByChar(ch);
        if (concept && !seenChar.has(concept.char)) {
          seenChar.add(concept.char);
          tokens.push({
            sourceWord: w,
            concept,
            glyph: findGlyphByChar(corpusMap, ch),
            mode: 'compound',
            compoundLabel: comp.label[lang],
          });
        }
      }
      continue;
    }

    const matchedConcept = matchWordToConcept(w);
    if (matchedConcept && !seenChar.has(matchedConcept.char)) {
      seenChar.add(matchedConcept.char);
      tokens.push({
        sourceWord: w,
        concept: matchedConcept,
        glyph: findGlyphByChar(corpusMap, matchedConcept.char),
        mode: 'attested',
      });
    }
  }

  if (tokens.length === 0) {
    return allowNameFallback ? decodeNameToOracle(clean, lang, corpusMap).tokens : [];
  }

  return tokens.slice(0, 12);
}
