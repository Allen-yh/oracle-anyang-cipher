import commons from './evolutionCommons.json';
import { SIMP_TO_TRAD, TRAD_TO_SIMP } from './semanticHub';
import { pickSupportedChar } from './scriptCoverage';
import { LangCode } from '../types/oracle';

interface Specimen {
  file: string;
  source: string;
  label: string;
  labelZh: string;
  style?: string;
}

const ZDIC_AN = 'https://www.zdic.net/hans/安';
const ZDIC_YANG = 'https://www.zdic.net/hans/陽';
const SINICA_AN = 'https://chardb.iis.sinica.edu.tw/evolution.jsp?cid=10132';
const SINICA_YANG = 'https://chardb.iis.sinica.edu.tw/evolution.jsp?cid=25333';
const COMMONS = 'https://commons.wikimedia.org/wiki/File:';

export const EVOLUTION_SPECIMENS: Readonly<Record<string, readonly (Specimen | null)[]>> = {
  安: [
    { file: 'an-oracle.svg', source: ZDIC_AN, label: 'Zdic · oracle-bone form', labelZh: '汉典 · 甲骨文字形' },
    { file: 'an-bronze.svg', source: ZDIC_AN, label: 'Zdic · bronze form', labelZh: '汉典 · 金文字形' },
    { file: 'an-seal.svg', source: ZDIC_AN, label: 'Zdic · small-seal form', labelZh: '汉典 · 小篆字形' },
    { file: 'an-clerical.svg', source: ZDIC_AN, label: 'Zdic · clerical form from manuscript writing', labelZh: '汉典 · 简帛隶写字形' },
    { file: 'an-regular.svg', source: ZDIC_AN, label: 'Zdic · regular script', labelZh: '汉典 · 楷书字形' },
  ],
  陽: [
    { file: 'yang-oracle.svg', source: ZDIC_YANG, label: 'Zdic · oracle-bone form', labelZh: '汉典 · 甲骨文字形' },
    { file: 'yang-bronze-10173.png', source: SINICA_YANG, label: 'Guo Ji Zi Bai basin · Jicheng 10173', labelZh: '虢季子白盘 · 《殷周金文集成》10173' },
    { file: 'yang-seal.svg', source: ZDIC_YANG, label: 'Zdic · small-seal form', labelZh: '汉典 · 小篆字形' },
    { file: 'yang-clerical.svg', source: ZDIC_YANG, label: 'Zdic · clerical form', labelZh: '汉典 · 隶书字形' },
    { file: 'yang-regular.svg', source: ZDIC_YANG, label: 'Zdic · regular script', labelZh: '汉典 · 楷书字形（现代简体为“阳”）' },
  ],
  日: [
    null,
    { file: 'ri-bronze.svg', source: COMMONS + '日-bronze.svg', label: 'Wikimedia Commons · bronze form', labelZh: '维基共享资源 · 金文字形' },
    { file: 'ri-seal.svg', source: COMMONS + '日-seal.svg', label: 'Wikimedia Commons · small-seal form', labelZh: '维基共享资源 · 小篆字形' },
    null,
  ],
  月: [
    null,
    { file: 'yue-bronze.svg', source: COMMONS + '月-bronze.svg', label: 'Wikimedia Commons · bronze form', labelZh: '维基共享资源 · 金文字形' },
    { file: 'yue-seal.svg', source: COMMONS + '月-seal.svg', label: 'Wikimedia Commons · small-seal form', labelZh: '维基共享资源 · 小篆字形' },
    null,
  ],
};

export const YANG_BRONZE_VARIANT: Specimen = {
  file: 'yang-bronze-2805.png',
  source: ZDIC_YANG,
  label: 'Nangong Liu ding · Jicheng 02805',
  labelZh: '南宫柳鼎 · 《殷周金文集成》02805',
};

export const EVOLUTION_REFERENCES: Readonly<Record<string, string>> = {
  安: SINICA_AN,
  陽: SINICA_YANG,
};

type CommonsEntry = { file: string; description: string; style: string };
const additions: Readonly<Record<string, Partial<Record<string, CommonsEntry>>>> = commons;

export function resolveCharVariants(char: string): string[] {
  return Array.from(new Set([char, SIMP_TO_TRAD[char], TRAD_TO_SIMP[char]].filter(Boolean) as string[]));
}

export function resolveTradChar(char: string): string {
  return SIMP_TO_TRAD[char] || char;
}

export function getEvolutionSpecimen(char: string, stage: number): Specimen | undefined {
  const candidates = resolveCharVariants(char);
  for (const ch of candidates) {
    const curated = EVOLUTION_SPECIMENS[ch]?.[stage];
    if (curated) return curated;
  }
  const stageKey = ['oracle', 'bronze', 'seal', 'clerical', 'regular'][stage];
  for (const ch of candidates) {
    const item = additions[ch]?.[stageKey];
    if (item) {
      return {
        file: item.file,
        source: item.description,
        label: 'Wikimedia Commons',
        labelZh: '维基共享资源',
        style: item.style,
      };
    }
  }
  return undefined;
}

export interface ScriptFontFallback {
  fontFamily: string;
  renderChar: string;
  label: Record<LangCode, string>;
  source: string;
}

export function getScriptFontFallback(stage: number, char?: string): ScriptFontFallback | null {
  const candidates = char ? resolveCharVariants(char) : [];
  const check = (layer: Parameters<typeof pickSupportedChar>[1]) =>
    char ? pickSupportedChar(candidates, layer) : (char || '');

  switch (stage) {
    case 0: {
      const matched = check('oracle');
      if (!matched) return null;
      return {
        fontFamily: '"Anyang Oracle Atlas", serif',
        renderChar: matched,
        label: {
          zh: '甲骨字形参考 · 漢典 / 中研院小學堂 (CC0)',
          en: 'Oracle bone archive · Zdic & Academia Sinica Xiaoxuetang (CC0)',
          fr: 'Archives ossécaille · Zdic & Academia Sinica (CC0)',
          de: 'Orakelknochen-Archiv · Zdic & Academia Sinica (CC0)',
          es: 'Archivo oracular · Zdic y Academia Sinica (CC0)',
          ja: '甲骨字形資料・漢典／中央研究院小学堂 (CC0)',
          ru: 'Архив цзягувэнь · Zdic и Academia Sinica (CC0)',
        },
        source: 'https://xiaoxue.iis.sinica.edu.tw/',
      };
    }
    case 1: {
      const bronzeMatch = check('bronze');
      if (bronzeMatch) {
        return {
          fontFamily: '"Anyang Bronze Atlas", serif',
          renderChar: bronzeMatch,
          label: {
            zh: '殷周金文真迹 · 漢典 / 中研院小學堂 (CC0)',
            en: 'Shang–Zhou Bronze Inscriptions · Zdic & Xiaoxuetang (CC0)',
            fr: 'Inscriptions sur bronze · Zdic & Xiaoxuetang (CC0)',
            de: 'Bronzeinschriften · Zdic & Xiaoxuetang (CC0)',
            es: 'Inscripciones en bronce · Zdic y Xiaoxuetang (CC0)',
            ja: '殷周金文真跡・漢典／中央研究院小学堂 (CC0)',
            ru: 'Бронзовые надписи · Zdic и Xiaoxuetang (CC0)',
          },
          source: 'https://xiaoxue.iis.sinica.edu.tw/',
        };
      }
      const zhongshanMatch = check('jingfeng-zhongshan-seal');
      if (zhongshanMatch) {
        return {
          fontFamily: '"Anyang Bronze Zhongshan", serif',
          renderChar: zhongshanMatch,
          label: {
            zh: '金文字体参考 · 敬峰中山王篆 v3.5 (OFL-1.1)',
            en: 'Bronze script typeface · JFZSKSealScript v3.5 (OFL-1.1)',
            fr: 'Typographie bronze · JFZSKSealScript v3.5 (OFL-1.1)',
            de: 'Bronzeschrift-Type · JFZSKSealScript v3.5 (OFL-1.1)',
            es: 'Tipografía bronce · JFZSKSealScript v3.5 (OFL-1.1)',
            ja: '金文参考書体・敬峰中山王篆 v3.5 (OFL-1.1)',
            ru: 'Бронзовое письмо · JFZSKSealScript v3.5 (OFL-1.1)',
          },
          source: 'https://github.com/SuperMate-Ai/JFZSKSealScript',
        };
      }
      return null;
    }
    case 2: {
      const sealMatch = check('seal');
      if (sealMatch) {
        return {
          fontFamily: '"Anyang Seal Atlas", serif',
          renderChar: sealMatch,
          label: {
            zh: '说文小篆真迹 · 漢典 / 中研院小學堂 (CC0)',
            en: 'Small Seal Script · Shuowen / Zdic & Xiaoxuetang (CC0)',
            fr: 'Petit sceau · Shuowen / Zdic & Xiaoxuetang (CC0)',
            de: 'Kleine Siegelschrift · Shuowen / Zdic & Xiaoxuetang (CC0)',
            es: 'Sello pequeño · Shuowen / Zdic y Xiaoxuetang (CC0)',
            ja: '説文小篆真跡・漢典／中央研究院小学堂 (CC0)',
            ru: 'Малая печать (Шовэнь) · Zdic и Xiaoxuetang (CC0)',
          },
          source: 'https://www.zdic.net/',
        };
      }
      const kaiyuanMatch = check('shuowen-seal-kaiyuan');
      if (kaiyuanMatch) {
        return {
          fontFamily: '"Anyang Seal Kaiyuan", serif',
          renderChar: kaiyuanMatch,
          label: {
            zh: '小篆字体参考 · 开元说文小篆 (OFL-1.1)',
            en: 'Small Seal typeface · Kaiyuan Shuowen Seal (OFL-1.1)',
            fr: 'Petit sceau · Kaiyuan Shuowen Seal (OFL-1.1)',
            de: 'Kleine Siegelschrift · Kaiyuan Shuowen Seal (OFL-1.1)',
            es: 'Sello pequeño · Kaiyuan Shuowen Seal (OFL-1.1)',
            ja: '小篆参考書体・開元説文小篆 (OFL-1.1)',
            ru: 'Малая печать · Kaiyuan Shuowen Seal (OFL-1.1)',
          },
          source: 'https://github.com/frankslin/kaiyuan-small-seal-font',
        };
      }
      return null;
    }
    case 3: {
      const clericalMatch = check('clerical');
      if (clericalMatch) {
        return {
          fontFamily: '"Anyang Clerical Atlas", serif',
          renderChar: clericalMatch,
          label: {
            zh: '历代隶书字形 · 漢典 / 中研院小學堂 (CC0)',
            en: 'Clerical script archive · Zdic & Xiaoxuetang (CC0)',
            fr: 'Style des scribes · Zdic & Xiaoxuetang (CC0)',
            de: 'Kanzleischrift · Zdic & Xiaoxuetang (CC0)',
            es: 'Escritura clerical · Zdic y Xiaoxuetang (CC0)',
            ja: '隷書字形資料・漢典／中央研究院小学堂 (CC0)',
            ru: 'Письмо лишу · Zdic и Xiaoxuetang (CC0)',
          },
          source: 'https://xiaoxue.iis.sinica.edu.tw/',
        };
      }
      const twMatch = check('clerical-twmoe');
      if (twMatch) {
        return {
          fontFamily: '"Anyang Clerical", serif',
          renderChar: twMatch,
          label: {
            zh: '隶书字体参考 · 台湾教育部标准隶书 (CC BY-ND)',
            en: 'Clerical typeface · TW-MOE Standard Lishu (CC BY-ND)',
            fr: 'Style des scribes · TW-MOE Lishu (CC BY-ND)',
            de: 'Kanzleischrift · TW-MOE Lishu (CC BY-ND)',
            es: 'Escritura clerical · TW-MOE Lishu (CC BY-ND)',
            ja: '隷書参考書体・TW-MOE標準隷書 (CC BY-ND)',
            ru: 'Канцелярское письмо лишу · TW-MOE Lishu (CC BY-ND)',
          },
          source: 'https://github.com/fontpkg',
        };
      }
      return null;
    }
    default:
      return null;
  }
}
