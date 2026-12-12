import commons from './evolutionCommons.json';
import { SIMP_TO_TRAD } from './semanticHub';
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

const TRAD_TO_SIMP: Record<string, string> = Object.fromEntries(
  Object.entries(SIMP_TO_TRAD).map(([simp, trad]) => [trad, simp])
);

export function resolveTradChar(char: string): string {
  return SIMP_TO_TRAD[char] || char;
}

export function getEvolutionSpecimen(char: string, stage: number): Specimen | undefined {
  const candidates = Array.from(new Set([char, SIMP_TO_TRAD[char], TRAD_TO_SIMP[char]].filter(Boolean) as string[]));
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
  label: Record<LangCode, string>;
  source: string;
}

export function getScriptFontFallback(stage: number): ScriptFontFallback | null {
  switch (stage) {
    case 1:
      return {
        fontFamily: '"Anyang Bronze", "Anyang Seal", "Anyang Text SC", serif',
        label: {
          zh: '金文字体参考 · 敬峰中山王篆 (OFL-1.1)',
          en: 'Bronze script typeface · JFZSKSealScript (OFL-1.1)',
          fr: 'Typographie bronze · JFZSKSealScript (OFL-1.1)',
          de: 'Bronzeschrift-Type · JFZSKSealScript (OFL-1.1)',
          es: 'Tipografía bronce · JFZSKSealScript (OFL-1.1)',
          ja: '金文参考書体・敬峰中山王篆 (OFL-1.1)',
          ru: 'Бронзовое письмо · JFZSKSealScript (OFL-1.1)',
        },
        source: 'https://github.com/SuperMate-Ai/JFZSKSealScript',
      };
    case 2:
      return {
        fontFamily: '"Anyang Seal", "Anyang Bronze", "Anyang Text SC", serif',
        label: {
          zh: '小篆字体参考 · 霞鹜篆书 / 中山王篆 (OFL-1.1)',
          en: 'Small-seal typeface · LXGW Seal / JFZSK (OFL-1.1)',
          fr: 'Petit sceau · LXGW Seal / JFZSK (OFL-1.1)',
          de: 'Kleine Siegelschrift · LXGW Seal (OFL-1.1)',
          es: 'Sello pequeño · LXGW Seal / JFZSK (OFL-1.1)',
          ja: '小篆参考書体・霞鶩篆書 (OFL-1.1)',
          ru: 'Малая печать · LXGW Seal / JFZSK (OFL-1.1)',
        },
        source: 'https://github.com/lxgw/LxgwSeal',
      };
    case 3:
      return {
        fontFamily: '"Anyang Clerical", "Anyang Text SC", serif',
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
    default:
      return null;
  }
}
