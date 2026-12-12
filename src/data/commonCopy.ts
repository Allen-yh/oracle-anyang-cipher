import { LangCode } from '../types/oracle';

export const COMMON_COPY = {
  "en": {
    "language": "Language",
    "sound": "Soundscape",
    "close": "Close",
    "searchingCities": "Searching for cities…",
    "loadingGlyphs": "Loading oracle-bone glyphs…",
    "heritage": "Yinxu heritage",
    "museumName": "Anyang Yinxu",
    "heritageNote": "Explore oracle-bone inscriptions and the Shang discoveries at Anyang.",
    "nameImagery": "Name imagery",
    "phraseImagery": "Phrase imagery"
  },
  "zh": {
    "language": "语言",
    "sound": "环境声",
    "close": "关闭",
    "searchingCities": "正在查找城市…",
    "loadingGlyphs": "正在载入甲骨字库…",
    "heritage": "殷墟文物",
    "museumName": "中国·安阳殷墟",
    "heritageNote": "从安阳殷墟的商代遗存了解甲骨文字与占卜。",
    "nameImagery": "姓名意象",
    "phraseImagery": "短语意象"
  },
  "fr": {
    "language": "Langue",
    "sound": "Ambiance sonore",
    "close": "Fermer",
    "searchingCities": "Recherche de villes…",
    "loadingGlyphs": "Chargement des graphies oraculaires…",
    "heritage": "Patrimoine de Yinxu",
    "museumName": "Yinxu, Anyang",
    "heritageNote": "Découvrez les inscriptions oraculaires et les vestiges Shang d’Anyang.",
    "nameImagery": "Images du prénom",
    "phraseImagery": "Images de la phrase"
  },
  "de": {
    "language": "Sprache",
    "sound": "Klangkulisse",
    "close": "Schließen",
    "searchingCities": "Städte werden gesucht…",
    "loadingGlyphs": "Orakelknochenzeichen werden geladen…",
    "heritage": "Kulturerbe von Yinxu",
    "museumName": "Yinxu in Anyang",
    "heritageNote": "Entdecke die Orakelknocheninschriften und Shang-Funde aus Anyang.",
    "nameImagery": "Bilder zum Namen",
    "phraseImagery": "Bilder zum Ausdruck"
  },
  "es": {
    "language": "Idioma",
    "sound": "Ambiente sonoro",
    "close": "Cerrar",
    "searchingCities": "Buscando ciudades…",
    "loadingGlyphs": "Cargando grafías oraculares…",
    "heritage": "Patrimonio de Yinxu",
    "museumName": "Yinxu, Anyang",
    "heritageNote": "Descubre las inscripciones oraculares y los hallazgos Shang de Anyang.",
    "nameImagery": "Imágenes del nombre",
    "phraseImagery": "Imágenes de la frase"
  },
  "ja": {
    "language": "言語",
    "sound": "環境音",
    "close": "閉じる",
    "searchingCities": "都市を検索中…",
    "loadingGlyphs": "甲骨文字を読み込み中…",
    "heritage": "殷墟の文化遺産",
    "museumName": "安陽・殷墟",
    "heritageNote": "安陽殷墟に残る商代の遺物から、甲骨文字と占いを学びます。",
    "nameImagery": "名前から選んだ文字",
    "phraseImagery": "語句から選んだ文字"
  },
  "ru": {
    "language": "Язык",
    "sound": "Звуковой ландшафт",
    "close": "Закрыть",
    "searchingCities": "Поиск городов…",
    "loadingGlyphs": "Загрузка знаков цзягувэнь…",
    "heritage": "Наследие Иньсюй",
    "museumName": "Иньсюй, Аньян",
    "heritageNote": "Исследуйте гадательные надписи на костях и находки династии Шан из Аньяна.",
    "nameImagery": "Образ имени",
    "phraseImagery": "Образ фразы"
  }
} satisfies Record<LangCode, Record<string, string>>;
