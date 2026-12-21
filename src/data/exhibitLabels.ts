import type { LangCode } from '../types/oracle';

const labels: Record<string, Record<Exclude<LangCode, 'en'>, string>> = {
  "Pit YH127 · Xiaotun, Anyang": {
    "zh": "安阳小屯 · YH127号坑",
    "fr": "Fosse YH127, Xiaotun, Anyang",
    "de": "Grube YH127, Xiaotun, Anyang",
    "es": "Fosa YH127, Xiaotun, Anyang",
    "ja": "安陽・小屯 YH127号坑",
    "ru": "Яма YH127, Сяотунь, Аньян"
  },
  "Wuguan Village · Anyang": {
    "zh": "安阳武官村",
    "fr": "Village de Wuguan, Anyang",
    "de": "Dorf Wuguan, Anyang",
    "es": "Aldea de Wuguan, Anyang",
    "ja": "安陽・武官村",
    "ru": "Деревня Угуань, Аньян"
  },
  "Xiaotun Core · Anyang": {
    "zh": "安阳小屯遗址核心区",
    "fr": "Site central de Xiaotun, Anyang",
    "de": "Kernbereich von Xiaotun, Anyang",
    "es": "Núcleo de Xiaotun, Anyang",
    "ja": "安陽・小屯遺跡中心部",
    "ru": "Центр городища Сяотунь, Аньян"
  },
  "Tomb M5 of Fu Hao · Anyang": {
    "zh": "安阳妇好墓 M5",
    "fr": "Tombe M5 de Fu Hao, Anyang",
    "de": "Grab M5 der Fu Hao, Anyang",
    "es": "Tumba M5 de Fu Hao, Anyang",
    "ja": "安陽・婦好墓 M5",
    "ru": "Гробница Фу Хао M5, Аньян"
  },
  "Chariot Pit · Xiaotun, Anyang": {
    "zh": "安阳小屯车马坑",
    "fr": "Fosse à chars de Xiaotun, Anyang",
    "de": "Wagengrube von Xiaotun, Anyang",
    "es": "Fosa de carros de Xiaotun, Anyang",
    "ja": "安陽・小屯車馬坑",
    "ru": "Яма с колесницами, Сяотунь, Аньян"
  },
  "Tomb of Fu Hao · Anyang": {
    "zh": "安阳妇好墓",
    "fr": "Tombe de Fu Hao, Anyang",
    "de": "Grab der Fu Hao, Anyang",
    "es": "Tumba de Fu Hao, Anyang",
    "ja": "安陽・婦好墓",
    "ru": "Гробница Фу Хао, Аньян"
  },
  "Pit YH127 · Royal Weather Archive": {
    "zh": "YH127号坑 · 王室气象记录",
    "fr": "Fosse YH127, archives météorologiques royales",
    "de": "Grube YH127, königliches Wetterarchiv",
    "es": "Fosa YH127, archivo meteorológico real",
    "ja": "YH127号坑・王室気象記録",
    "ru": "Яма YH127 · Царский погодный архив"
  },
  "Youli City · Tangyin, Anyang": {
    "zh": "安阳汤阴羑里城",
    "fr": "Youli, Tangyin, Anyang",
    "de": "Youli, Tangyin, Anyang",
    "es": "Youli, Tangyin, Anyang",
    "ja": "安陽・湯陰羑里城",
    "ru": "Крепость Юли, Танъинь, Аньян"
  },
  "Xiaotun Bronze Workshop · Anyang": {
    "zh": "安阳小屯铸铜作坊",
    "fr": "Atelier de bronze de Xiaotun, Anyang",
    "de": "Bronzewerkstatt von Xiaotun, Anyang",
    "es": "Taller de bronce de Xiaotun, Anyang",
    "ja": "安陽・小屯青銅工房",
    "ru": "Бронзолитейная мастерская Сяотунь, Аньян"
  },
  "Wenfeng Pagoda · Old City, Anyang": {
    "zh": "安阳古城文峰塔",
    "fr": "Pagode Wenfeng, vieille ville d’Anyang",
    "de": "Wenfeng-Pagode, Altstadt von Anyang",
    "es": "Pagoda Wenfeng, casco antiguo de Anyang",
    "ja": "安陽旧市街・文峰塔",
    "ru": "Пагода Вэньфэн, Старый Аньян"
  },
  "South Xiaotun Chariot Pit · Anyang": {
    "zh": "安阳小屯南地车马坑",
    "fr": "Fosse à chars au sud de Xiaotun, Anyang",
    "de": "Wagengrube südlich von Xiaotun, Anyang",
    "es": "Fosa de carros al sur de Xiaotun, Anyang",
    "ja": "安陽・小屯南地車馬坑",
    "ru": "Южная яма колесниц, Сяотунь, Аньян"
  },
  "Huayuanzhuang East Pit · Anyang": {
    "zh": "安阳花园庄东地窖穴",
    "fr": "Fosse orientale de Huayuanzhuang, Anyang",
    "de": "Östliche Grube von Huayuanzhuang, Anyang",
    "es": "Fosa oriental de Huayuanzhuang, Anyang",
    "ja": "安陽・花園荘東地の坑",
    "ru": "Восточная яма Хуаюаньчжуан, Аньян"
  },
  "Pit YH127 · Anyang": {
    "zh": "安阳 YH127号坑",
    "fr": "Fosse YH127, Anyang",
    "de": "Grube YH127, Anyang",
    "es": "Fosa YH127, Anyang",
    "ja": "安陽・YH127号坑",
    "ru": "Яма YH127, Аньян"
  },
  "Xiaotun Palace Site · Anyang": {
    "zh": "安阳小屯宫殿遗址",
    "fr": "Site du palais de Xiaotun, Anyang",
    "de": "Palaststätte von Xiaotun, Anyang",
    "es": "Yacimiento del palacio de Xiaotun, Anyang",
    "ja": "安陽・小屯宮殿遺跡",
    "ru": "Дворцовый комплекс Сяотунь, Аньян"
  },
  "Wuguan & Xibeigang · Anyang": {
    "zh": "安阳武官村与西北冈",
    "fr": "Wuguan et Xibeigang, Anyang",
    "de": "Wuguan und Xibeigang, Anyang",
    "es": "Wuguan y Xibeigang, Anyang",
    "ja": "安陽・武官村と西北岡",
    "ru": "Угуань и Сибэйган, Аньян"
  },
  "Xiaotun & Houjiazhuang · Anyang": {
    "zh": "安阳小屯与侯家庄",
    "fr": "Xiaotun et Houjiazhuang, Anyang",
    "de": "Xiaotun und Houjiazhuang, Anyang",
    "es": "Xiaotun y Houjiazhuang, Anyang",
    "ja": "安陽・小屯と侯家荘",
    "ru": "Сяотунь и Хоуцзячжуан, Аньян"
  },
  "Pit YH127 · Anyang Firing Hearths": {
    "zh": "安阳 YH127号坑与用火遗迹",
    "fr": "Fosse YH127 et foyers d’Anyang",
    "de": "Grube YH127 und Feuerstellen in Anyang",
    "es": "Fosa YH127 y hogares de Anyang",
    "ja": "安陽・YH127号坑と炉跡",
    "ru": "Яма YH127 и очаги обжига, Аньян"
  },
  "Huan River Bank · Anyang": {
    "zh": "安阳洹河岸",
    "fr": "Rive de la Huan, Anyang",
    "de": "Ufer des Huan, Anyang",
    "es": "Orilla del Huan, Anyang",
    "ja": "安陽・洹水の岸",
    "ru": "Берег реки Хуаньхэ, Аньян"
  },
  "Shang Hunting Records · Anyang": {
    "zh": "安阳殷商田猎记录",
    "fr": "Archives de chasse Shang, Anyang",
    "de": "Jagdaufzeichnungen der Shang, Anyang",
    "es": "Registros de caza Shang, Anyang",
    "ja": "安陽・殷の狩猟記録",
    "ru": "Летописи царской охоты Шан, Аньян"
  },
  "Yinxu Music & Bronze Chime Archive": {
    "zh": "殷墟礼乐与青铜乐器资料",
    "fr": "Archives musicales et cloches de Yinxu",
    "de": "Musikarchiv und Bronzeglocken von Yinxu",
    "es": "Archivo musical y campanas de Yinxu",
    "ja": "殷墟・音楽と青銅楽器の資料",
    "ru": "Архив ритуальной музыки и бронзовых колоколов Иньсюй"
  },
  "Huan River Excavations · Anyang": {
    "zh": "安阳洹河流域出土",
    "fr": "Fouilles de la Huan, Anyang",
    "de": "Ausgrabungen am Huan, Anyang",
    "es": "Excavaciones del Huan, Anyang",
    "ja": "安陽・洹水流域の出土品",
    "ru": "Раскопки долины Хуаньхэ, Аньян"
  },
  "Xiaotun Footpaths · Anyang": {
    "zh": "安阳小屯古道",
    "fr": "Chemins de Xiaotun, Anyang",
    "de": "Wege von Xiaotun, Anyang",
    "es": "Senderos de Xiaotun, Anyang",
    "ja": "安陽・小屯の古道",
    "ru": "Древние тропы Сяотунь, Аньян"
  },
  "Xiaotun Residential Foundations · Anyang": {
    "zh": "安阳小屯居住基址",
    "fr": "Fondations des habitations de Xiaotun, Anyang",
    "de": "Hausfundamente von Xiaotun, Anyang",
    "es": "Cimientos de viviendas de Xiaotun, Anyang",
    "ja": "安陽・小屯の住居跡",
    "ru": "Жилые фундаменты Сяотунь, Аньян"
  },
  "Huayuanzhuang & Xiaotun · Anyang": {
    "zh": "安阳花园庄与小屯",
    "fr": "Huayuanzhuang et Xiaotun, Anyang",
    "de": "Huayuanzhuang und Xiaotun, Anyang",
    "es": "Huayuanzhuang y Xiaotun, Anyang",
    "ja": "安陽・花園荘と小屯",
    "ru": "Хуаюаньчжуан и Сяотунь, Аньян"
  },
  "Anyang Agricultural Records": {
    "zh": "安阳农事记录",
    "fr": "Archives agricoles d’Anyang",
    "de": "Landwirtschaftliche Aufzeichnungen aus Anyang",
    "es": "Registros agrícolas de Anyang",
    "ja": "安陽の農事記録",
    "ru": "Земледельческие записи Аньяна"
  },
  "Xiaotun Palace-Temple Area, Yinxu": {
    "zh": "殷墟小屯宫殿宗庙区",
    "fr": "Palais et temples de Xiaotun, Yinxu",
    "de": "Palast- und Tempelbezirk Xiaotun, Yinxu",
    "es": "Palacios y templos de Xiaotun, Yinxu",
    "ja": "殷墟・小屯宮殿宗廟区",
    "ru": "Дворцово-храмовая зона Сяотунь, Иньсюй"
  },
  "Pit YH127 Oracle Archive, Anyang": {
    "zh": "安阳 YH127甲骨窖穴",
    "fr": "Archives oraculaires YH127, Anyang",
    "de": "Orakelarchiv YH127, Anyang",
    "es": "Archivo oracular YH127, Anyang",
    "ja": "安陽・YH127甲骨坑",
    "ru": "Архив гадательных костей YH127, Аньян"
  },
  "Tomb of Queen-General Fu Hao, Anyang": {
    "zh": "安阳妇好墓",
    "fr": "Tombe de la reine Fu Hao, Anyang",
    "de": "Grab der Königin Fu Hao, Anyang",
    "es": "Tumba de la reina Fu Hao, Anyang",
    "ja": "安陽・婦好墓",
    "ru": "Гробница царицы-полководца Фу Хао, Аньян"
  },
  "Huayuanzhuang East Pit (HD), Anyang": {
    "zh": "安阳花园庄东地甲骨窖穴",
    "fr": "Fosse est de Huayuanzhuang (HD), Anyang",
    "de": "Ostgrube Huayuanzhuang (HD), Anyang",
    "es": "Fosa oriental de Huayuanzhuang (HD), Anyang",
    "ja": "安陽・花園荘東地甲骨坑",
    "ru": "Восточная яма Хуаюаньчжуан (HD), Аньян"
  },
  "Five Dynasties – Ming · Anyang Heritage": {
    "zh": "五代至明 · 安阳古迹",
    "fr": "Des Cinq Dynasties aux Ming, patrimoine d’Anyang",
    "de": "Fünf Dynastien bis Ming, Kulturerbe von Anyang",
    "es": "De las Cinco Dinastías a los Ming, patrimonio de Anyang",
    "ja": "五代から明・安陽の史跡",
    "ru": "Пять династий – Мин · Наследие Аньяна"
  },
  "Shang – Today · Anyang": {
    "zh": "商代至今 · 安阳",
    "fr": "Des Shang à nos jours, Anyang",
    "de": "Von den Shang bis heute, Anyang",
    "es": "De los Shang al presente, Anyang",
    "ja": "殷代から現在・安陽",
    "ru": "От эпохи Шан до наших дней · Аньян"
  },
  "Late Shang (Wu Ding – Di Xin, c. 1250–1046 BCE)": {
    "zh": "商代晚期（武丁至帝辛，约公元前1250—1046年）",
    "fr": "Fin des Shang, de Wu Ding à Di Xin, vers 1250–1046 av. J.-C.",
    "de": "Späte Shang, Wu Ding bis Di Xin, ca. 1250–1046 v. Chr.",
    "es": "Shang tardío, de Wu Ding a Di Xin, hacia 1250–1046 a. C.",
    "ja": "殷代後期・武丁から帝辛（前1250～1046年ごろ）",
    "ru": "Поздняя Шан (У Дин – Ди Синь, ок. 1250–1046 до н. э.)"
  },
  "King Wu Ding Period (c. 1250–1192 BCE)": {
    "zh": "武丁时期（约公元前1250—1192年）",
    "fr": "Règne de Wu Ding, vers 1250–1192 av. J.-C.",
    "de": "Zeit des Wu Ding, ca. 1250–1192 v. Chr.",
    "es": "Reinado de Wu Ding, hacia 1250–1192 a. C.",
    "ja": "武丁期（前1250～1192年ごろ）",
    "ru": "Эпоха правителя У Дина (ок. 1250–1192 до н. э.)"
  },
  "Wu Ding Reign (c. 1200 BCE)": {
    "zh": "武丁在位期（约公元前1200年）",
    "fr": "Règne de Wu Ding, vers 1200 av. J.-C.",
    "de": "Zeit des Wu Ding, ca. 1200 v. Chr.",
    "es": "Reinado de Wu Ding, hacia 1200 a. C.",
    "ja": "武丁期（前1200年ごろ）",
    "ru": "Правление У Дина (ок. 1200 до н. э.)"
  },
  "Pit YH127 · Royal Archive": {
    "zh": "YH127号坑 · 商王室档案",
    "fr": "Fosse YH127 · Archives royales",
    "de": "Grube YH127 · Königsarchiv",
    "es": "Fosa YH127 · Archivo real",
    "ja": "YH127号坑・商王室書庫",
    "ru": "Яма YH127 · Царский архив"
  },
  "Wuguan & Miaopu Foundry · Anyang": {
    "zh": "安阳武官村与苗圃北地铸铜遗址",
    "fr": "Fonderies de Wuguan et Miaopu, Anyang",
    "de": "Gießereien Wuguan & Miaopu, Anyang",
    "es": "Fundiciones de Wuguan y Miaopu, Anyang",
    "ja": "安陽・武官村と苗圃北地鋳銅遺跡",
    "ru": "Литейные Угуань и Мяопу, Аньян"
  },
  "Miaopu & Xiaotun Workshops · Anyang": {
    "zh": "安阳苗圃与小屯手工业作坊",
    "fr": "Ateliers de Miaopu et Xiaotun, Anyang",
    "de": "Werkstätten Miaopu & Xiaotun, Anyang",
    "es": "Talleres de Miaopu y Xiaotun, Anyang",
    "ja": "安陽・苗圃と小屯の手工業工房",
    "ru": "Мастерские Мяопу и Сяотунь, Аньян"
  },
  "Xiaotun & Chariot Pits · Anyang": {
    "zh": "安阳小屯与车马坑",
    "fr": "Xiaotun et fosses à chars, Anyang",
    "de": "Xiaotun & Wagengruben, Anyang",
    "es": "Xiaotun y fosas de carros, Anyang",
    "ja": "安陽・小屯と車馬坑",
    "ru": "Сяотунь и колесничные ямы, Аньян"
  },
  "Xiaotun & Royal Cemetery · Anyang": {
    "zh": "安阳小屯与殷墟王陵区",
    "fr": "Xiaotun et nécropole royale, Anyang",
    "de": "Xiaotun & Königsfriedhof, Anyang",
    "es": "Xiaotun y necrópolis real, Anyang",
    "ja": "安陽・小屯と王陵区",
    "ru": "Сяотунь и царский некрополь, Аньян"
  },
  "Writing Museum & Xiaotun · Anyang": {
    "zh": "安阳中国文字博物馆与小屯",
    "fr": "Musée de l’Écriture et Xiaotun, Anyang",
    "de": "Schriftmuseum & Xiaotun, Anyang",
    "es": "Museo de la Escritura y Xiaotun, Anyang",
    "ja": "安陽・中国文字博物館と小屯",
    "ru": "Музей письменности и Сяотунь, Аньян"
  },
  "Xiaotun Core · 1928 First Excavation": {
    "zh": "安阳小屯 · 1928年殷墟首次试掘",
    "fr": "Xiaotun · Premières fouilles de 1928",
    "de": "Xiaotun · Erste Ausgrabung 1928",
    "es": "Xiaotun · Primera excavación de 1928",
    "ja": "安陽小屯・1928年最初の試掘地",
    "ru": "Сяотунь · Первые раскопки 1928 года"
  },
  "Xiaotun & Carved Bone Archive · Anyang": {
    "zh": "安阳小屯与雕花骨器遗址",
    "fr": "Xiaotun et os gravés, Anyang",
    "de": "Xiaotun & Knochenschnitzerei, Anyang",
    "es": "Xiaotun y huesos tallados, Anyang",
    "ja": "安陽・小屯と雕花骨器資料",
    "ru": "Сяотунь и резная кость, Аньян"
  },
  "Pit YH127 · Medical Archive": {
    "zh": "YH127号坑 · 殷契医学卜辞",
    "fr": "Fosse YH127 · Archives médicales",
    "de": "Grube YH127 · Medizinisches Archiv",
    "es": "Fosa YH127 · Archivo médico",
    "ja": "YH127号坑・殷契医療記録",
    "ru": "Яма YH127 · Медицинский архив"
  },
  "Wuguan & Tomb M5 · Anyang": {
    "zh": "安阳武官村与妇好墓 M5",
    "fr": "Wuguan et tombe M5, Anyang",
    "de": "Wuguan & Grab M5, Anyang",
    "es": "Wuguan y tumba M5, Anyang",
    "ja": "安陽・武官村と婦好墓M5",
    "ru": "Угуань и гробница M5, Аньян"
  }
};

export function exhibitLabel(text: string, lang: LangCode) {
  if (lang === 'en') return text;
  if (labels[text]) return labels[text][lang];
  const year = /c\. (\d+) BCE$/.exec(text)?.[1];
  if (!year) return text;
  const period = text.startsWith('Late Shang')
    ? { zh: '商代晚期', fr: 'Fin des Shang', de: 'Späte Shang', es: 'Shang tardío', ja: '殷代後期', ru: 'Поздняя Шан' }
    : { zh: '武丁时期', fr: 'Règne de Wu Ding', de: 'Zeit des Wu Ding', es: 'Reinado de Wu Ding', ja: '武丁期', ru: 'Эпоха У Дина' };
  const date = { zh: `约公元前${year}年`, fr: `vers ${year} av. J.-C.`, de: `ca. ${year} v. Chr.`, es: `hacia ${year} a. C.`, ja: `前${year}年ごろ`, ru: `ок. ${year} до н. э.` }[lang];
  return text.startsWith('c.') ? date : period[lang] + ' · ' + date;
}
