export type LangCode = 'en' | 'zh' | 'fr' | 'de' | 'es' | 'ja' | 'ru';

export interface OracleGlyph {
  id: number;
  char: string;
  unicode: string;
  pinyin: string;
  confidence: string;
  variants: number;
  note: string;
  viewBox: string;
  paths: string[];
  rubbing: string;
}

export interface SemanticConcept {
  id: string;
  char: string;
  keywords: Record<LangCode, string[]>;
  gloss: Record<LangCode, string>;
  etymology: Record<LangCode, string>;
  excavationSite: {
    nameZh: string;
    nameEn: string;
    pit: string;
    lat: number;
    lng: number;
    era: string;
  };
}

export interface DecodedToken {
  sourceWord: string;
  concept: SemanticConcept;
  glyph: OracleGlyph | null;
  mode: 'attested' | 'compound';
  compoundLabel?: string;
}

export interface NameRootMatch {
  matchedName: string;
  origin: string;
  meaning: Record<LangCode, string>;
  chars: string[];
  poeticBlessing: Record<LangCode, string>;
}

export type ShangIntentCategory =
  | 'rain'
  | 'travel'
  | 'career'
  | 'family'
  | 'health'
  | 'fortune';

export interface CityLocation {
  name: string;
  chineseName?: string;
  country?: string;
  lat: number;
  lng: number;
  timezone?: string;
}

export interface WeatherSnapshot {
  tempC: number | null;
  rainProb: number | null;
  precipMm: number | null;
  weatherCode: number | null;
  conditionKey: 'clear' | 'cloudy' | 'rain' | 'storm' | 'snow';
  isDay: boolean;
  timezone?: string;
  utcOffsetSeconds?: number;
  fetchedAt: number;
}

export interface HexagramInfo {
  number: number;
  zh: string;
  pinyin: string;
  titles: Record<LangCode, string>;
  upper: number;
  lower: number;
  judgmentZh: string;
  judgments: Record<LangCode, string>;
}

export interface DailyOracleEntry {
  char: string;
  pit: string;
  era: string;
  category?: 'relic' | 'story' | 'landmark' | 'life';
  monthThemeId?: number;
  isFlagship?: boolean;
  featureImage?: string;
  featureCredit?: string;
  inscriptionQuote?: string;
  title: Record<LangCode, string>;
  reflection: Record<LangCode, string>;
  artifactNote: Record<LangCode, string>;
  featureTitle?: Record<LangCode, string>;
  featureStory?: Record<LangCode, string>;
}

export interface MonthlyHallTheme {
  month: number; // 1..12
  hallCode: string;
  siteKey: 'xiaotun' | 'yh127' | 'fuhao' | 'huayuanzhuang';
  heroImage: string;
  title: Record<LangCode, string>;
  subtitle: Record<LangCode, string>;
  curatorialNote: Record<LangCode, string>;
  preferredChars: string[];
}
