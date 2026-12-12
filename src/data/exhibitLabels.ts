import type { LangCode } from '../types/oracle';

const labels: Record<string, Record<Exclude<LangCode, 'en'>, string>> = {
  "Pit YH127 · Xiaotun, Anyang": {
    "zh": "安阳小屯 · YH127号坑",
    "fr": "Fosse YH127, Xiaotun, Anyang",
    "de": "Grube YH127, Xiaotun, Anyang",
    "es": "Fosa YH127, Xiaotun, Anyang",
    "ja": "安陽・小屯 YH127号坑"
  },
  "Wuguan Village · Anyang": {
    "zh": "安阳武官村",
    "fr": "Village de Wuguan, Anyang",
    "de": "Dorf Wuguan, Anyang",
    "es": "Aldea de Wuguan, Anyang",
    "ja": "安陽・武官村"
  },
  "Xiaotun Core · Anyang": {
    "zh": "安阳小屯遗址核心区",
    "fr": "Site central de Xiaotun, Anyang",
    "de": "Kernbereich von Xiaotun, Anyang",
    "es": "Núcleo de Xiaotun, Anyang",
    "ja": "安陽・小屯遺跡中心部"
  },
  "Tomb M5 of Fu Hao · Anyang": {
    "zh": "安阳妇好墓 M5",
    "fr": "Tombe M5 de Fu Hao, Anyang",
    "de": "Grab M5 der Fu Hao, Anyang",
    "es": "Tumba M5 de Fu Hao, Anyang",
    "ja": "安陽・婦好墓 M5"
  },
  "Chariot Pit · Xiaotun, Anyang": {
    "zh": "安阳小屯车马坑",
    "fr": "Fosse à chars de Xiaotun, Anyang",
    "de": "Wagengrube von Xiaotun, Anyang",
    "es": "Fosa de carros de Xiaotun, Anyang",
    "ja": "安陽・小屯車馬坑"
  },
  "Tomb of Fu Hao · Anyang": {
    "zh": "安阳妇好墓",
    "fr": "Tombe de Fu Hao, Anyang",
    "de": "Grab der Fu Hao, Anyang",
    "es": "Tumba de Fu Hao, Anyang",
    "ja": "安陽・婦好墓"
  },
  "Pit YH127 · Royal Weather Archive": {
    "zh": "YH127号坑 · 王室气象记录",
    "fr": "Fosse YH127, archives météorologiques royales",
    "de": "Grube YH127, königliches Wetterarchiv",
    "es": "Fosa YH127, archivo meteorológico real",
    "ja": "YH127号坑・王室気象記録"
  },
  "Youli City · Tangyin, Anyang": {
    "zh": "安阳汤阴羑里城",
    "fr": "Youli, Tangyin, Anyang",
    "de": "Youli, Tangyin, Anyang",
    "es": "Youli, Tangyin, Anyang",
    "ja": "安陽・湯陰羑里城"
  },
  "Xiaotun Bronze Workshop · Anyang": {
    "zh": "安阳小屯铸铜作坊",
    "fr": "Atelier de bronze de Xiaotun, Anyang",
    "de": "Bronzewerkstatt von Xiaotun, Anyang",
    "es": "Taller de bronce de Xiaotun, Anyang",
    "ja": "安陽・小屯青銅工房"
  },
  "Wenfeng Pagoda · Old City, Anyang": {
    "zh": "安阳古城文峰塔",
    "fr": "Pagode Wenfeng, vieille ville d’Anyang",
    "de": "Wenfeng-Pagode, Altstadt von Anyang",
    "es": "Pagoda Wenfeng, casco antiguo de Anyang",
    "ja": "安陽旧市街・文峰塔"
  },
  "South Xiaotun Chariot Pit · Anyang": {
    "zh": "安阳小屯南地车马坑",
    "fr": "Fosse à chars au sud de Xiaotun, Anyang",
    "de": "Wagengrube südlich von Xiaotun, Anyang",
    "es": "Fosa de carros al sur de Xiaotun, Anyang",
    "ja": "安陽・小屯南地車馬坑"
  },
  "Huayuanzhuang East Pit · Anyang": {
    "zh": "安阳花园庄东地窖穴",
    "fr": "Fosse orientale de Huayuanzhuang, Anyang",
    "de": "Östliche Grube von Huayuanzhuang, Anyang",
    "es": "Fosa oriental de Huayuanzhuang, Anyang",
    "ja": "安陽・花園荘東地の坑"
  },
  "Pit YH127 · Anyang": {
    "zh": "安阳 YH127号坑",
    "fr": "Fosse YH127, Anyang",
    "de": "Grube YH127, Anyang",
    "es": "Fosa YH127, Anyang",
    "ja": "安陽・YH127号坑"
  },
  "Xiaotun Palace Site · Anyang": {
    "zh": "安阳小屯宫殿遗址",
    "fr": "Site du palais de Xiaotun, Anyang",
    "de": "Palaststätte von Xiaotun, Anyang",
    "es": "Yacimiento del palacio de Xiaotun, Anyang",
    "ja": "安陽・小屯宮殿遺跡"
  },
  "Wuguan & Xibeigang · Anyang": {
    "zh": "安阳武官村与西北冈",
    "fr": "Wuguan et Xibeigang, Anyang",
    "de": "Wuguan und Xibeigang, Anyang",
    "es": "Wuguan y Xibeigang, Anyang",
    "ja": "安陽・武官村と西北岡"
  },
  "Xiaotun & Houjiazhuang · Anyang": {
    "zh": "安阳小屯与侯家庄",
    "fr": "Xiaotun et Houjiazhuang, Anyang",
    "de": "Xiaotun und Houjiazhuang, Anyang",
    "es": "Xiaotun y Houjiazhuang, Anyang",
    "ja": "安陽・小屯と侯家荘"
  },
  "Pit YH127 · Anyang Firing Hearths": {
    "zh": "安阳 YH127号坑与用火遗迹",
    "fr": "Fosse YH127 et foyers d’Anyang",
    "de": "Grube YH127 und Feuerstellen in Anyang",
    "es": "Fosa YH127 y hogares de Anyang",
    "ja": "安陽・YH127号坑と炉跡"
  },
  "Huan River Bank · Anyang": {
    "zh": "安阳洹河岸",
    "fr": "Rive de la Huan, Anyang",
    "de": "Ufer des Huan, Anyang",
    "es": "Orilla del Huan, Anyang",
    "ja": "安陽・洹水の岸"
  },
  "Shang Hunting Records · Anyang": {
    "zh": "安阳殷商田猎记录",
    "fr": "Archives de chasse Shang, Anyang",
    "de": "Jagdaufzeichnungen der Shang, Anyang",
    "es": "Registros de caza Shang, Anyang",
    "ja": "安陽・殷の狩猟記録"
  },
  "Yinxu Music & Bronze Chime Archive": {
    "zh": "殷墟礼乐与青铜乐器资料",
    "fr": "Archives musicales et cloches de Yinxu",
    "de": "Musikarchiv und Bronzeglocken von Yinxu",
    "es": "Archivo musical y campanas de Yinxu",
    "ja": "殷墟・音楽と青銅楽器の資料"
  },
  "Huan River Excavations · Anyang": {
    "zh": "安阳洹河流域出土",
    "fr": "Fouilles de la Huan, Anyang",
    "de": "Ausgrabungen am Huan, Anyang",
    "es": "Excavaciones del Huan, Anyang",
    "ja": "安陽・洹水流域の出土品"
  },
  "Xiaotun Footpaths · Anyang": {
    "zh": "安阳小屯古道",
    "fr": "Chemins de Xiaotun, Anyang",
    "de": "Wege von Xiaotun, Anyang",
    "es": "Senderos de Xiaotun, Anyang",
    "ja": "安陽・小屯の古道"
  },
  "Xiaotun Residential Foundations · Anyang": {
    "zh": "安阳小屯居住基址",
    "fr": "Fondations des habitations de Xiaotun, Anyang",
    "de": "Hausfundamente von Xiaotun, Anyang",
    "es": "Cimientos de viviendas de Xiaotun, Anyang",
    "ja": "安陽・小屯の住居跡"
  },
  "Huayuanzhuang & Xiaotun · Anyang": {
    "zh": "安阳花园庄与小屯",
    "fr": "Huayuanzhuang et Xiaotun, Anyang",
    "de": "Huayuanzhuang und Xiaotun, Anyang",
    "es": "Huayuanzhuang y Xiaotun, Anyang",
    "ja": "安陽・花園荘と小屯"
  },
  "Anyang Agricultural Records": {
    "zh": "安阳农事记录",
    "fr": "Archives agricoles d’Anyang",
    "de": "Landwirtschaftliche Aufzeichnungen aus Anyang",
    "es": "Registros agrícolas de Anyang",
    "ja": "安陽の農事記録"
  },
  "Xiaotun Palace-Temple Area, Yinxu": {
    "zh": "殷墟小屯宫殿宗庙区",
    "fr": "Palais et temples de Xiaotun, Yinxu",
    "de": "Palast- und Tempelbezirk Xiaotun, Yinxu",
    "es": "Palacios y templos de Xiaotun, Yinxu",
    "ja": "殷墟・小屯宮殿宗廟区"
  },
  "Pit YH127 Oracle Archive, Anyang": {
    "zh": "安阳 YH127甲骨窖穴",
    "fr": "Archives oraculaires YH127, Anyang",
    "de": "Orakelarchiv YH127, Anyang",
    "es": "Archivo oracular YH127, Anyang",
    "ja": "安陽・YH127甲骨坑"
  },
  "Tomb of Queen-General Fu Hao, Anyang": {
    "zh": "安阳妇好墓",
    "fr": "Tombe de la reine Fu Hao, Anyang",
    "de": "Grab der Königin Fu Hao, Anyang",
    "es": "Tumba de la reina Fu Hao, Anyang",
    "ja": "安陽・婦好墓"
  },
  "Huayuanzhuang East Pit (HD), Anyang": {
    "zh": "安阳花园庄东地甲骨窖穴",
    "fr": "Fosse est de Huayuanzhuang (HD), Anyang",
    "de": "Ostgrube Huayuanzhuang (HD), Anyang",
    "es": "Fosa oriental de Huayuanzhuang (HD), Anyang",
    "ja": "安陽・花園荘東地甲骨坑"
  },
  "Five Dynasties – Ming · Anyang Heritage": {
    "zh": "五代至明 · 安阳古迹",
    "fr": "Des Cinq Dynasties aux Ming, patrimoine d’Anyang",
    "de": "Fünf Dynastien bis Ming, Kulturerbe von Anyang",
    "es": "De las Cinco Dinastías a los Ming, patrimonio de Anyang",
    "ja": "五代から明・安陽の史跡"
  },
  "Shang – Today · Anyang": {
    "zh": "商代至今 · 安阳",
    "fr": "Des Shang à nos jours, Anyang",
    "de": "Von den Shang bis heute, Anyang",
    "es": "De los Shang al presente, Anyang",
    "ja": "殷代から現在・安陽"
  },
  "Late Shang (Wu Ding – Di Xin, c. 1250–1046 BCE)": {
    "zh": "商代晚期（武丁至帝辛，约公元前1250—1046年）",
    "fr": "Fin des Shang, de Wu Ding à Di Xin, vers 1250–1046 av. J.-C.",
    "de": "Späte Shang, Wu Ding bis Di Xin, ca. 1250–1046 v. Chr.",
    "es": "Shang tardío, de Wu Ding a Di Xin, hacia 1250–1046 a. C.",
    "ja": "殷代後期・武丁から帝辛（前1250～1046年ごろ）"
  },
  "King Wu Ding Period (c. 1250–1192 BCE)": {
    "zh": "武丁时期（约公元前1250—1192年）",
    "fr": "Règne de Wu Ding, vers 1250–1192 av. J.-C.",
    "de": "Zeit des Wu Ding, ca. 1250–1192 v. Chr.",
    "es": "Reinado de Wu Ding, hacia 1250–1192 a. C.",
    "ja": "武丁期（前1250～1192年ごろ）"
  },
  "Wu Ding Reign (c. 1200 BCE)": {
    "zh": "武丁在位期（约公元前1200年）",
    "fr": "Règne de Wu Ding, vers 1200 av. J.-C.",
    "de": "Zeit des Wu Ding, ca. 1200 v. Chr.",
    "es": "Reinado de Wu Ding, hacia 1200 a. C.",
    "ja": "武丁期（前1200年ごろ）"
  }
};

export function exhibitLabel(text: string, lang: LangCode) {
  if (lang === 'en') return text;
  if (labels[text]) return labels[text][lang];
  const year = /c\. (\d+) BCE$/.exec(text)?.[1];
  if (!year) return text;
  const period = text.startsWith('Late Shang')
    ? { zh: '商代晚期', fr: 'Fin des Shang', de: 'Späte Shang', es: 'Shang tardío', ja: '殷代後期' }
    : { zh: '武丁时期', fr: 'Règne de Wu Ding', de: 'Zeit des Wu Ding', es: 'Reinado de Wu Ding', ja: '武丁期' };
  const date = { zh: `约公元前${year}年`, fr: `vers ${year} av. J.-C.`, de: `ca. ${year} v. Chr.`, es: `hacia ${year} a. C.`, ja: `前${year}年ごろ` }[lang];
  return text.startsWith('c.') ? date : period[lang] + ' · ' + date;
}
