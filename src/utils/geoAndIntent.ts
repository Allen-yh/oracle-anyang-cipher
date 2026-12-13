import { CityLocation, LangCode, ShangIntentCategory, WeatherSnapshot } from '../types/oracle';
import compactCitiesData from '../data/compactCities.json';

const WEATHER_CACHE_KEY = 'oracle_weather_cache_v3';
const CACHE_TTL_MS = 30 * 60 * 1000;

async function fetchWithTimeout(url: string, timeoutMs = 8000): Promise<Response> {
  if (typeof AbortController === 'undefined') return fetch(url);
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { signal: controller.signal });
  } finally {
    window.clearTimeout(timer);
  }
}

type PackedCity = [name: string, lat: number, lng: number, timezone: string, country: string, chineseName: string];
const COMPACT_CITIES = compactCitiesData as PackedCity[];
let cachedCitiesPromise: Promise<PackedCity[]> | null = null;

function matchPackedCities(places: PackedCity[], clean: string): CityLocation[] {
  const q = clean.toLowerCase();
  const matches: CityLocation[] = [];
  for (const [name, lat, lng, timezone, country, chineseName] of places) {
    if (name.toLowerCase().includes(q) || (chineseName && chineseName.includes(clean))) {
      matches.push({ name, chineseName, country, lat, lng, timezone });
      if (matches.length >= 8) break;
    }
  }
  return matches;
}

async function searchLocalCities(clean: string): Promise<CityLocation[]> {
  const quickMatches = matchPackedCities(COMPACT_CITIES, clean);
  if (quickMatches.length > 0) return quickMatches;
  if (!cachedCitiesPromise) {
    cachedCitiesPromise = fetchWithTimeout('./data/cities.json', 4000)
      .then((res) => (res.ok ? (res.json() as Promise<PackedCity[]>) : []))
      .catch(() => []);
  }
  const places = await cachedCitiesPromise;
  return matchPackedCities(places, clean);
}

export async function searchGlobalCities(query: string, lang: LangCode): Promise<CityLocation[]> {
  const clean = query.trim();
  if (clean.length < 2) return [];
  const quickLocal = matchPackedCities(COMPACT_CITIES, clean);
  try {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(clean)}&count=6&language=${lang}&format=json`;
    const res = await fetchWithTimeout(url, 2200);
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data?.results) && data.results.length > 0) {
        return data.results.map(
          (r: { name: string; country?: string; admin1?: string; latitude: number; longitude: number; timezone?: string }) => ({
            name:
              [r.name, r.admin1 !== r.name ? r.admin1 : '', r.country].filter(Boolean).join(', '),
            country: r.country,
            lat: r.latitude,
            lng: r.longitude,
            timezone: r.timezone,
          })
        );
      }
    }
  } catch {
    // Fall back cleanly to instant bundled/domestic cities archive
  }
  if (quickLocal.length > 0) return quickLocal;
  return searchLocalCities(clean);
}

function wmoToCondition(code: number | null, precip: number | null, rainProb: number | null): WeatherSnapshot['conditionKey'] {
  if (code !== null) {
    if (code >= 95) return 'storm';
    if ((code >= 71 && code <= 77) || code === 85 || code === 86) return 'snow';
    if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return 'rain';
    if (code >= 1 && code <= 48) return 'cloudy';
    if (code === 0) return 'clear';
  }
  if ((precip ?? 0) > 0.2 || (rainProb ?? 0) >= 55) return 'rain';
  return 'clear';
}

export async function fetchCachedWeather(lat: number, lng: number): Promise<WeatherSnapshot | null> {
  const key = `${lat.toFixed(2)},${lng.toFixed(2)}`;
  try {
    const raw = localStorage.getItem(WEATHER_CACHE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Record<string, WeatherSnapshot>;
      const cached = parsed[key];
      if (cached && Date.now() - cached.fetchedAt < CACHE_TTL_MS) {
        return cached;
      }
    }
  } catch {
    // ignore storage read error
  }

  let snap: WeatherSnapshot | null = null;

  // Primary: Open-Meteo
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current=temperature_2m,precipitation,weather_code,is_day&daily=precipitation_probability_max&timezone=auto&forecast_days=1`;
    const res = await fetchWithTimeout(url, 8000);
    if (res.ok) {
      const data = await res.json();
      const tempC = typeof data?.current?.temperature_2m === 'number' ? data.current.temperature_2m : null;
      const precipMm = typeof data?.current?.precipitation === 'number' ? data.current.precipitation : null;
      const weatherCode = typeof data?.current?.weather_code === 'number' ? data.current.weather_code : null;
      const rainProb =
        typeof data?.daily?.precipitation_probability_max?.[0] === 'number'
          ? data.daily.precipitation_probability_max[0]
          : null;
      snap = {
        tempC,
        precipMm,
        weatherCode,
        conditionKey: wmoToCondition(weatherCode, precipMm, rainProb),
        isDay: data?.current?.is_day !== 0,
        rainProb,
        timezone: typeof data?.timezone === 'string' ? data.timezone : undefined,
        utcOffsetSeconds: typeof data?.utc_offset_seconds === 'number' ? data.utc_offset_seconds : undefined,
        fetchedAt: Date.now(),
      };
    }
  } catch {
    // try fallback below
  }

  // Fallback: wttr.in JSON (resilient when Open-Meteo hits 429)
  if (!snap) {
    try {
      const res = await fetchWithTimeout(`https://wttr.in/${lat.toFixed(2)},${lng.toFixed(2)}?format=j1`, 8000);
      if (res.ok) {
        const data = await res.json();
        const cur = data?.current_condition?.[0];
        const hourly = data?.weather?.[0]?.hourly?.[4] || data?.weather?.[0]?.hourly?.[0];
        const tempC = cur?.temp_C !== undefined ? Number(cur.temp_C) : null;
        const precipMm = cur?.precipMM !== undefined ? Number(cur.precipMM) : null;
        const rainProb = hourly?.chanceofrain !== undefined ? Number(hourly.chanceofrain) : null;
        const desc = String(cur?.weatherDesc?.[0]?.value || '').toLowerCase();
        let conditionKey: WeatherSnapshot['conditionKey'] = 'clear';
        if (desc.includes('thunder') || desc.includes('storm')) conditionKey = 'storm';
        else if (desc.includes('snow') || desc.includes('sleet')) conditionKey = 'snow';
        else if (desc.includes('rain') || desc.includes('drizzle') || desc.includes('shower') || (rainProb ?? 0) >= 55) conditionKey = 'rain';
        else if (desc.includes('cloud') || desc.includes('overcast') || desc.includes('mist') || desc.includes('fog')) conditionKey = 'cloudy';

        snap = {
          tempC: Number.isFinite(tempC) ? tempC : null,
          precipMm: Number.isFinite(precipMm) ? precipMm : null,
          weatherCode: null,
          conditionKey,
          isDay: true,
          rainProb: Number.isFinite(rainProb) ? rainProb : null,
          fetchedAt: Date.now(),
        };
      }
    } catch {
      // ignore fallback error
    }
  }

  if (snap) {
    try {
      const raw = localStorage.getItem(WEATHER_CACHE_KEY);
      const parsed = raw ? (JSON.parse(raw) as Record<string, WeatherSnapshot>) : {};
      parsed[key] = snap;
      localStorage.setItem(WEATHER_CACHE_KEY, JSON.stringify(parsed));
    } catch {
      // ignore storage write error
    }
  }

  return snap;
}

export function getLocationTime(
  city: CityLocation,
  weather: WeatherSnapshot | null,
  now = new Date()
): {
  localDate: Date;
  year: number;
  month: number;
  day: number;
  hours: number;
  minutes: number;
  timeStr: string;
  timezoneLabel: string;
  msUntilMidnight: number;
} {
  const tz = city.timezone || weather?.timezone;
  if (tz) {
    try {
      const parts = new Intl.DateTimeFormat('en-CA', {
        timeZone: tz,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      }).formatToParts(now);
      const getNum = (type: string) => Number(parts.find((p) => p.type === type)?.value || 0);
      const year = getNum('year');
      const month = getNum('month');
      const day = getNum('day');
      const hours = getNum('hour') % 24;
      const minutes = getNum('minute');
      const seconds = getNum('second');
      const msUntilMidnight = Math.max(60000, ((24 - hours) * 3600 - minutes * 60 - seconds) * 1000);
      return {
        localDate: new Date(year, month - 1, day, hours, minutes, seconds),
        year,
        month,
        day,
        hours,
        minutes,
        timeStr: `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`,
        timezoneLabel: tz.split('/').pop()?.replace(/_/g, ' ') || tz,
        msUntilMidnight,
      };
    } catch {
      // fall through to offset calculation
    }
  }

  const offsetSec = weather?.utcOffsetSeconds ?? Math.round(city.lng / 15) * 3600;
  const shifted = new Date(now.getTime() + offsetSec * 1000);
  const year = shifted.getUTCFullYear();
  const month = shifted.getUTCMonth() + 1;
  const day = shifted.getUTCDate();
  const hours = shifted.getUTCHours();
  const minutes = shifted.getUTCMinutes();
  const seconds = shifted.getUTCSeconds();
  const msUntilMidnight = Math.max(60000, ((24 - hours) * 3600 - minutes * 60 - seconds) * 1000);
  const offsetHours = Math.round(offsetSec / 3600);
  return {
    localDate: new Date(year, month - 1, day, hours, minutes, seconds),
    year,
    month,
    day,
    hours,
    minutes,
    timeStr: `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`,
    timezoneLabel: `UTC${offsetHours >= 0 ? '+' : ''}${offsetHours}`,
    msUntilMidnight,
  };
}

export const WEATHER_LABELS: Record<WeatherSnapshot['conditionKey'], Record<LangCode, string>> = {
  clear: { en: 'Clear', zh: '晴朗', fr: 'Clair', de: 'Klar', es: 'Despejado', ja: '晴れ', ru: 'Ясно' },
  cloudy: { en: 'Cloudy', zh: '多云', fr: 'Nuageux', de: 'Bewölkt', es: 'Nublado', ja: '曇り', ru: 'Облачно' },
  rain: { en: 'Rain', zh: '有雨', fr: 'Pluie', de: 'Regen', es: 'Lluvia', ja: '雨', ru: 'Дождь' },
  storm: { en: 'Storm', zh: '雷雨', fr: 'Orage', de: 'Gewitter', es: 'Tormenta', ja: '雷雨', ru: 'Гроза' },
  snow: { en: 'Snow', zh: '降雪', fr: 'Neige', de: 'Schnee', es: 'Nieve', ja: '雪', ru: 'Снег' },
};

export function getPlainWeatherSummary(weather: WeatherSnapshot | null, city: string, lang: LangCode): string {
  if (!weather) {
    const offline: Record<LangCode, string> = {
      en: `Live weather for ${city} is temporarily unavailable—check local skies before heading out.`,
      zh: `暂未获取到「${city}」实时气象，出门前请留意窗外天色。`,
      fr: `Météo en direct indisponible pour ${city} — vérifiez le ciel avant de sortir.`,
      de: `Live-Wetter für ${city} momentan nicht erreichbar — prüfe kurz den Himmel.`,
      es: `Clima en vivo no disponible para ${city} — mira el cielo antes de salir.`,
      ja: `「${city}」の気象情報を取得できませんでした。外出前に空模様をご確認ください。`,
      ru: `Погода для города ${city} временно недоступна — взгляните на небо перед выходом.`,
    };
    return offline[lang];
  }

  const cond = WEATHER_LABELS[weather.conditionKey][lang];
  const temp = weather.tempC !== null ? `${Math.round(weather.tempC)}°C` : '--';
  const prob = weather.rainProb ?? 0;
  const needUmbrella = prob >= 45 || weather.conditionKey === 'rain' || weather.conditionKey === 'storm';

  const msg: Record<LangCode, string> = {
    en: `Today in ${city}: ${temp}, ${cond} (${prob}% chance of rain). ${needUmbrella ? 'Pack an umbrella just in case.' : 'No umbrella needed—good conditions to step out.'}`,
    zh: `「${city}」今日实况：${temp} · ${cond}，降水概率 ${prob}%。${needUmbrella ? '建议随身带把伞以备降雨。' : '天气清爽稳定，无需带伞，适合出行。'}`,
    fr: `Aujourd’hui à ${city} : ${temp}, ${cond} (${prob}% de pluie). ${needUmbrella ? 'Prenez un parapluie par prudence.' : 'Pas besoin de parapluie aujourd’hui.'}`,
    de: `Heute in ${city}: ${temp}, ${cond} (${prob}% Regenrisiko). ${needUmbrella ? 'Nimm besser einen Schirm mit.' : 'Kein Schirm nötig — gutes Wetter für draußen.'}`,
    es: `Hoy en ${city}: ${temp}, ${cond} (${prob}% de lluvia). ${needUmbrella ? 'Lleva paraguas por si acaso.' : 'No hace falta paraguas hoy.'}`,
    ja: `本日の「${city}」：${temp}・${cond}（降水確率 ${prob}%）。${needUmbrella ? '念のため傘をお持ちください。' : '傘は不要で、外出日和です。'}`,
    ru: `Сегодня в г. ${city}: ${temp}, ${cond} (вероятность осадков ${prob}%). ${needUmbrella ? 'Лучше возьмите зонт на всякий случай.' : 'Зонт не нужен — погода спокойная.'}`,
  };
  return msg[lang];
}

export interface ParsedShangIntent {
  category: ShangIntentCategory;
  shangChargeZh: string;
  shangGlyphChars: string[];
  categoryLabel: Record<LangCode, string>;
  chargeGloss: Record<LangCode, string>;
}

const INTENT_RULES: {
  category: ShangIntentCategory;
  keywords: string[];
  shangChargeZh: string;
  shangGlyphChars: string[];
  categoryLabel: Record<LangCode, string>;
  chargeGloss: Record<LangCode, string>;
}[] = [
  {
    category: 'rain',
    keywords: ['rain', 'raining', 'weather', 'storm', 'snow', 'umbrella', '下雨', '降雨', '有雨', '下雪', '天气', '天氣', '晴天', '转晴', '颱風', '台风', '刮风', '氣溫', '气温', 'pluie', 'pleuvoir', 'météo', 'regen', 'regnen', 'wetter', 'lluvia', 'llover', 'clima', '天気', '雨が', '雪が', '雨は', '降ります', 'дождь', 'дождя', 'погода', 'снег', 'гроза', 'зонт'],
    shangChargeZh: '其雨？',
    shangGlyphChars: ['日', '雨'],
    categoryLabel: {
      en: 'Sky & Weather Inquiry',
      zh: '天象晴雨之占',
      fr: 'Météo & Ciel',
      de: 'Wetterorakel',
      es: 'Clima y Cielo',
      ja: '天気の占い',
      ru: 'Небо и погода',
    },
    chargeGloss: {
      en: 'Asking about the weather for the time and place in your question.',
      zh: '你想知道所问时间和地点的天气。',
      fr: 'Demande si le ciel restera clair ou apportera la pluie.',
      de: 'Frage nach dem Wetter für Ort und Zeit in deiner Frage.',
      es: 'Consulta por el tiempo en el lugar y momento que mencionas.',
      ja: '質問にある場所と日時の天気について尋ねています。',
      ru: 'Вопрос о погоде для указанного времени и места.',
    },
  },
  {
    category: 'travel',
    keywords: ['travel', 'trip', 'flight', 'journey', 'drive', 'abroad', '出行', '出门', '出遠門', '旅行', '旅游', '旅遊', '航班', '坐车', '高铁', '搬家', '搬去', '返程', 'voyage', 'trajet', 'reise', 'fahrt', 'viaje', 'vuelo', '出発', '引っ越し', 'поездка', 'путешествие', 'дорога', 'рейс', 'переезд'],
    shangChargeZh: '出入亡灾？',
    shangGlyphChars: ['出', '行'],
    categoryLabel: {
      en: 'Travel & Moving',
      zh: '出行旅途之占',
      fr: 'Voyage & Départ',
      de: 'Reise & Aufbruch',
      es: 'Viaje y Camino',
      ja: '旅・移動の占い',
      ru: 'Путь и переезд',
    },
    chargeGloss: {
      en: 'Asking whether your trip or move goes smoothly.',
      zh: '问此行出发、交通与归途是否顺利。',
      fr: 'Demande si le trajet se déroulera sans accroc.',
      de: 'Frage nach einer glatten Reise oder einem Umzug.',
      es: 'Consulta si el viaje irá sin contratiempos.',
      ja: '旅や移動が滞りなく進むかを問う。',
      ru: 'Вопрос о том, гладко ли пройдёт поездка или переезд.',
    },
  },
  {
    category: 'career',
    keywords: ['work', 'job', 'interview', 'career', 'startup', 'project', 'exam', 'study', 'offer', 'money', 'wealth', 'decision', 'choose', 'launch', '工作', '事业', '事業', '求职', '面试', '面試', '考试', '考試', '创业', '創業', '升职', '升職', '换城市发展', '投资', '论文', '申请', 'travail', 'projet', 'examen', 'entretien', 'arbeit', 'beruf', 'prüfung', 'trabajo', 'proyecto', 'entrevista', '仕事', '試験', '面接', 'работа', 'проект', 'экзамен', 'карьера', 'решение', 'учеба'],
    shangChargeZh: '作事利贞？',
    shangGlyphChars: ['正', '吉'],
    categoryLabel: {
      en: 'Work, Study & Decisions',
      zh: '事业学业与抉择',
      fr: 'Travail & Décision',
      de: 'Beruf & Entscheidung',
      es: 'Trabajo y Decisión',
      ja: '仕事・決断の占い',
      ru: 'Дело, учёба и выбор',
    },
    chargeGloss: {
      en: 'Asking if a career move, exam, or launch will pay off.',
      zh: '问工作项目、考试求职或重要决定的成败。',
      fr: 'Demande si un projet ou choix professionnel réussira.',
      de: 'Frage nach Erfolg bei Projekt, Job oder Prüfung.',
      es: 'Consulta si un proyecto o decisión dará frutos.',
      ja: '仕事・試験・大きな決断の行方を問う。',
      ru: 'Вопрос об успехе в работе, экзамене или важном начинании.',
    },
  },
  {
    category: 'family',
    keywords: ['love', 'marriage', 'relationship', 'partner', 'baby', 'child', 'family', 'mother', '感情', '恋爱', '戀愛', '结婚', '結婚', '离婚', '分手', '复合', '伴侣', '家庭', '怀孕', '孩子', '父母', '家人', 'amour', 'famille', 'enfant', 'liebe', 'familie', 'beziehung', 'amor', 'familia', 'pareja', '恋愛', '家族', '子ども', 'любовь', 'семья', 'отношения', 'ребенок', 'брак'],
    shangChargeZh: '室家其嘉？',
    shangGlyphChars: ['家', '子'],
    categoryLabel: {
      en: 'Love & Family',
      zh: '感情与家庭之占',
      fr: 'Amour & Famille',
      de: 'Liebe & Familie',
      es: 'Amor y Familia',
      ja: '恋愛・家族の占い',
      ru: 'Любовь и семья',
    },
    chargeGloss: {
      en: 'Asking about relationships, love, family, or children.',
      zh: '问感情关系、家庭和睦或孕育喜讯。',
      fr: 'Demande concernant l’amour, le couple ou la famille.',
      de: 'Frage zu Beziehung, Liebe oder Familie.',
      es: 'Consulta sobre amor, pareja o familia.',
      ja: '恋愛や家族の絆について問う。',
      ru: 'Вопрос об отношениях, любви, семье или детях.',
    },
  },
  {
    category: 'health',
    keywords: ['health', 'sick', 'sleep', 'insomnia', 'anxious', 'stress', 'recover', 'headache', '健康', '身体', '身體', '睡眠', '失眠', '睡不着', '焦虑', '焦慮', '生病', '头疼', '头痛', '康复', '發燒', '发烧', 'santé', 'sommeil', 'stress', 'gesundheit', 'schlaf', 'salud', 'sueño', '体調', '眠れない', '不安', 'здоровье', 'сон', 'стресс', 'тревога', 'усталость'],
    shangChargeZh: '身其宁亡疾？',
    shangGlyphChars: ['安', '心'],
    categoryLabel: {
      en: 'Health & Inner Calm',
      zh: '身心健康之占',
      fr: 'Santé & Sérénité',
      de: 'Gesundheit & Ruhe',
      es: 'Salud y Calma',
      ja: '健康・心身の占い',
      ru: 'Здоровье и покой',
    },
    chargeGloss: {
      en: 'Asking about physical recovery, rest, and peace of mind.',
      zh: '问身体健康、睡眠休息与情绪安定。',
      fr: 'Demande sur la santé, le sommeil et l’apaisement.',
      de: 'Frage zu Gesundheit, Erholung und innerer Ruhe.',
      es: 'Consulta sobre salud, descanso y serenidad.',
      ja: '体調の回復や心の安らぎについて問う。',
      ru: 'Вопрос о самочувствии, восстановлении и внутреннем равновесии.',
    },
  },
];

const GENERAL_INTENT: ParsedShangIntent = {
  category: 'fortune',
  shangChargeZh: '其吉？',
  shangGlyphChars: ['吉', '安'],
  categoryLabel: {
    en: 'General reflection', zh: '一般问卜', fr: 'Réflexion générale',
    de: 'Allgemeine Reflexion', es: 'Reflexión general', ja: '一般的な問い', ru: 'Общий вопрос',
  },
  chargeGloss: {
    en: 'Reflecting on the question in your own words.',
    zh: '按你写下的原问题，想一想下一步可以怎么做。',
    fr: 'Réflexion à partir de votre question originale.',
    de: 'Ein Gedankenanstoß zu deiner ursprünglichen Frage.',
    es: 'Una reflexión a partir de tu pregunta original.',
    ja: '入力した問いをもとに、次の一歩を考えます。',
    ru: 'Размышление над вашим вопросом и возможным следующим шагом.',
  },
};

export const SHANG_INTENTS: readonly ParsedShangIntent[] = [...INTENT_RULES, GENERAL_INTENT];

export function parseIntentToShangCharge(question: string): ParsedShangIntent {
  const normalized = question.normalize('NFKC').toLowerCase();
  const words = new Set(normalized.match(/[\p{Script=Latin}\p{Script=Cyrillic}]+/gu) ?? []);
  let best = GENERAL_INTENT;
  let highestScore = 0;

  for (const rule of INTENT_RULES) {
    let score = rule.keywords.filter((keyword) =>
      /^[\p{Script=Latin}\p{Script=Cyrillic}]+$/u.test(keyword) ? words.has(keyword) : normalized.includes(keyword),
    ).length;
    // A direct rain question can follow a description of the trip it concerns.
    if (rule.category === 'rain' && /(?:会|要|可能|是否)(?:下雨|下雪)|\b(?:will|might)\s+it\s+(?:rain|snow)\b|(?:пойд[её]т|будет)\s+ли\s+(?:дождь|снег)/u.test(normalized)) {
      score += 3;
    }
    if (score > highestScore) {
      best = rule;
      highestScore = score;
    }
  }
  return best;
}
