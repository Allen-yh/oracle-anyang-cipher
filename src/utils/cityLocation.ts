import { ANYANG_COORDS } from '../data/semanticHub';
import compactCitiesData from '../data/compactCities.json';
import type { CityLocation, LangCode } from '../types/oracle';

type Place = [name: string, lat: number, lng: number, timezone: string, country: string, chineseName: string];
const COMPACT_CITIES = compactCitiesData as Place[];

export const CITY_KEY = 'oracle-city-v1';
export const ANYANG: CityLocation = { name: 'Anyang', ...ANYANG_COORDS, timezone: 'Asia/Shanghai' };
type CityPreference = { mode: 'manual' | 'auto'; city: CityLocation };

export function readCityPreference(): CityPreference | undefined {
  try {
    const saved = JSON.parse(localStorage.getItem(CITY_KEY) || 'null');
    if ((saved?.mode === 'manual' || saved?.mode === 'auto') && typeof saved.city?.name === 'string'
      && Number.isFinite(saved.city.lat) && Number.isFinite(saved.city.lng)) return saved;
  } catch { /* A damaged preference can be replaced by the next selection. */ }
}

function getBrowserCoordinates(): Promise<{ latitude: number; longitude: number }> {
  return new Promise((resolve, reject) => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      reject({ code: 2 });
      return;
    }
    let settled = false;
    const hardTimer = window.setTimeout(() => {
      if (settled) return;
      settled = true;
      reject({ code: 3 });
    }, 6500);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        if (settled) return;
        settled = true;
        window.clearTimeout(hardTimer);
        resolve({ latitude: pos.coords.latitude, longitude: pos.coords.longitude });
      },
      (err) => {
        if (settled) return;
        settled = true;
        window.clearTimeout(hardTimer);
        reject(err);
      },
      { enableHighAccuracy: false, timeout: 6000, maximumAge: 300000 }
    );
  });
}

export async function getNearbyCity(): Promise<CityLocation> {
  const coords = await getBrowserCoordinates();
  const rad = Math.PI / 180;
  const latitude = coords.latitude * rad;
  let nearest: Place | undefined;
  let bestD = Infinity;
  for (const place of COMPACT_CITIES) {
    const d = Math.sin((place[1] * rad - latitude) / 2) ** 2
      + Math.cos(latitude) * Math.cos(place[1] * rad) * Math.sin((place[2] - coords.longitude) * rad / 2) ** 2;
    if (d < bestD) {
      bestD = d;
      nearest = place;
    }
  }
  const maxD = Math.sin(500 / (2 * 6371)) ** 2;
  if (!nearest || bestD > maxD) throw new Error('cities');
  const [name, lat, lng, timezone, country, chineseName] = nearest;
  return { name, chineseName, lat, lng, timezone, country };
}

const cityNames: Record<string, Record<LangCode, string>> = {
  'Anyang': { en: 'Anyang', zh: '安阳', fr: 'Anyang', de: 'Anyang', es: 'Anyang', ja: '安陽', ru: 'Аньян' },
  'New York': { en: 'New York', zh: '纽约', fr: 'New York', de: 'New York', es: 'Nueva York', ja: 'ニューヨーク', ru: 'Нью-Йорк' },
  'London': { en: 'London', zh: '伦敦', fr: 'Londres', de: 'London', es: 'Londres', ja: 'ロンドン', ru: 'Лондон' },
  'Paris': { en: 'Paris', zh: '巴黎', fr: 'Paris', de: 'Paris', es: 'París', ja: 'パリ', ru: 'Париж' },
  'Berlin': { en: 'Berlin', zh: '柏林', fr: 'Berlin', de: 'Berlin', es: 'Berlín', ja: 'ベルリン', ru: 'Берлин' },
  'Madrid': { en: 'Madrid', zh: '马德里', fr: 'Madrid', de: 'Madrid', es: 'Madrid', ja: 'マドリード', ru: 'Мадрид' },
  'Los Angeles': { en: 'Los Angeles', zh: '洛杉矶', fr: 'Los Angeles', de: 'Los Angeles', es: 'Los Ángeles', ja: 'ロサンゼルス', ru: 'Лос-Анджелес' },
  'Tokyo': { en: 'Tokyo', zh: '东京', fr: 'Tokyo', de: 'Tokio', es: 'Tokio', ja: '東京', ru: 'Токио' },
  'Beijing': { en: 'Beijing', zh: '北京', fr: 'Pékin', de: 'Peking', es: 'Pekín', ja: '北京', ru: 'Пекин' },
  'Shanghai': { en: 'Shanghai', zh: '上海', fr: 'Shanghai', de: 'Shanghai', es: 'Shanghái', ja: '上海', ru: 'Шанхай' },
  'Moscow': { en: 'Moscow', zh: '莫斯科', fr: 'Moscou', de: 'Moskau', es: 'Moscú', ja: 'モスクワ', ru: 'Москва' },
};

export function cityName(city: CityLocation, lang: LangCode) {
  const base = city.name.split(',')[0].replace(' (Yinxu)', '');
  const label = cityNames[base]?.[lang] || (lang === 'zh' && city.chineseName) || base;
  const region = city.name.split(',').slice(1).join(',').trim();
  return region ? label + ', ' + region : label;
}

export const LOCATION_COPY = {
  zh: { use: '使用当前位置', choose: '手动选城', busy: '正在定位…', denied: '未获定位权限，可手动选城。', off: '请开启系统定位，或手动选城。', timeout: '定位超时，请重试或选城。', failed: '未能识别附近城市，请手动选择。', empty: '没有匹配的城市。', offline: '城市搜索暂不可用，可从常用城市中选择。', nearby: '附近', example: '安阳', demo: '展览所在地' },
  en: { use: 'Use my location', choose: 'Choose city', busy: 'Locating…', denied: 'Location permission denied. Choose a city.', off: 'Turn on location or choose a city.', timeout: 'Location timed out. Retry or choose a city.', failed: 'Could not identify a nearby city. Choose one below.', empty: 'No matching cities.', offline: 'Search unavailable. Choose a suggested city.', nearby: 'Near', example: 'Anyang', demo: 'Exhibition city' },
  fr: { use: 'Me localiser', choose: 'Choisir une ville', busy: 'Localisation…', denied: 'Accès à la position refusé. Choisissez une ville.', off: 'Activez la localisation ou choisissez une ville.', timeout: 'Délai dépassé. Réessayez ou choisissez une ville.', failed: 'Ville proche introuvable. Choisissez une ville.', empty: 'Aucune ville trouvée.', offline: 'Recherche indisponible. Choisissez une ville proposée.', nearby: 'Près de', example: 'Anyang', demo: 'Ville de l’exposition' },
  de: { use: 'Standort nutzen', choose: 'Stadt wählen', busy: 'Standortsuche…', denied: 'Standortzugriff verweigert. Bitte Stadt wählen.', off: 'Standort aktivieren oder Stadt wählen.', timeout: 'Zeitüberschreitung. Erneut versuchen oder Stadt wählen.', failed: 'Keine Stadt in der Nähe erkannt. Bitte Stadt wählen.', empty: 'Keine passende Stadt gefunden.', offline: 'Suche nicht verfügbar. Bitte eine vorgeschlagene Stadt wählen.', nearby: 'Bei', example: 'Anyang', demo: 'Ausstellungsort' },
  es: { use: 'Usar mi ubicación', choose: 'Elegir ciudad', busy: 'Localizando…', denied: 'Permiso denegado. Elige una ciudad.', off: 'Activa la ubicación o elige una ciudad.', timeout: 'Se agotó el tiempo. Reintenta o elige una ciudad.', failed: 'No se encontró una ciudad cercana. Elige una ciudad.', empty: 'No hay ciudades coincidentes.', offline: 'Búsqueda no disponible. Elige una ciudad sugerida.', nearby: 'Cerca de', example: 'Anyang', demo: 'Sede de la exposición' },
  ja: { use: '現在地を使う', choose: '都市を選ぶ', busy: '測位中…', denied: '位置情報が許可されていません。都市を選んでください。', off: '位置情報をオンにするか、都市を選んでください。', timeout: '測位がタイムアウトしました。再試行するか都市を選んでください。', failed: '近くの都市を特定できません。都市を選んでください。', empty: '該当する都市がありません。', offline: '検索できません。候補から都市を選んでください。', nearby: '最寄り', example: '安陽', demo: '展示の所在地' },
  ru: { use: 'Моё местоположение', choose: 'Выбрать город', busy: 'Определение…', denied: 'Доступ к геолокации запрещён. Выберите город.', off: 'Включите геолокацию или выберите город.', timeout: 'Превышено время ожидания. Повторите или выберите город.', failed: 'Не удалось определить ближайший город. Выберите из списка.', empty: 'Подходящих городов не найдено.', offline: 'Поиск недоступен. Выберите город из списка.', nearby: 'Рядом:', example: 'Аньян', demo: 'Город выставки' },
} as const;
