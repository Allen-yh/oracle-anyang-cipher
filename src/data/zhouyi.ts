import { HexagramInfo, LangCode, ShangIntentCategory, WeatherSnapshot } from '../types/oracle';
import { assessClassicalPassagePolarity, buildQuestionSpecificVerdict } from '../utils/divinationAnswer';
import { getGanZhiDate } from './dailyCurated';

export const TRIGRAMS: {
  id: number;
  xiantianNum: number;
  symbol: string;
  zh: string;
  element: 'Metal' | 'Fire' | 'Wood' | 'Water' | 'Earth';
  elementZh: string;
  bits: [boolean, boolean, boolean]; // [top, mid, bottom]
  names: Record<LangCode, string>;
  imagery: Record<LangCode, string>;
  plainMetaphor: Record<LangCode, string>;
}[] = [
  {
    id: 0,
    xiantianNum: 1,
    symbol: '☰',
    zh: '乾',
    element: 'Metal',
    elementZh: '金',
    bits: [true, true, true],
    names: { en: 'Heaven (Qian)', zh: '乾 · 天', fr: 'Ciel (Qian)', de: 'Himmel (Qian)', es: 'Cielo (Qian)', ja: '乾（天）', ru: 'Небо (Цянь)' },
    imagery: { en: 'sovereign clarity and ceaseless motion', zh: '刚健清明、自强不息之势', fr: 'clarté souveraine et élan infatigable', de: 'klare Führung und unermüdliche Kraft', es: 'claridad soberana e impulso incansable', ja: '剛健にして止まざる天の勢い', ru: 'ясная воля и неустанное движение' },
    plainMetaphor: { en: 'clear sky & bold leadership', zh: '晴空万里、自己带头主动推进', fr: 'ciel clair & initiative forte', de: 'klarer Himmel & Eigeninitiative', es: 'cielo despejado e iniciativa firme', ja: '澄んだ空・自ら先頭に立って動く勢い', ru: 'чистое небо и смелое лидерство' },
  },
  {
    id: 1,
    xiantianNum: 2,
    symbol: '☱',
    zh: '兑',
    element: 'Metal',
    elementZh: '金',
    bits: [false, true, true],
    names: { en: 'Lake (Dui)', zh: '兑 · 泽', fr: 'Lac (Dui)', de: 'See (Dui)', es: 'Lago (Dui)', ja: '兌（沢）', ru: 'Озеро (Дуй)' },
    imagery: { en: 'joyous exchange and open dialogue', zh: '和悦交流、润泽相通之象', fr: 'échange joyeux et dialogue ouvert', de: 'heiterer Austausch und offenes Wort', es: 'intercambio gozoso y diálogo abierto', ja: '喜びの対話と潤いの象', ru: 'радостный обмен и открытый диалог' },
    plainMetaphor: { en: 'open conversation & good vibe', zh: '坦诚聊天、心情舒畅与人脉沟通', fr: 'dialogue ouvert & bonne entente', de: 'offenes Gespräch & gute Stimmung', es: 'charla abierta y buen ánimo', ja: '率直な対話・心が通い合う良い空気', ru: 'открытый разговор и лёгкая атмосфера' },
  },
  {
    id: 2,
    xiantianNum: 3,
    symbol: '☲',
    zh: '离',
    element: 'Fire',
    elementZh: '火',
    bits: [true, false, true],
    names: { en: 'Fire (Li)', zh: '离 · 火', fr: 'Feu (Li)', de: 'Feuer (Li)', es: 'Fuego (Li)', ja: '離（火）', ru: 'Огонь (Ли)' },
    imagery: { en: 'radiant illumination and discerning vision', zh: '光明照彻、文明洞见之象', fr: 'lumière rayonnante et discernement', de: 'strahlende Einsicht und Wachheit', es: 'luz radiante y visión lúcida', ja: '明晰なる光と洞察の象', ru: 'яркий свет и проницательный взгляд' },
    plainMetaphor: { en: 'spotlight, clarity & visibility', zh: '聚光灯亮起、把事情看清说明白', fr: 'pleine lumière & clarté', de: 'Scheinwerferlicht & Klarheit', es: 'luz clara y visibilidad', ja: '光が当たり物事がはっきり見える状態', ru: 'ясность, свет софитов и точное понимание' },
  },
  {
    id: 3,
    xiantianNum: 4,
    symbol: '☳',
    zh: '震',
    element: 'Wood',
    elementZh: '木',
    bits: [false, false, true],
    names: { en: 'Thunder (Zhen)', zh: '震 · 雷', fr: 'Tonnerre (Zhen)', de: 'Donner (Zhen)', es: 'Trueno (Zhen)', ja: '震（雷）', ru: 'Гром (Чжэнь)' },
    imagery: { en: 'decisive awakening and spring momentum', zh: '雷动惊蛰、奋发破局之机', fr: 'éveil décisif et élan printanier', de: 'entschlossener Aufbruch und Schwung', es: 'despertar decisivo e impulso vivo', ja: '万物を震わせる決断と始動の気', ru: 'решительное пробуждение и весенний импульс' },
    plainMetaphor: { en: 'a sudden wake-up call or quick start', zh: '突然动起来、一声惊雷打破僵局', fr: 'déclic soudain & nouveau départ', de: 'plötzlicher Impuls & schneller Start', es: 'impulso repentino y arranque rápido', ja: '停滞を破る突然のきっかけ・行動開始', ru: 'резкий импульс и быстрый старт' },
  },
  {
    id: 4,
    xiantianNum: 5,
    symbol: '☴',
    zh: '巽',
    element: 'Wood',
    elementZh: '木',
    bits: [true, true, false],
    names: { en: 'Wind (Xun)', zh: '巽 · 風', fr: 'Vent (Xun)', de: 'Wind (Xun)', es: 'Viento (Xun)', ja: '巽（風）', ru: 'Ветер (Сюнь)' },
    imagery: { en: 'gentle persistence penetrating everywhere', zh: '如风入微、顺势浸润之力', fr: 'douce persévérance qui pénètre tout', de: 'sanfte Beharrlichkeit, die alles durchdringt', es: 'persistencia serena que todo lo alcanza', ja: '隅々まで静かに行き渡る柔らかな力', ru: 'мягкая настойчивость, проникающая всюду' },
    plainMetaphor: { en: 'steady breeze & gradual persuasion', zh: '像风一样慢慢渗透、灵活顺势而为', fr: 'brise régulière & persuasion douce', de: 'stetiger Wind & sanfte Anpassung', es: 'brisa constante y avance gradual', ja: '風のように無理なくじわじわ浸透する力', ru: 'ровный ветер и плавное продвижение' },
  },
  {
    id: 5,
    xiantianNum: 6,
    symbol: '☵',
    zh: '坎',
    element: 'Water',
    elementZh: '水',
    bits: [false, true, false],
    names: { en: 'Water (Kan)', zh: '坎 · 水', fr: 'Eau (Kan)', de: 'Wasser (Kan)', es: 'Agua (Kan)', ja: '坎（水）', ru: 'Вода (Кань)' },
    imagery: { en: 'deep currents flowing steadily through gorges', zh: '行险不失其信、深流穿峡之象', fr: 'courants profonds traversant les gorges', de: 'tiefe Strömung durch enge Schluchten', es: 'corriente honda que cruza el desfiladero', ja: '深い谷を誠実に流れ抜ける水の象', ru: 'глубокие воды, уверенно проходящие ущелье' },
    plainMetaphor: { en: 'tricky waters that reward calm', zh: '路面有点坎坷深水，但稳住心态就能穿过去', fr: 'passage délicat exigeant du calme', de: 'tiefes Wasser, das Ruhe erfordert', es: 'aguas profundas que piden calma', ja: '少し険しい流れだが落ち着けば抜けられる', ru: 'сложный участок, где выручает хладнокровие' },
  },
  {
    id: 6,
    xiantianNum: 7,
    symbol: '☶',
    zh: '艮',
    element: 'Earth',
    elementZh: '土',
    bits: [true, false, false],
    names: { en: 'Mountain (Gen)', zh: '艮 · 山', fr: 'Montagne (Gen)', de: 'Berg (Gen)', es: 'Montaña (Gen)', ja: '艮（山）', ru: 'Гора (Гэнь)' },
    imagery: { en: 'unshakable stillness and knowing when to pause', zh: '笃实止定、知止而后安之象', fr: 'immobilité sereine et art de la pause', de: 'unerschütterliche Ruhe und Maßhalten', es: 'quietud firme y sabiduría al detenerse', ja: '揺るがぬ静寂と止まるべき時の知恵', ru: 'непоколебимый покой и умение вовремя остановиться' },
    plainMetaphor: { en: 'a pause button / solid rock', zh: '先踩一下刹车、稳如泰山不乱动', fr: 'bouton pause & ancrage solide', de: 'ein klares Stoppschild & Ruhe', es: 'pausa firme y estabilidad', ja: 'いったん立ち止まり動かない堅実さ', ru: 'вовремя нажатая пауза и твёрдая опора' },
  },
  {
    id: 7,
    xiantianNum: 8,
    symbol: '☷',
    zh: '坤',
    element: 'Earth',
    elementZh: '土',
    bits: [false, false, false],
    names: { en: 'Earth (Kun)', zh: '坤 · 地', fr: 'Terre (Kun)', de: 'Erde (Kun)', es: 'Tierra (Kun)', ja: '坤（地）', ru: 'Земля (Кунь)' },
    imagery: { en: 'receptive soil nurturing quiet abundance', zh: '厚德载物、包容孕育之象', fr: 'terre féconde portant toute croissance', de: 'empfangender Boden voll stiller Fülle', es: 'tierra fértil que sostiene todo brote', ja: 'すべてを受け容れ育む大地の象', ru: 'плодородная почва, питающая тихое изобилие' },
    plainMetaphor: { en: 'fertile ground & team support', zh: '踏实打底、配合团队与耐心耕耘', fr: 'terrain fertile & soutien patient', de: 'fruchtbarer Boden & Teamgeist', es: 'tierra fértil y apoyo paciente', ja: '焦らず土台を固め周囲と協調する姿勢', ru: 'надёжный фундамент и опора на команду' },
  },
];

// [upper, lower, number, zh, pinyin, en, fr, de, es, ja, judgmentZh, polarity]
// polarity: 'auspicious' | 'balanced' | 'cautious'
const HEXAGRAM_RAW: [number, number, number, string, string, string, string, string, string, string, string, 'auspicious' | 'balanced' | 'cautious'][] = [
  [0, 0, 1, '乾为天', 'Qián', 'The Creative', 'Le Créateur', 'Das Schöpferische', 'Lo Creativo', '乾為天', '元亨利贞。天行健，君子以自强不息。', 'auspicious'],
  [7, 7, 2, '坤为地', 'Kūn', 'The Receptive', 'Le Réceptif', 'Das Empfangende', 'Lo Receptivo', '坤為地', '元亨，利牝马之贞。厚德载物。', 'auspicious'],
  [5, 3, 3, '水雷屯', 'Zhūn', 'Sprouting Difficulty', 'L’Éclosion Difficile', 'Anfangsschwierigkeit', 'Dificultad Inicial', '水雷屯', '元亨利贞，勿用有攸往，利建侯。', 'balanced'],
  [6, 5, 4, '山水蒙', 'Méng', 'Youthful Inquiry', 'L’Inexpérience', 'Jugendtorheit', 'Ignorancia Juvenil', '山水蒙', '亨。匪我求童蒙，童蒙求我。', 'balanced'],
  [5, 0, 5, '水天需', 'Xū', 'Patient Waiting', 'L’Attente Confiante', 'Das Warten', 'La Espera', '水天需', '有孚，光亨，贞吉。利涉大川。', 'auspicious'],
  [0, 5, 6, '天水讼', 'Sòng', 'Conflict & Counsel', 'Le Conflit', 'Der Streit', 'El Conflicto', '天水訟', '有孚窒，惕中吉，终凶。', 'cautious'],
  [7, 5, 7, '地水师', 'Shī', 'Disciplined Force', 'L’Armée', 'Das Heer', 'El Ejército', '地水師', '贞，丈人吉，无咎。', 'balanced'],
  [5, 7, 8, '水地比', 'Bǐ', 'Holding Together', 'L’Union', 'Das Zusammenhalten', 'La Solidaridad', '水地比', '吉。原筮元永贞，无咎。', 'auspicious'],
  [4, 0, 9, '风天小畜', 'Xiǎo Xù', 'Dense Clouds Gather', 'Petit Apprivoisement', 'Kleine Zähmung', 'Pequeña Acumulación', '風天小畜', '亨。密云不雨，自我西郊。', 'balanced'],
  [0, 1, 10, '天泽履', 'Lǚ', 'Mindful Treading', 'La Marche Prudente', 'Das Auftreten', 'El Pisar con Cautela', '天沢履', '履虎尾，不咥人，亨。', 'balanced'],
  [7, 0, 11, '地天泰', 'Tài', 'Great Harmony', 'La Paix Harmonieuse', 'Der Friede', 'La Paz', '地天泰', '小往大来，吉亨。天地交而万物通。', 'auspicious'],
  [0, 7, 12, '天地否', 'Pǐ', 'Stillness & Standstill', 'La Stagnation', 'Die Stockung', 'El Estancamiento', '天地否', '否之匪人，不利君子贞。', 'cautious'],
  [0, 2, 13, '天火同人', 'Tóng Rén', 'Fellowship', 'La Communauté', 'Gemeinschaft', 'Comunidad', '天火同人', '同人于野，亨。利涉大川。', 'auspicious'],
  [2, 0, 14, '火天大有', 'Dà Yǒu', 'Great Abundance', 'Le Grand Avoir', 'Großer Besitz', 'Gran Posesión', '火天大有', '元亨。火在天上，顺天休命。', 'auspicious'],
  [7, 6, 15, '地山谦', 'Qiān', 'Modesty', 'La Modestie', 'Die Bescheidenheit', 'La Modestia', '地山謙', '亨，君子有终。山在地下，裒多益寡。', 'auspicious'],
  [3, 7, 16, '雷地豫', 'Yù', 'Resonant Enthusiasm', 'L’Enthousiasme', 'Die Begeisterung', 'El Entusiasmo', '雷地豫', '利建侯行师。雷出地奋。', 'auspicious'],
  [1, 3, 17, '泽雷随', 'Suí', 'Following the Tide', 'La Suite', 'Die Nachfolge', 'El Seguir', '沢雷随', '元亨利贞，无咎。', 'balanced'],
  [6, 4, 18, '山风蛊', 'Gǔ', 'Mending Roots', 'La Réparation', 'Arbeit am Verdorbenen', 'Reparar lo Dañado', '山風蠱', '元亨，利涉大川。先甲三日，后甲三日。', 'cautious'],
  [7, 1, 19, '地泽临', 'Lín', 'Warm Approach', 'L’Approche', 'Die Annäherung', 'El Acercamiento', '地沢臨', '元亨利贞。至于八月有凶。', 'auspicious'],
  [4, 7, 20, '风地观', 'Guān', 'Contemplation', 'La Contemplation', 'Die Betrachtung', 'La Contemplación', '風地観', '盥而不荐，有孚颙若。', 'balanced'],
  [2, 3, 21, '火雷噬嗑', 'Shì Kè', 'Decisive Clarity', 'Mordre au Travers', 'Das Durchbeißen', 'Morder y Unir', '火雷噬嗑', '亨。利用狱。', 'balanced'],
  [6, 2, 22, '山火贲', 'Bì', 'Grace & Form', 'La Grâce', 'Die Anmut', 'La Gracia', '山火賁', '亨。小利有攸往。', 'balanced'],
  [6, 7, 23, '山地剥', 'Bō', 'Shedding Excess', 'L’Érosion', 'Die Zersplitterung', 'El Despojo', '山地剥', '不利有攸往。顺而止之。', 'cautious'],
  [7, 3, 24, '地雷复', 'Fù', 'Return of Light', 'Le Retour', 'Die Wiederkehr', 'El Retorno', '地雷復', '亨。出入无疾，朋来无咎。七日来复。', 'auspicious'],
  [0, 3, 25, '天雷无妄', 'Wú Wàng', 'Sincere Integrity', 'L’Innocence', 'Die Unschuld', 'La Inocencia', '天雷无妄', '元亨利贞。其匪正有眚。', 'balanced'],
  [6, 0, 26, '山天大畜', 'Dà Xù', 'Deep Accumulation', 'Grand Apprivoisement', 'Große Zähmung', 'Gran Acumulación', '山天大畜', '利贞，不家食吉，利涉大川。', 'auspicious'],
  [6, 3, 27, '山雷颐', 'Yí', 'Nourishment', 'La Nourriture', 'Die Ernährung', 'La Nutrición', '山雷頤', '贞吉。观颐，自求口实。', 'balanced'],
  [1, 4, 28, '泽风大过', 'Dà Guò', 'Critical Weight', 'La Prépondérance', 'Übergewicht des Großen', 'Exceso Crítico', '沢風大過', '栋桡，利有攸往，亨。', 'cautious'],
  [5, 5, 29, '坎为水', 'Kǎn', 'The Abysmal Stream', 'L’Eau Insondable', 'Das Abgründige', 'Lo Abismal', '坎為水', '习坎，有孚，维心亨，行有尚。', 'cautious'],
  [2, 2, 30, '离为火', 'Lí', 'Double Radiance', 'Le Feu Rayonnant', 'Das Haftende', 'Lo Adherente', '離為火', '利贞，亨。畜牝牛，吉。', 'auspicious'],
  [1, 6, 31, '泽山咸', 'Xián', 'Silent Resonance', 'L’Influence', 'Die Einwirkung', 'La Influencia', '沢山咸', '亨，利贞，取女吉。', 'auspicious'],
  [3, 4, 32, '雷风恒', 'Héng', 'Enduring Rhythm', 'La Durée', 'Die Dauer', 'La Duración', '雷風恒', '亨，无咎，利贞，利有攸往。', 'auspicious'],
  [0, 6, 33, '天山遁', 'Dùn', 'Wise Retreat', 'La Retraite', 'Der Rückzug', 'La Retirada', '天山遯', '亨，小利贞。', 'cautious'],
  [3, 0, 34, '雷天大壮', 'Dà Zhuàng', 'Great Vigor', 'La Grande Puissance', 'Des Großen Macht', 'El Gran Poder', '雷天大壮', '利贞。雷在天上，非礼弗履。', 'auspicious'],
  [2, 7, 35, '火地晋', 'Jìn', 'Sunrise Progress', 'Le Progrès', 'Der Fortschritt', 'El Progreso', '火地晋', '康侯用锡马蕃庶，昼日三接。', 'auspicious'],
  [7, 2, 36, '地火明夷', 'Míng Yí', 'Sheltered Flame', 'L’Obscurcissement', 'Verfinsterung des Lichts', 'Oscurecimiento de la Luz', '地火明夷', '利艰贞。明入地中，内文明而外柔顺。', 'cautious'],
  [4, 2, 37, '风火家人', 'Jiā Rén', 'Hearth & Kin', 'Le Clan Familial', 'Die Sippe', 'La Familia', '風火家人', '利女贞。风自火出。', 'auspicious'],
  [2, 1, 38, '火泽睽', 'Kuí', 'Divergent Paths', 'L’Opposition', 'Der Gegensatz', 'La Divergencia', '火沢睽', '小事吉。天地睽而其事同也。', 'balanced'],
  [5, 6, 39, '水山蹇', 'Jiǎn', 'Steep Waters', 'L’Obstacle', 'Das Hemmnis', 'El Obstáculo', '水山蹇', '利西南，不利东北。利见大人。', 'cautious'],
  [3, 5, 40, '雷水解', 'Jiě', 'Release & Relief', 'La Libération', 'Die Befreiung', 'La Liberación', '雷水解', '利西南，无所往，其来复吉。', 'auspicious'],
  [6, 1, 41, '山泽损', 'Sǔn', 'Distilling Essentials', 'La Diminution', 'Die Minderung', 'La Disminución', '山沢損', '有孚，元吉，无咎。曷之用，二簋可用享。', 'balanced'],
  [4, 3, 42, '风雷益', 'Yì', 'Overflowing Increase', 'L’Augmentation', 'Die Mehrung', 'El Aumento', '風雷益', '利有攸往，利涉大川。', 'auspicious'],
  [1, 0, 43, '泽天夬', 'Guài', 'Breakthrough', 'La Percée', 'Der Durchbruch', 'El Desbordamiento', '沢天夬', '扬于王庭，孚号，有厉。', 'balanced'],
  [0, 4, 44, '天风姤', 'Gòu', 'Sudden Encounter', 'La Rencontre', 'Das Entgegenkommen', 'El Encuentro', '天風姤', '女壮，勿用取女。天地相遇，品物咸章。', 'cautious'],
  [1, 7, 45, '泽地萃', 'Cuì', 'Sacred Gathering', 'Le Rassemblement', 'Die Sammlung', 'La Reunión', '沢地萃', '亨。王假有庙，利见大人。', 'auspicious'],
  [7, 4, 46, '地风升', 'Shēng', 'Steady Ascent', 'L’Ascension', 'Das Empordringen', 'El Ascenso', '地風升', '元亨，用见大人，勿恤，南征吉。', 'auspicious'],
  [1, 5, 47, '泽水困', 'Kùn', 'Trial in Still Water', 'L’Épuisement', 'Die Bedrängnis', 'La Adversidad', '沢水困', '亨，贞，大人吉，无咎。有言不信。', 'cautious'],
  [5, 4, 48, '水风井', 'Jǐng', 'The Timeless Well', 'Le Puits', 'Der Brunnen', 'El Pozo', '水風井', '改邑不改井，无丧无得。', 'balanced'],
  [1, 2, 49, '泽火革', 'Gé', 'Molten Renewal', 'La Révolution', 'Die Umwälzung', 'La Renovación', '沢火革', '巳日乃孚，元亨利贞，悔亡。', 'auspicious'],
  [2, 4, 50, '火风鼎', 'Dǐng', 'The Sacred Cauldron', 'Le Chaudron', 'Der Tiegel', 'El Caldero', '火風鼎', '元吉，亨。木上有火，正位凝命。', 'auspicious'],
  [3, 3, 51, '震为雷', 'Zhèn', 'Startling Thunder', 'Le Tonnerre', 'Das Erregende', 'El Trueno', '震為雷', '亨。震来虩虩，笑言哑哑。', 'balanced'],
  [6, 6, 52, '艮为山', 'Gèn', 'Stillness of Peaks', 'L’Immobilisation', 'Das Stillehalten', 'El Aquietamiento', '艮為山', '艮其背，不获其身，行其庭，不见其人。', 'balanced'],
  [4, 6, 53, '风山渐', 'Jiàn', 'Gradual Progress', 'Le Progrès Graduel', 'Die Entwicklung', 'El Progreso Gradual', '風山漸', '女归吉，利贞。鸿渐于磐。', 'auspicious'],
  [3, 1, 54, '雷泽归妹', 'Guī Mèi', 'Subtle Alignment', 'La Jeune Épousée', 'Das heiratende Mädchen', 'La Desposada', '雷沢帰妹', '征凶，无攸利。', 'cautious'],
  [3, 2, 55, '雷火丰', 'Fēng', 'Zenith Abundance', 'L’Abondance', 'Die Fülle', 'La Plenitud', '雷火豊', '亨，王假之，勿忧，宜日中。', 'auspicious'],
  [2, 6, 56, '火山旅', 'Lǚ', 'The Wanderer', 'Le Voyageur', 'Der Wanderer', 'El Viajero', '火山旅', '小亨，旅贞吉。', 'balanced'],
  [4, 4, 57, '巽为风', 'Xùn', 'Gentle Wind', 'Le Vent Doux', 'Das Sanfte', 'Lo Suave', '巽為風', '小亨，利有攸往，利见大人。', 'balanced'],
  [1, 1, 58, '兑为泽', 'Duì', 'Joyous Lakes', 'Le Lac Joyeux', 'Das Heitere', 'Lo Sereno', '兌為沢', '亨，利贞。丽泽兑，君子以朋友讲习。', 'auspicious'],
  [4, 5, 59, '风水涣', 'Huàn', 'Dissolving Mist', 'La Dissolution', 'Die Auflösung', 'La Dispersión', '風水渙', '亨。王假有庙，利涉大川，利贞。', 'auspicious'],
  [5, 1, 60, '水泽节', 'Jié', 'Measured Rhythm', 'La Limitation', 'Die Beschränkung', 'La Medida', '水沢節', '亨。苦节不可贞。', 'balanced'],
  [4, 1, 61, '风泽中孚', 'Zhōng Fú', 'Inner Truth', 'La Vérité Intérieure', 'Innere Wahrheit', 'Verdad Interior', '風沢中孚', '豚鱼吉，利涉大川，利贞。', 'auspicious'],
  [3, 6, 62, '雷山小过', 'Xiǎo Guò', 'Care in Small Things', 'Les Petites Choses', 'Des Kleinen Übergewicht', 'Pequeño Exceso', '雷山小過', '亨，利贞，可小事，不可大事。', 'balanced'],
  [5, 2, 63, '水火既济', 'Jì Jì', 'Already Accomplished', 'Après l’Accomplissement', 'Nach der Vollendung', 'Tras la Consumación', '水火既済', '亨，小利贞，初吉终乱。', 'balanced'],
  [2, 5, 64, '火水未济', 'Wèi Jì', 'Before Completion', 'Avant l’Accomplissement', 'Vor der Vollendung', 'Antes de la Consumación', '火水未済', '亨，小狐汔济，濡其尾，无攸利。', 'balanced'],
];

const RU_HEXAGRAM_TITLES: readonly string[] = [
  'Творчество', 'Исполнение', 'Начальная трудность', 'Юношеское неведение',
  'Выжидание', 'Тяжба', 'Войско', 'Единение',
  'Малое воспитание', 'Наступление', 'Великий расцвет', 'Упадок',
  'Единомышленники', 'Великое обладание', 'Скромность', 'Воодушевление',
  'Следование', 'Исправление порчи', 'Приближение', 'Созерцание',
  'Стиснутые зубы', 'Убранство', 'Разрушение', 'Возвращение света',
  'Искренность', 'Великое накопление', 'Питание', 'Перегруз великого',
  'Погружение в воды', 'Сияние огня', 'Тихий отклик', 'Постоянство',
  'Отступление', 'Великая мощь', 'Восход', 'Поражение света',
  'Семья', 'Разлад', 'Препятствие', 'Разрешение',
  'Убыль', 'Приумножение', 'Прорыв', 'Неожиданная встреча',
  'Собрание', 'Подъём', 'Истощение', 'Колодец',
  'Смена', 'Священный треножник', 'Гром', 'Сосредоточенность',
  'Постепенность', 'Невеста', 'Изобилие', 'Странник',
  'Мягкое проникновение', 'Радость озера', 'Рассеяние', 'Мера и ритм',
  'Внутренняя правда', 'Перебор малого', 'Уже завершено', 'Ещё не завершено',
];

const POLARITY_TEXT: Record<'auspicious' | 'balanced' | 'cautious', Record<LangCode, string>> = {
  auspicious: {
    en: 'The hexagram carries an open, ascending current. Momentum favors clear action anchored in sincerity—step forward while keeping gratitude and poise.',
    zh: '此卦整体呈升腾通达之象，时势助推正念而行。宜秉持赤诚稳步推进，戒骄戒躁则功成可期。',
    fr: 'L’hexagramme porte un courant ouvert et ascendant. L’élan soutient l’action sincère et structurée : avancez avec clarté et gratitude.',
    de: 'Das Hexagramm trägt eine offene, aufsteigende Kraft. Klarheit und Aufrichtigkeit finden Rückenwind — schreite besonnen voran.',
    es: 'El hexagrama porta una corriente abierta y ascendente. El momento favorece la acción firme y sincera: avanza con serenidad.',
    ja: '上昇し開かれた気運を帯びた卦。誠実さと澄んだ志をもって一歩踏み出せば、道は自然と開けてゆく。',
    ru: 'Гексаграмма несёт открытый восходящий поток. Сейчас благоприятны ясные и искренние шаги — двигайтесь вперёд спокойно и достойно.',
  },
  balanced: {
    en: 'Heaven and earth stand in delicate equilibrium. Neither force nor passivity serves best—observe subtle shifts, refine details, and act at the ripe beat.',
    zh: '此卦呈阴阳相济、动静平衡之象。不宜急功近利，亦不必画地自限；宜审视细微流变，修整羽翼，待合拍之时果断落子。',
    fr: 'Les forces sont en équilibre délicat. Ni précipitation ni inertie : observez les signaux subtils, peaufinez vos préparatifs et agissez à l’heure juste.',
    de: 'Die Kräfte stehen im feinen Gleichgewicht. Weder Hast noch Starre helfen jetzt — beobachte feine Zeichen und handle im rechten Takt.',
    es: 'Las fuerzas guardan un equilibrio sutil. Evita tanto la prisa como la inacción: observa los detalles y actúa en el compás justo.',
    ja: '陰陽が均衡を保つ静かな巡り。焦りも停滞も避け、細部の兆しを見極めながら機の熟すのを待つのが吉。',
    ru: 'Силы находятся в тонком равновесии. Ни спешка, ни бездействие сейчас не помогают — замечайте детали и действуйте в нужный такт.',
  },
  cautious: {
    en: 'Friction or hidden currents call for quiet restraint. Conserve your energy, mend overlooked roots, and let foggy waters settle before major crossings.',
    zh: '此卦提示外有阻滞或暗流未平。此时最忌盲目冒进，当收敛锋芒、固本培元、修补疏漏，待云雾散尽自能涉大川。',
    fr: 'Des courants contraires appellent à la retenue lucide. Préservez votre énergie, consolidez vos racines et laissez l’eau trouble s’éclaircir avant de trancher.',
    de: 'Gegenströmungen raten zu kluger Zurückhaltung. Bewahre deine Kraft, prüfe verborgene Wurzeln und lass trübe Wasser erst klären.',
    es: 'Corrientes ocultas aconsejan prudencia serena. Reserva tu energía, repara raíces olvidadas y deja asentar las aguas antes del gran paso.',
    ja: '慎重な自制を促す巡り。今は無理に川を渡らず、内なる力を蓄え足元を整えることで後の好転を招く。',
    ru: 'Скрытые течения советуют сдержанность. Поберегите силы, укрепите тылы и дайте мутной воде отстояться перед крупным шагом.',
  },
};

const MOVING_LINE_TEXT: Record<number, Record<LangCode, string>> = {
  1: {
    en: 'Line 1 (Inception): The energy is still a hidden sprout beneath the soil. Prepare quietly without premature announcements.',
    zh: '初爻动（萌动之始）：事机尚在土下萌芽，宜暗自蓄力、打磨根基，切忌过早张扬。',
    fr: 'Trait 1 (Éclosion) : L’énergie germe encore sous terre. Préparez en silence avant d’annoncer.',
    de: 'Linie 1 (Keim) : Die Kraft ruht noch unter der Erde. Bereite still vor, statt vorschnell zu verkünden.',
    es: 'Línea 1 (Brote) : La energía aún germina bajo tierra. Prepara en silencio antes de exponerte.',
    ja: '初爻動（萌芽）：まだ土の下で芽吹く段階。表に出すより静かに基盤を整える時。',
    ru: 'Черта 1 (Зарождение): Сила ещё скрыта под землёй. Готовьтесь тихо, не спешите с громкими заявлениями.',
  },
  2: {
    en: 'Line 2 (Center of Hearth): Solid inner alignment attracts trustworthy allies. Tend to daily craft and close relationships.',
    zh: '二爻动（中正守内）：立身中正自会感召良师益友。专注手边实务与至亲之人，根稳则枝茂。',
    fr: 'Trait 2 (Cœur stable) : Votre droiture attire des alliés fiables. Soignez l’essentiel quotidien.',
    de: 'Linie 2 (Innere Mitte) : Verlässliche Haltung zieht treue Gefährten an. Pflege das Naheliegende.',
    es: 'Línea 2 (Centro firme) : La rectitud interior atrae aliados leales. Cuida tu labor cotidiana.',
    ja: '二爻動（中正）：内なる誠実さが良き協力者を呼び寄せる。日々の営みを丁寧に。',
    ru: 'Черта 2 (Внутренний очаг): Устойчивость притягивает надёжных союзников. Займитесь главным делом и близкими.',
  },
  3: {
    en: 'Line 3 (Threshold of Crossing): Tension peaks between inner doubt and outer demand. Stay vigilant, honor ethics, and avoid stubborn pride.',
    zh: '三爻动（进退之关）：正处内外承压的过渡关口。唯有谨言慎行、守正不阿，方能化险为夷。',
    fr: 'Trait 3 (Seuil critique) : Tension entre doute et action. Restez vigilant et sans orgueil.',
    de: 'Linie 3 (Schwelle) : Übergang voller Spannung. Bleibe wachsam, ehrlich und frei von Starrsinn.',
    es: 'Línea 3 (Umbral) : Punto de transición exigente. Mantén la ética y evita la terquedad.',
    ja: '三爻動（転換点）：内と外の板挟みになりやすい境目。謙虚さと誠実さが難所を越える鍵。',
    ru: 'Черта 3 (Порог): Переходный момент между сомнением и действием. Будьте внимательны и избегайте упрямства.',
  },
  4: {
    en: 'Line 4 (Near the Throne): A doorway opens to wider influence. Move with humility, listen carefully, and verify every detail.',
    zh: '四爻动（近君承命）：将步入更广阔的舞台或关键抉择。谨记慎始敬终、多听良言，细查每处契约。',
    fr: 'Trait 4 (Proche du Sommet) : Une porte s’ouvre. Avancez avec humilité et vérifiez chaque détail.',
    de: 'Linie 4 (Vor dem Tor) : Neue Verantwortung winkt. Handle bescheiden und prüfe jedes Detail.',
    es: 'Línea 4 (Ante la Puerta) : Se abre mayor alcance. Avanza con humildad y rigor.',
    ja: '四爻動（飛躍前夜）：新たな舞台への扉が開く時。謙虚に耳を傾け細部を確認せよ。',
    ru: 'Черта 4 (У порога решений): Открывается более широкий масштаб. Действуйте скромно и проверяйте детали.',
  },
  5: {
    en: 'Line 5 (Sovereign Seat): The apex of alignment and leadership. Decide cleanly, share credit generously, and uphold fairness.',
    zh: '五爻动（尊位中正）：全卦至正至旺之位！格局已成，宜果决担当、惠及众人，主事者大吉。',
    fr: 'Trait 5 (Siège Souverain) : Sommet d’harmonie et d’autorité juste. Décidez avec générosité.',
    de: 'Linie 5 (Souveräne Mitte) : Höhepunkt klarer Führung. Entscheide mutig und teile den Erfolg.',
    es: 'Línea 5 (Trono Central) : Cima de lucidez y liderazgo justo. Decide con visión amplia.',
    ja: '五爻動（君位）：最も調和と統率力が高まる頂点。公正かつ大胆な決断が実を結ぶ。',
    ru: 'Черта 5 (Вершина равновесия): Момент ясной ответственности. Решайте смело, справедливо и щедро.',
  },
  6: {
    en: 'Line 6 (Culmination): The cycle nears completion and prepares to turn anew. Know when to let go, harvest wisdom, and stay unattached.',
    zh: '上爻动（物极将返）：一轮周期行至终点并孕育新变。盛极当知退让留白，收束成果而不贪恋执着。',
    fr: 'Trait 6 (Accomplissement) : Le cycle s’achève pour renaître. Sachez lâcher prise avec sagesse.',
    de: 'Linie 6 (Vollendung) : Ein Zyklus schließt sich. Ernte die Weisheit und löse dich rechtzeitig.',
    es: 'Línea 6 (Culminación) : El ciclo cierra para renovarse. Cosecha lo aprendido y suelta el apego.',
    ja: '上爻動（極点）：一つの周期が満ち、次の変化へ向かう。執着を手放し知恵を納める時。',
    ru: 'Черта 6 (Завершение): Цикл подходит к концу перед новым витком. Соберите опыт и вовремя отпустите лишнее.',
  },
};

const TOPIC_GUIDANCE: Record<Exclude<ShangIntentCategory, 'rain'>, Record<'auspicious' | 'balanced' | 'cautious', Record<LangCode, string>>> = {
  travel: {
    auspicious: {
      en: 'For journeys: auspicious departure and smooth passage ("出入亡灾"). Roads open clearly and distant meetings bring welcome.',
      zh: '可以先把行程排起来。把交通、住宿和碰面的时间发给同行的人确认。',
      fr: 'Voyage : départ auspicieux sans encombre (« 出入亡灾 »). Routes ouvertes et accueil chaleureux.',
      de: 'Reise : Glücklicher Aufbruch und sichere Heimkehr. Wege öffnen sich freundlich.',
      es: 'Viaje : Partida auspiciosa y regreso sereno. Los caminos se abren con claridad.',
      ja: '【旅・外出】「出入亡災」の吉兆。道は開けており、旅先での出会いや便りにも恵まれる。',
      ru: 'Дорога: счастливый выезд без помех («出入亡灾»). Путь открыт, а встречи обещают быть тёплыми.',
    },
    balanced: {
      en: 'For journeys: safe passage overall, though schedules may shift slightly. Double-check routes, documents, and departure timing.',
      zh: '出发前核对车次和证件。换乘时间留宽一点，再备一条路线。',
      fr: 'Voyage : trajet sûr dans l’ensemble ; revérifiez horaires et documents avant de partir.',
      de: 'Reise : Insgesamt sicher, doch überprüfe Tickets, Zeiten und Alternativrouten sorgfältig.',
      es: 'Viaje : Travesía segura, aunque conviene revisar horarios y reservas con antelación.',
      ja: '【旅・外出】概ね無事だが、時刻の揺らぎに注意。切符・書類・経路の再確認が安全を約束する。',
      ru: 'Дорога: путь в целом благополучный, но расписание может сдвинуться — проверьте билеты и документы заранее.',
    },
    cautious: {
      en: 'For journeys: resist rushing onto uncertain roads. If departure isn’t urgent, postpone slightly or travel with trusted company.',
      zh: '先弄清哪一段最容易耽误。时间紧就提前准备改签或换路线的办法。',
      fr: 'Voyage : évitez la précipitation sur routes incertaines ; reportez ou voyagez accompagné.',
      de: 'Reise : Überstürze nichts ; wenn möglich verschieben oder in verlässlicher Begleitung reisen.',
      es: 'Viaje : Evita prisas en rutas inciertas ; si puedes, pospón o viaja acompañado.',
      ja: '【旅・外出】道中の滞りに警戒。急用でなければ日程をずらすか、信頼できる同行者と進むのが無難。',
      ru: 'Дорога: не торопитесь в неясный путь. Если выезд не срочный, лучше сдвинуть время или иметь запасной маршрут.',
    },
  },
  career: {
    auspicious: {
      en: 'For work & decisions: strong wind beneath your sails. Pitch bold proposals, sign clear agreements, and lead with calm confidence.',
      zh: '先做一件能让你更有把握的事。比如找人模拟一次面试，或把方案给相关的人看一遍。',
      fr: 'Carrière & choix : vent favorable. Présentez vos idées, scellez vos accords avec assurance.',
      de: 'Beruf & Entscheidung : Starker Rückenwind. Bringe mutige Ideen vor und führe besonnen.',
      es: 'Trabajo y decisión : Viento a favor. Presenta propuestas claras y lidera con serenidad.',
      ja: '【仕事・決断】追い風が吹く好機。温めていた企画の提案や合意形成、主導的な一歩が実を結ぶ。',
      ru: 'Дела и выбор: попутный ветер. Смело предлагайте идеи, фиксируйте ясные договорённости и ведите спокойно.',
    },
    balanced: {
      en: 'For work & decisions: refine strategy before committing full resources. Seek one candid mentor’s perspective before final sign-off.',
      zh: '把最没把握的一点列出来，先做一次小范围尝试，再听一位有经验的人怎么说。',
      fr: 'Carrière & choix : testez par petites étapes et consultez un mentor avisé avant de trancher.',
      de: 'Beruf & Entscheidung : Erst im Kleinen prüfen und einen klugen Rat einholen, bevor du entscheidest.',
      es: 'Trabajo y decisión : Valida en pequeño y busca consejo experto antes del compromiso total.',
      ja: '【仕事・決断】全面投入より小さな検証を重ねる時。信頼できる先輩の意見に耳を傾けてから決断せよ。',
      ru: 'Дела и выбор: проверьте замысел на малом шаге и спросите мнение опытного человека до окончательной подписи.',
    },
    cautious: {
      en: 'For work & decisions: hidden terms or premature timing could drain momentum. Audit budgets, tighten skills, and wait for a clearer signal.',
      zh: '先把条件和截止时间问清楚。遇到签约或换工作这类决定，可以写下自己能接受的底线。',
      fr: 'Carrière & choix : clauses floues ou moment prématuré. Consolidez vos acquis avant d’agir.',
      de: 'Beruf & Entscheidung : Unklare Details mahnen zur Geduld. Stärke erst deine Basis.',
      es: 'Trabajo y decisión : El momento aún es verde. Revisa detalles y fortalece tu posición.',
      ja: '【仕事・決断】条件面や時期にまだ詰める余地あり。性急な契約は避け、足元の技と資料を磨け。',
      ru: 'Дела и выбор: неясные условия советуют не спешить. Перепроверьте сроки и укрепите свои позиции.',
    },
  },
  family: {
    auspicious: {
      en: 'For love & family: warm hearth resonance ("室家其嘉"). Sincere words mend distance, and joyful family news takes root.',
      zh: '找个双方都不赶时间的时段。先说一件你在意的事，再听对方怎么想。',
      fr: 'Foyer & amour : belle résonance du cœur (« 室家其嘉 »). Les mots sincères unissent et apaisent.',
      de: 'Liebe & Familie : Warmer Einklang im Heim. Offene Worte schenken Nähe und Segen.',
      es: 'Hogar y amor : Armonía cálida («室家其嘉»). Las palabras sinceras unen corazones.',
      ja: '【愛・家族】「室家其嘉」の温かな吉兆。素直な言葉が絆を深め、家庭に慶びと安らぎが満ちる。',
      ru: 'Любовь и семья: тёплое согласие дома («室家其嘉»). Искренние слова сближают и приносят добрые вести.',
    },
    balanced: {
      en: 'For love & family: harmony grows through gentle listening rather than trying to win an argument. Small daily kindnesses matter most.',
      zh: '从一件具体的小事讲起。先问对方怎么看，再商量这周可以一起做什么。',
      fr: 'Foyer & amour : l’écoute douce vaut mieux que le débat. Les petits gestes comptent.',
      de: 'Liebe & Familie : Sanftes Zuhören zählt mehr als Rechtbehalten. Kleine Gesten heilen.',
      es: 'Hogar y amor : Escuchar con ternura vale más que discutir. Cuidar lo cotidiano sana.',
      ja: '【愛・家族】正論より穏やかな傾聴が絆を守る時。日々の小さな気配りが大きな安心を生む。',
      ru: 'Любовь и семья: спокойное умение выслушать важнее спора. Небольшая ежедневная забота решает многое.',
    },
    cautious: {
      en: 'For love & family: tired emotions can distort plain words. Step back from heated moments, rest well, and protect quiet trust.',
      zh: '如果现在一开口就容易吵，先约个合适的时间再谈，把最想说的那一件事写下来。',
      fr: 'Foyer & amour : la fatigue peut déformer les mots. Offrez-vous du calme avant d’échanger.',
      de: 'Liebe & Familie : Müdigkeit verzerrt Worte — gönnt euch Ruhe, bevor ihr Heikles klärt.',
      es: 'Hogar y amor : El cansancio distorsiona las palabras ; descansen antes de hablar.',
      ja: '【愛・家族】疲労が言葉を鋭くしがちな時。感情が高ぶったら一拍置き、信頼を傷つけない配慮を。',
      ru: 'Любовь и семья: усталость искажает простые слова. Сделайте паузу, отдохните и берегите доверие.',
    },
  },
  health: {
    auspicious: {
      en: 'For health & peace: clear vitality flows smoothly. Fresh air, sunlight, and rhythmic rest restore deep resilience.',
      zh: '给自己留一段休息时间。可以记下什么让你觉得轻松，明天再试一次。',
      fr: 'Santé & paix : vitalité fluide. Grand air, lumière et sommeil régulier restaurent l’équilibre.',
      de: 'Gesundheit & Ruhe : Klare Lebenskraft. Frische Luft, Licht und Rhythmus stärken dich.',
      es: 'Salud y paz : Vitalidad serena. Aire libre, sol y buen descanso renuevan tu fuerza.',
      ja: '【心身・健康】気の流れが澄みわたり回復力が高い時。朝の光と自然なリズムが力を満たす。',
      ru: 'Здоровье и покой: жизненные силы текут свободно. Свежий воздух, свет и ровный сон быстро восстановят запас.',
    },
    balanced: {
      en: 'For health & peace: your body asks for gentler pacing—prioritize hydration, warm meals, and unhurried sleep tonight.',
      zh: '找一件今天可以推迟的事，腾出时间休息。',
      fr: 'Santé & paix : adoptez un rythme plus doux — hydratation, repas chaud et sommeil précoce.',
      de: 'Gesundheit & Ruhe : Dein Körper wünscht ein ruhigeres Tempo — warm essen und früh ruhen.',
      es: 'Salud y paz : Tu cuerpo pide ritmo suave: hidratación, comida tibia y descanso temprano.',
      ja: '【心身・健康】心身が休息を求めている合図。温かい食事と早めの就寝でペースを整えよう。',
      ru: 'Здоровье и покой: телу нужен более бережный темп — тёплая еда, вода и спокойный ранний сон.',
    },
    cautious: {
      en: 'For health & peace: tension has accumulated quietly. Drop non-essential obligations, seek proper medical advice if needed, and rest deeply.',
      zh: '先给自己留出恢复的空间。把困扰你的一两件事记下来，方便和信任的人沟通。',
      fr: 'Santé & paix : fatigue accumulée — allégez votre agenda et consultez si besoin sans tarder.',
      de: 'Gesundheit & Ruhe : Erschöpfung mahnt zur Pause — streiche Unnötiges und sorge gut für dich.',
      es: 'Salud y paz : El agotamiento pide pausa real — suelta cargas y cuida tu reposo.',
      ja: '【心身・健康】無理が蓄積している兆し。不要な予定を手放し、必要なら専門の診察と十分な休養を。',
      ru: 'Здоровье и покой: накопилась усталость. Отложите лишние дела, при необходимости обратитесь к врачу и выспитесь.',
    },
  },
  fortune: {
    auspicious: {
      en: 'For this ten-day cycle: "No misfortune in the Xun" ("今旬亡祸"). Serendipity favors your curiosity—reach out and create.',
      zh: '想一件你自己能推动的小事，今天就试一步。',
      fr: 'Cycle de dix jours : « Nul malheur dans la décade ». Les coïncidences heureuses répondent à votre élan.',
      de: 'Zehntages-Zyklus : „Kein Unheil im Xun“. Glückliche Fügungen belohnen deine Initiative.',
      es: 'Ciclo de diez días : «Sin infortunio en la década». La sincronía acompaña tu iniciativa.',
      ja: '【今旬の運気】「今旬亡禍」の大吉。これからの十日間、好奇心の向かう先に良き巡り合わせが待つ。',
      ru: 'На эту декаду: «Без бед в десятидневии» («今旬亡祸»). Удача поддерживает вашу инициативу.',
    },
    balanced: {
      en: 'For this ten-day cycle: steady waters reward steady oars. Keep promises small, focus on one priority, and watch quiet progress compound.',
      zh: '先选出眼下最重要的一件事。做完一小步，再决定接下来怎么走。',
      fr: 'Cycle de dix jours : eaux calmes pour rameur régulier. Concentrez-vous sur une priorité claire.',
      de: 'Zehntages-Zyklus : Ruhiges Wasser belohnt stetiges Rudern. Bündle deine Kraft auf das Wesentliche.',
      es: 'Ciclo de diez días : Aguas serenas premian el remo constante. Enfócate en una prioridad.',
      ja: '【今旬の運気】穏やかで着実な十日間。力を分散させず一つの本命に集中すれば、確かな積み上げになる。',
      ru: 'На эту декаду: спокойная вода любит ровный ход. Сосредоточьтесь на одном главном приоритете.',
    },
    cautious: {
      en: 'For this ten-day cycle: storms pass fastest when anchors hold. Protect your margins, speak thoughtfully, and let clarity ripen.',
      zh: '可以先停一下，把缺的信息列出来。确认最重要的一项之后再做决定。',
      fr: 'Cycle de dix jours : protégez vos marges, parlez avec mesure et laissez mûrir la clarté.',
      de: 'Zehntages-Zyklus : Schütze deine Reserven, wähle Worte bedacht und gib der Klarheit Zeit.',
      es: 'Ciclo de diez días : Protege tu margen, habla con calma y deja madurar la claridad.',
      ja: '【今旬の運気】攻めより守りが吉の十日間。余白と節度を保ち、言葉を慎めば次の好機が見えてくる。',
      ru: 'На эту декаду: берегите запас прочности, не торопитесь со словами и дайте ясности созреть.',
    },
  },
};

export const HEXAGRAMS: HexagramInfo[] = HEXAGRAM_RAW.map(
  ([upper, lower, number, zh, pinyin, en, fr, de, es, ja, judgmentZh, polarity], idx) => {
    const up = TRIGRAMS[upper];
    const lo = TRIGRAMS[lower];
    const ru = RU_HEXAGRAM_TITLES[idx] || en;
    return {
      number,
      zh,
      pinyin,
      titles: { en, zh, fr, de, es, ja, ru },
      upper,
      lower,
      judgmentZh,
      judgments: {
        en: `${up.names.en} over ${lo.names.en} blends ${up.imagery.en} with ${lo.imagery.en}. ${POLARITY_TEXT[polarity].en}`,
        zh: `上${up.names.zh}下${lo.names.zh}，呈「${up.imagery.zh}」与「${lo.imagery.zh}」相合之局。${POLARITY_TEXT[polarity].zh}`,
        fr: `${up.names.fr} sur ${lo.names.fr} unit ${up.imagery.fr} et ${lo.imagery.fr}. ${POLARITY_TEXT[polarity].fr}`,
        de: `${up.names.de} über ${lo.names.de} verbindet ${up.imagery.de} mit ${lo.imagery.de}. ${POLARITY_TEXT[polarity].de}`,
        es: `${up.names.es} sobre ${lo.names.es} entrelaza ${up.imagery.es} con ${lo.imagery.es}. ${POLARITY_TEXT[polarity].es}`,
        ja: `上卦・${up.names.ja}と下卦・${lo.names.ja}が重なり、${up.imagery.ja}と${lo.imagery.ja}が響き合う。${POLARITY_TEXT[polarity].ja}`,
        ru: `Верх — ${up.names.ru}, низ — ${lo.names.ru}: соединяются ${up.imagery.ru} и ${lo.imagery.ru}. ${POLARITY_TEXT[polarity].ru}`,
      },
    };
  }
);

export interface CompleteDivinationResult {
  hexagram: HexagramInfo;
  transformedHexagram: HexagramInfo;
  polarity: 'auspicious' | 'balanced' | 'cautious';
  movingLine: number;
  upperTrigram: (typeof TRIGRAMS)[number];
  lowerTrigram: (typeof TRIGRAMS)[number];
  transformedUpper: (typeof TRIGRAMS)[number];
  transformedLower: (typeof TRIGRAMS)[number];
  tiYongLabel: Record<LangCode, string>;
  plainTakeaway: Record<LangCode, string>;
  plainBaguaExplain: Record<LangCode, string>;
  shangPreface: string;
  crackInclination: 'upward' | 'level' | 'downward';
  crackAngleDeg: number;
  prefaceNote: Record<LangCode, string>;
  crackReading: Record<LangCode, string>;
  shangBasis: Record<LangCode, string>;
  movingLineAdvice: Record<LangCode, string>;
  topicAdvice: Record<LangCode, string>;
  weatherVerdict: (weather: WeatherSnapshot | null, city: string) => Record<LangCode, string>;
}

const GENERATES: Record<string, string> = {
  Wood: 'Fire',
  Fire: 'Earth',
  Earth: 'Metal',
  Metal: 'Water',
  Water: 'Wood',
};

const CONTROLS: Record<string, string> = {
  Wood: 'Earth',
  Earth: 'Water',
  Water: 'Fire',
  Fire: 'Metal',
  Metal: 'Wood',
};

function findTrigramByBits(bits: [boolean, boolean, boolean]): number {
  const idx = TRIGRAMS.findIndex(
    (t) => t.bits[0] === bits[0] && t.bits[1] === bits[1] && t.bits[2] === bits[2]
  );
  return idx >= 0 ? idx : 0;
}

export function castCompleteOracle(params: {
  name: string;
  birthDate: string;
  lat: number;
  lng: number;
  question: string;
  category: ShangIntentCategory;
  hollowIndex: number; // 0..3 user-chosen drill pit
  crackAngleDeg: number; // actual physical branch inclination 14..72 deg
  crackSeed: number;
  heatPauses?: number;
}): CompleteDivinationResult {
  const now = new Date();
  const str = `${params.name}|${params.birthDate}|${params.lat.toFixed(2)},${params.lng.toFixed(2)}|${params.question}|${params.hollowIndex}|${params.crackSeed}`;
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash * 31 + str.charCodeAt(i)) >>> 0;
  }

  // Authentic Meihua Yishu / Xiantian Bagua sequence (1..8 -> index 0..7):
  // Upper Trigram derived from Name + Date + Chosen Hollow; Lower Trigram adds Minute + Crack Angle + Coords
  const upperNum = ((hash + now.getFullYear() + now.getMonth() + 1 + now.getDate() + params.hollowIndex * 2) % 8) + 1;
  const lowerNum =
    (((hash >>> 3) + now.getHours() + now.getMinutes() + Math.round(params.crackAngleDeg) + Math.abs(Math.round(params.lat + params.lng))) % 8) + 1;
  const upper = upperNum - 1;
  const lower = lowerNum - 1;
  // Moving line = (Upper + Lower + Hour + CrackAngle) % 6 + 1
  const movingLine = ((upperNum + lowerNum + now.getHours() + Math.round(params.crackAngleDeg)) % 6) + 1;

  const rawIdx = HEXAGRAM_RAW.findIndex((r) => r[0] === upper && r[1] === lower);
  const idx = rawIdx >= 0 ? rawIdx : 0;
  const hexagram = HEXAGRAMS[idx];

  // Flip the Moving Line bit to derive the secondary Song-era Transformed Hexagram (之卦)
  const sixBits: boolean[] = [...TRIGRAMS[upper].bits, ...TRIGRAMS[lower].bits]; // [line6, line5, line4, line3, line2, line1]
  const flipIdx = 6 - movingLine;
  sixBits[flipIdx] = !sixBits[flipIdx];
  const tUpper = findTrigramByBits([sixBits[0], sixBits[1], sixBits[2]]);
  const tLower = findTrigramByBits([sixBits[3], sixBits[4], sixBits[5]]);
  const tRawIdx = HEXAGRAM_RAW.findIndex((r) => r[0] === tUpper && r[1] === tLower);
  const tIdx = tRawIdx >= 0 ? tRawIdx : 0;
  const transformedHexagram = HEXAGRAMS[tIdx];

  // Ti-Yong (体用五行生克): Moving line determines Yong (Action); static trigram is Ti (You)
  const tiTrigram = movingLine <= 3 ? TRIGRAMS[upper] : TRIGRAMS[lower];
  const yongTrigram = movingLine <= 3 ? TRIGRAMS[lower] : TRIGRAMS[upper];

  let tiYongKey: 'support' | 'harmony' | 'effort' | 'drain' | 'resist' = 'harmony';
  if (GENERATES[yongTrigram.element] === tiTrigram.element) tiYongKey = 'support';
  else if (yongTrigram.element === tiTrigram.element) tiYongKey = 'harmony';
  else if (CONTROLS[tiTrigram.element] === yongTrigram.element) tiYongKey = 'effort';
  else if (GENERATES[tiTrigram.element] === yongTrigram.element) tiYongKey = 'drain';
  else tiYongKey = 'resist';

  // Primary Shang Pyromancy Omen strictly follows Shang/Shiji bone-crack posture & continuous thermal curve:
  // Upward branch (首仰 >= 42°) + unbroken heat -> auspicious; level (平舒 24..41°) or interrupted -> balanced; downward (首俯 < 24°) -> cautious.
  const crackInclination: 'upward' | 'level' | 'downward' =
    params.crackAngleDeg >= 42 ? 'upward' : params.crackAngleDeg >= 24 ? 'level' : 'downward';
  const pauses = params.heatPauses ?? 0;
  const polarity: 'auspicious' | 'balanced' | 'cautious' =
    crackInclination === 'upward'
      ? pauses <= 1 ? 'auspicious' : 'balanced'
      : crackInclination === 'level'
        ? pauses >= 3 ? 'cautious' : 'balanced'
        : 'cautious';

  const elementNames = {
    Metal: { fr: 'métal', de: 'Metall', es: 'metal', ru: 'металл' },
    Fire: { fr: 'feu', de: 'Feuer', es: 'fuego', ru: 'огонь' },
    Wood: { fr: 'bois', de: 'Holz', es: 'madera', ru: 'дерево' },
    Water: { fr: 'eau', de: 'Wasser', es: 'agua', ru: 'вода' },
    Earth: { fr: 'terre', de: 'Erde', es: 'tierra', ru: 'земля' },
  };
  const tiYongLabel: Record<LangCode, string> = {
    support: {
      en: `Five Elements: ${yongTrigram.element} feeds your ${tiTrigram.element} (Strong Support)`,
      zh: `体用五行：用(${yongTrigram.elementZh})生体(${tiTrigram.elementZh}) · 外界助你，大吉`,
      fr: `Éléments : ${elementNames[yongTrigram.element].fr} nourrit votre ${elementNames[tiTrigram.element].fr} (Soutien fort)`,
      de: `Elemente: ${elementNames[yongTrigram.element].de} nährt dein ${elementNames[tiTrigram.element].de} (Starker Rückenwind)`,
      es: `Elementos: ${elementNames[yongTrigram.element].es} nutre tu ${elementNames[tiTrigram.element].es} (Gran apoyo)`,
      ja: `五行相生：用(${yongTrigram.elementZh})が体(${tiTrigram.elementZh})を助ける（大吉）`,
      ru: `Пять стихий: ${elementNames[yongTrigram.element].ru} питает ${elementNames[tiTrigram.element].ru} (сильная поддержка)`,
    },
    harmony: {
      en: `Five Elements: ${tiTrigram.element} & ${yongTrigram.element} align (Smooth Harmony)`,
      zh: `体用五行：体(${tiTrigram.elementZh})用(${yongTrigram.elementZh})比和 · 节奏合拍，顺遂`,
      fr: `Éléments : ${elementNames[tiTrigram.element].fr} et ${elementNames[yongTrigram.element].fr} en accord (Harmonie)`,
      de: `Elemente: ${elementNames[tiTrigram.element].de} & ${elementNames[yongTrigram.element].de} im Einklang`,
      es: `Elementos: ${elementNames[tiTrigram.element].es} y ${elementNames[yongTrigram.element].es} en armonía`,
      ja: `五行比和：体(${tiTrigram.elementZh})と用(${yongTrigram.elementZh})が調和（順調）`,
      ru: `Пять стихий: ${elementNames[tiTrigram.element].ru} и ${elementNames[yongTrigram.element].ru} в согласии (гармония)`,
    },
    effort: {
      en: `Five Elements: Your ${tiTrigram.element} masters ${yongTrigram.element} (Works if you take lead)`,
      zh: `体用五行：体(${tiTrigram.elementZh})克用(${yongTrigram.elementZh}) · 主动争取可成`,
      fr: `Éléments : votre ${elementNames[tiTrigram.element].fr} maîtrise ${elementNames[yongTrigram.element].fr} (Réussite par l’effort)`,
      de: `Elemente: Dein ${elementNames[tiTrigram.element].de} meistert ${elementNames[yongTrigram.element].de} (Machbar mit Einsatz)`,
      es: `Elementos: tu ${elementNames[tiTrigram.element].es} domina ${elementNames[yongTrigram.element].es} (Lograble con acción)`,
      ja: `五行相剋：体(${tiTrigram.elementZh})が用(${yongTrigram.elementZh})を制す（努力で成就）`,
      ru: `Пять стихий: ваш ${elementNames[tiTrigram.element].ru} управляет стихией ${elementNames[yongTrigram.element].ru} (успех через инициативу)`,
    },
    drain: {
      en: `Five Elements: Your ${tiTrigram.element} feeds ${yongTrigram.element} (Takes extra energy)`,
      zh: `体用五行：体(${tiTrigram.elementZh})生用(${yongTrigram.elementZh}) · 费心耗力，慢进为佳`,
      fr: `Éléments : votre ${elementNames[tiTrigram.element].fr} dépense vers ${elementNames[yongTrigram.element].fr} (Demande de l’énergie)`,
      de: `Elemente: Dein ${elementNames[tiTrigram.element].de} speist ${elementNames[yongTrigram.element].de} (Kostet Kraft)`,
      es: `Elementos: tu ${elementNames[tiTrigram.element].es} alimenta ${elementNames[yongTrigram.element].es} (Exige energía)`,
      ja: `五行漏気：体(${tiTrigram.elementZh})が用(${yongTrigram.elementZh})に力を注ぐ（無理せず着実に）`,
      ru: `Пять стихий: ${elementNames[tiTrigram.element].ru} питает ${elementNames[yongTrigram.element].ru} (потребуются лишние силы)`,
    },
    resist: {
      en: `Five Elements: ${yongTrigram.element} presses ${tiTrigram.element} (Wait before pushing)`,
      zh: `体用五行：用(${yongTrigram.elementZh})克体(${tiTrigram.elementZh}) · 外部阻力大，宜先观察再动`,
      fr: `Éléments : ${elementNames[yongTrigram.element].fr} freine ${elementNames[tiTrigram.element].fr} (Patience conseillée)`,
      de: `Elemente: ${elementNames[yongTrigram.element].de} bremst ${elementNames[tiTrigram.element].de} (Erst abwarten)`,
      es: `Elementos: ${elementNames[yongTrigram.element].es} presiona ${elementNames[tiTrigram.element].es} (Conviene esperar)`,
      ja: `五行受剋：用(${yongTrigram.elementZh})が体(${tiTrigram.elementZh})を抑える（慎重に好機待ち）`,
      ru: `Пять стихий: ${elementNames[yongTrigram.element].ru} сдерживает ${elementNames[tiTrigram.element].ru} (лучше выждать момент)`,
    },
  }[tiYongKey];

  const up = TRIGRAMS[upper];
  const lo = TRIGRAMS[lower];

  // Plain-language, human-friendly takeaway ("说人话") in all 7 languages
  const verdictLead: Record<'auspicious' | 'balanced' | 'cautious', Record<LangCode, string>> = {
    auspicious: {
      en: 'You could take one small step and see what you learn.',
      zh: '可以先往前试一步，看看能得到什么反馈。',
      fr: 'Vous pouvez essayer une petite étape et observer le résultat.',
      de: 'Du kannst einen kleinen Schritt ausprobieren und sehen, was du daraus lernst.',
      es: 'Puedes probar un pequeño paso y ver qué aprendes.',
      ja: 'まず小さく一歩進めて、何が分かるか見てみましょう。',
      ru: 'Можно сделать один небольшой шаг и посмотреть на отклик.',
    },
    balanced: {
      en: 'Take it one step at a time and check what is still uncertain.',
      zh: '先把没弄清楚的地方确认一下，再决定下一步。',
      fr: 'Avancez par étapes et vérifiez ce qui reste incertain.',
      de: 'Geh Schritt für Schritt vor und kläre, was noch offen ist.',
      es: 'Ve paso a paso y aclara lo que aún no sabes.',
      ja: '一歩ずつ進めて、まだ分からない点を確認しましょう。',
      ru: 'Двигайтесь шаг за шагом и проясните то, что пока остаётся неясным.',
    },
    cautious: {
      en: 'Give yourself time to get the information you need before deciding.',
      zh: '如果这件事让你为难，可以先缓一下，把需要的信息问清楚。',
      fr: 'Prenez le temps de réunir les informations avant de décider.',
      de: 'Nimm dir vor der Entscheidung Zeit für die fehlenden Informationen.',
      es: 'Date tiempo para reunir la información que necesitas antes de decidir.',
      ja: '決める前に、必要な情報を集める時間を取りましょう。',
      ru: 'Не торопитесь с решением — сначала соберите нужные сведения.',
    },
  };

  const plainTakeaway = params.category === 'rain'
    ? {
        en: 'Check the forecast for the place and time you have in mind.',
        zh: '要知道会不会下雨，先看你要去的地方、你要出门的那段时间的预报。',
        fr: 'Consultez les prévisions pour le lieu et le moment qui vous intéressent.',
        de: 'Schau in die Vorhersage für den Ort und den Zeitpunkt, um die es dir geht.',
        es: 'Consulta el pronóstico para el lugar y el momento que te interesan.',
        ja: '知りたい場所と日時の天気予報を確認しましょう。',
        ru: 'Сверьтесь с прогнозом для нужного вам места и времени.',
      }
    : verdictLead[polarity];

  const plainBaguaExplain: Record<LangCode, string> = {
    en: `How the Bagua reads this: Your situation combines ${up.names.en} on top and ${lo.names.en} underneath. Because Line ${movingLine} activates, the lower/upper balance flips into "${transformedHexagram.titles.en}". ${POLARITY_TEXT[polarity].en}`,
    zh: `为什么得出这个卦：上卦是${up.names.zh}（外在环境），下卦是${lo.names.zh}（你自身状态），合成「${hexagram.zh}」；由于第 ${movingLine} 爻发生变动，阴阳翻转变成「${transformedHexagram.zh}」。意思就是：${POLARITY_TEXT[polarity].zh}`,
    fr: `Lecture claire du Bagua : ${up.names.fr} en haut et ${lo.names.fr} en bas forment « ${hexagram.titles.fr} ». Le trait ${movingLine} pivote et transforme la situation vers « ${transformedHexagram.titles.fr} ». ${POLARITY_TEXT[polarity].fr}`,
    de: `Bagua verständlich erklärt: Oben ${up.names.de}, unten ${lo.names.de} ergeben „${hexagram.titles.de}“. Da Linie ${movingLine} kippt, wandelt sich die Lage zu „${transformedHexagram.titles.de}“. ${POLARITY_TEXT[polarity].de}`,
    es: `Bagua explicado claro: ${up.names.es} arriba y ${lo.names.es} abajo forman «${hexagram.titles.es}». Al cambiar la línea ${movingLine}, el escenario gira hacia «${transformedHexagram.titles.es}». ${POLARITY_TEXT[polarity].es}`,
    ja: `八卦の仕組み：上（環境）が${up.names.ja}、下（自分）が${lo.names.ja}で「${hexagram.titles.ja}」となり、第${movingLine}爻が動くことで未来の「${transformedHexagram.titles.ja}」へ変化します。${POLARITY_TEXT[polarity].ja}`,
    ru: `Как читается Ба-гуа: сверху ${up.names.ru}, снизу ${lo.names.ru} образуют «${hexagram.titles.ru}». Перемена черты ${movingLine} переводит знак в «${transformedHexagram.titles.ru}». ${POLARITY_TEXT[polarity].ru}`,
  };

  const day = getGanZhiDate(now).ganZhi.slice(0, 2);
  const shangPreface = `${day}卜，贞`;

  const hollowNames: Record<LangCode, string[]> = {
    en: ['Celestial North Pit', 'Eastern Dawn Pit', 'Southern Hearth Pit', 'Western River Pit'],
    zh: ['「天垣」钻凿穴', '「启明」钻凿穴', '「南离」钻凿穴', '「洹水」钻凿穴'],
    fr: ['Fosse Céleste', 'Fosse de l’Aube', 'Fosse du Foyer', 'Fosse du Fleuve'],
    de: ['Himmelsgrube', 'Morgengrube', 'Herdgrube', 'Flussgrube'],
    es: ['Fosa Celeste', 'Fosa del Alba', 'Fosa del Hogar', 'Fosa del Río'],
    ja: ['「天垣」鑽鑿穴', '「啓明」鑽鑿穴', '「南離」鑽鑿穴', '「洹水」鑽鑿穴'],
    ru: ['Лунка Небесного свода', 'Лунка Рассвета', 'Лунка Южного очага', 'Лунка Реки Хуань'],
  };

  const prefaceNote: Record<LangCode, string> = {
    en: `Carved on day ${day} at ${hollowNames.en[params.hollowIndex]} (${params.crackAngleDeg}° branch angle · Xiantian Bagua #${upperNum}/${lowerNum}).`,
    zh: `于「${day}日」择${hollowNames.zh[params.hollowIndex]}施灼，兆枝倾角 ${params.crackAngleDeg}°（先天八卦数 ${upperNum}/${lowerNum} 起卦）。`,
    fr: `Gravé au jour ${day} sur la ${hollowNames.fr[params.hollowIndex]} (angle ${params.crackAngleDeg}° · Bagua #${upperNum}/${lowerNum}).`,
    de: `Geritzt am Tag ${day} an der ${hollowNames.de[params.hollowIndex]} (${params.crackAngleDeg}° · Bagua #${upperNum}/${lowerNum}).`,
    es: `Grabado el día ${day} en la ${hollowNames.es[params.hollowIndex]} (${params.crackAngleDeg}° · Bagua #${upperNum}/${lowerNum}).`,
    ja: `「${day}日」に${hollowNames.ja[params.hollowIndex]}へ施灼（傾角 ${params.crackAngleDeg}°・先天八卦数 ${upperNum}/${lowerNum}）。`,
    ru: `Вырезано в день ${day} в «${hollowNames.ru[params.hollowIndex]}» (угол ветви ${params.crackAngleDeg}° · Ба-гуа #${upperNum}/${lowerNum}).`,
  };

  const crackReading: Record<LangCode, string> = {
    en:
      crackInclination === 'upward'
        ? `Steep upward crack (${params.crackAngleDeg}°): In Shang custom, an upward branch means rising energy and approval.`
        : crackInclination === 'level'
          ? `Level poised crack (${params.crackAngleDeg}°): Steady omen—keep your pace balanced and grounded.`
          : `Downward-sloping crack (${params.crackAngleDeg}°): Caution omen—pause and strengthen weak spots before moving.`,
    zh:
      crackInclination === 'upward'
        ? `兆枝上仰（${params.crackAngleDeg}°）：按商代古制，裂纹上扬主生机向上，王占曰「吉」。`
        : crackInclination === 'level'
          ? `兆枝平舒（${params.crackAngleDeg}°）：主平稳无咎，照着既定节奏推进即可。`
          : `兆枝垂敛（${params.crackAngleDeg}°）：古人视为「有戒」，提醒先补短板再出手。`,
    fr:
      crackInclination === 'upward'
        ? `Fissure montante (${params.crackAngleDeg}°) : signe ascendant favorable selon les rites Shang.`
        : crackInclination === 'level'
          ? `Fissure horizontale (${params.crackAngleDeg}°) : présage stable — gardez un rythme régulier.`
          : `Fissure descendante (${params.crackAngleDeg}°) : signe de prudence — renforcez vos bases d’abord.`,
    de:
      crackInclination === 'upward'
        ? `Aufsteigender Riss (${params.crackAngleDeg}°): Gutes Omen — aufstrebende Energie.`
        : crackInclination === 'level'
          ? `Ruhiger Riss (${params.crackAngleDeg}°): Ausgewogen — bleib bei deinem ruhigen Takt.`
          : `Absteigender Riss (${params.crackAngleDeg}°): Warnsignal — erst Grundlagen festigen.`,
    es:
      crackInclination === 'upward'
        ? `Grieta ascendente (${params.crackAngleDeg}°): Buen augurio de impulso positivo.`
        : crackInclination === 'level'
          ? `Grieta serena (${params.crackAngleDeg}°): Presagio estable — mantén el paso firme.`
          : `Grieta descendente (${params.crackAngleDeg}°): Señal de cautela — refuerza la base primero.`,
    ja:
      crackInclination === 'upward'
        ? `上向きの兆紋（${params.crackAngleDeg}°）：商代の礼では上昇する吉兆と読まれます。`
        : crackInclination === 'level'
          ? `平らな兆紋（${params.crackAngleDeg}°）：穏やかで安定した兆しです。`
          : `下向きの兆紋（${params.crackAngleDeg}°）：慎重さを促す兆し。無理をせず足元固めを。`,
    ru:
      crackInclination === 'upward'
        ? `Восходящая ветвь (${params.crackAngleDeg}°): по обряду Шан это знак подъёма и одобрения.`
        : crackInclination === 'level'
          ? `Ровная ветвь (${params.crackAngleDeg}°): устойчивое предзнаменование — держите ровный шаг.`
          : `Нисходящая ветвь (${params.crackAngleDeg}°): знак осторожности — укрепите слабые места, прежде чем идти дальше.`,
  };

  const hollowNameByIdx = (l: LangCode) => hollowNames[l][params.hollowIndex] || hollowNames[l][0];
  const shangBasis: Record<LangCode, string> = {
    zh: `典籍依据（《史记·龟策列传》商代龟兆制）：你于「${day}日」择${hollowNameByIdx('zh')}施灼，裂纹倾角 ${params.crackAngleDeg}°（${crackInclination === 'upward' ? '首仰上行，古制曰吉' : crackInclination === 'level' ? '横舒平正，宜稳进' : '首俯垂敛，古制戒慎'}${pauses > 0 ? `，中途冷却 ${pauses} 次` : '，一气贯通无岐'}）。（注：下方八卦五行属后世周易旁参，非商代原制。）`,
    en: `Classical basis (Shiji Tortoise & Yarrow / Shang shell ritual): Fired ${hollowNameByIdx('en')} on ${day} producing a ${params.crackAngleDeg}° ${crackInclination} branch${pauses > 0 ? ` (${pauses} cooldown pauses)` : ' (clean unbroken fracture)'}. (Note: Later Bagua/Five-Element cross-check below is a secondary Song-era companion, not Shang practice.)`,
    fr: `Base classique (rites Shang / Shiji) : Fosse « ${hollowNameByIdx('fr')} », jour ${day}, fissure ${crackInclination} à ${params.crackAngleDeg}°${pauses > 0 ? ` (${pauses} pauses)` : ' (nette sans rupture)'}. (Le Bagua ci-dessous est un repère ultérieur secondaire.)`,
    de: `Quellenbasis (Shiji / Shang-Orakel): ${hollowNameByIdx('de')} am Tag ${day}, ${params.crackAngleDeg}° Riss (${crackInclination})${pauses > 0 ? `, ${pauses} Pausen` : ', glatt durchgebrannt'}. (Bagua unten dient nur als spätere Ergänzung.)`,
    es: `Base clásica (rito Shang / Shiji): ${hollowNameByIdx('es')} en día ${day}, grieta a ${params.crackAngleDeg}°${pauses > 0 ? ` (${pauses} pausas)` : ' (corte limpio)'}. (El Bagua inferior es lectura posterior secundaria.)`,
    ja: `典籍根拠（史記・亀策列伝）：「${day}日」に${hollowNameByIdx('ja')}を施灼し、兆角 ${params.crackAngleDeg}°（${crackInclination === 'upward' ? '上仰＝吉兆' : crackInclination === 'level' ? '平舒＝安定' : '垂俯＝慎重'}）を得ました。（下の八卦五行は後世の参考です）`,
    ru: `Основание по источникам (Ши цзи / гадание Шан): ${hollowNameByIdx('ru')} в день ${day}, ветвь ${params.crackAngleDeg}° (${crackInclination === 'upward' ? 'восходящая' : crackInclination === 'level' ? 'ровная' : 'нисходящая'}${pauses > 0 ? `, пауз: ${pauses}` : ', ровный разлом'}). (Ба-гуа ниже — более поздняя традиция для справки.)`,
  };

  return {
    hexagram,
    transformedHexagram,
    polarity,
    movingLine,
    upperTrigram: TRIGRAMS[upper],
    lowerTrigram: TRIGRAMS[lower],
    transformedUpper: TRIGRAMS[tUpper],
    transformedLower: TRIGRAMS[tLower],
    tiYongLabel,
    plainTakeaway,
    plainBaguaExplain,
    shangPreface,
    crackInclination,
    crackAngleDeg: params.crackAngleDeg,
    prefaceNote,
    crackReading,
    shangBasis,
    movingLineAdvice: MOVING_LINE_TEXT[movingLine],
    topicAdvice: params.category === 'rain'
      ? {
          en: 'If your plans are outdoors, keep an indoor alternative in mind.',
          zh: '如果主要活动在户外，可以先想好下雨时去哪儿。',
          fr: 'Si votre activité est dehors, prévoyez aussi une option à l’intérieur.',
          de: 'Wenn du draußen etwas vorhast, plane auch eine Möglichkeit drinnen ein.',
          es: 'Si tus planes son al aire libre, piensa en una alternativa bajo techo.',
          ja: '屋外が中心なら、雨の日に行ける屋内の候補も考えておきましょう。',
          ru: 'Если планы связаны с улицей, держите наготове вариант под крышей.',
        }
      : TOPIC_GUIDANCE[params.category][polarity],
    weatherVerdict: (weather: WeatherSnapshot | null, city: string) => {
      if (!weather) {
        return {
          en: `Sky telemetry for ${city} is currently offline—check outside skies directly.`,
          zh: `暂未连线「${city}」实时天气，出门前请留意实际天色。`,
          fr: `Météo de ${city} hors ligne — vérifiez le ciel directement.`,
          de: `Wetter für ${city} offline — prüfe den Himmel kurz vor Ort.`,
          es: `Clima de ${city} sin conexión — observa el cielo directamente.`,
          ja: `「${city}」の天気はオフラインです。直接空をご確認ください。`,
          ru: `Погода для г. ${city} не в сети — взгляните на небо на месте.`,
        };
      }
      const temp = weather.tempC !== null ? `${Math.round(weather.tempC)}°C` : '--';
      const prob = weather.rainProb === null ? '—' : `${weather.rainProb}%`;
      return {
        en: `${city}: ${temp} now, today’s rain chance ${prob}.`,
        zh: `${city} 当前气温 ${temp}，今日降水概率 ${prob}。`,
        fr: `Météo à ${city} : ${temp}, risque de pluie aujourd’hui ${prob}.`,
        de: `Wetter in ${city}: ${temp}, heutiges Regenrisiko ${prob}.`,
        es: `Tiempo en ${city}: ${temp}, probabilidad de lluvia hoy ${prob}.`,
        ja: `${city}の現在の気温 ${temp}、今日の降水確率 ${prob}。`,
        ru: `${city}: сейчас ${temp}, вероятность дождя сегодня ${prob}.`,
      };
    },
  };
}

export function explainYarrowCastPlainly(
  baseNumber: number,
  nextNumber: number,
  movingLines: readonly number[],
  category: ShangIntentCategory,
  question = '',
  weather: WeatherSnapshot | null = null,
  cityName = 'Anyang',
  primaryClassical = ''
): Record<LangCode, { badge: string; baguaSummary: string; practicalTip: string; basisDetail: string }> {
  const bRaw = HEXAGRAM_RAW.find((r) => r[2] === baseNumber) || HEXAGRAM_RAW[0];
  const nRaw = HEXAGRAM_RAW.find((r) => r[2] === nextNumber) || bRaw;
  const bHex = HEXAGRAMS[baseNumber - 1] || HEXAGRAMS[0];
  const nHex = HEXAGRAMS[nextNumber - 1] || bHex;
  const bUp = TRIGRAMS[bRaw[0]];
  const bLo = TRIGRAMS[bRaw[1]];
  const staticFallback: 'auspicious' | 'balanced' | 'cautious' = movingLines.length > 0 ? nRaw[11] : bRaw[11];
  const { polarity, cueZh } = assessClassicalPassagePolarity(primaryClassical, staticFallback);
  const changed = movingLines.length > 0 && baseNumber !== nextNumber;
  const primaryLine = movingLines[0];

  const polarityWord: Record<'auspicious' | 'balanced' | 'cautious', Record<LangCode, string>> = {
    auspicious: {
      en: 'Favorable momentum',
      zh: '整体偏顺（吉）',
      fr: 'Élan favorable',
      de: 'Günstiger Rückenwind',
      es: 'Impulso favorable',
      ja: '前向きな吉兆',
      ru: 'Благоприятный импульс',
    },
    balanced: {
      en: 'Steady, depends on your pace',
      zh: '平稳中庸（平）',
      fr: 'Équilibré, selon votre rythme',
      de: 'Ausgewogen — Schritt für Schritt',
      es: 'Estable, depende de tu paso',
      ja: '落ち着いた安定運',
      ru: 'Ровно, зависит от вашего темпа',
    },
    cautious: {
      en: 'Pause and double-check first',
      zh: '暂宜谨慎蓄力（慎）',
      fr: 'Prudence et préparation d’abord',
      de: 'Erst prüfen, dann handeln',
      es: 'Mejor verificar antes de avanzar',
      ja: '慎重に足元を整える時',
      ru: 'Пауза и проверка деталей',
    },
  };

  const badgeLead: Record<LangCode, string> = {
    en: 'In Plain Words',
    zh: '大白话直译',
    fr: 'En clair',
    de: 'Klartext',
    es: 'En palabras simples',
    ja: 'わかりやすい結論',
    ru: 'Простыми словами',
  };

  const makeLangEntry = (lang: LangCode) => {
    const basisDetailByLang: Record<LangCode, string> = {
      zh: `典籍依据（《周易本义·十八变》）：本卦「${bHex.zh}」${changed ? `因第 ${movingLines.join('、')} 爻变而转「${nHex.zh}」` : '六爻稳定不变'}，实检主断原文关键判辞为「${cueZh}」`,
      en: `Classical basis (Zhu Xi 18-round casting): "${bHex.titles.en}"${changed ? ` shifts via line(s) ${movingLines.join(', ')} to "${nHex.titles.en}"` : ' holds steady'}, guided by key Zhouyi judgment cue "${cueZh}".`,
      fr: `Base classique (18 tours) : « ${bHex.titles.fr} »${changed ? ` évolue par les traits ${movingLines.join(', ')} vers « ${nHex.titles.fr} »` : ' reste stable'}, selon l’indice classique « ${cueZh} ».`,
      de: `Quellenbasis (18 Runden): „${bHex.titles.de}“${changed ? ` wandelt sich über Linie ${movingLines.join(', ')} zu „${nHex.titles.de}“` : ' bleibt stabil'}, gestützt auf das Textsignal „${cueZh}“.`,
      es: `Base clásica (18 rondas): «${bHex.titles.es}»${changed ? ` gira por las líneas ${movingLines.join(', ')} hacia «${nHex.titles.es}»` : ' queda firme'}, según la clave textual «${cueZh}».`,
      ja: `典籍根拠（周易本義・十八変）：本卦「${bHex.titles.ja}」${changed ? `が第${movingLines.join('・')}爻の変を経て「${nHex.titles.ja}」へ転じ` : 'は不変で安定し'}、原文の要語「${cueZh}」を軸に読み解きます。`,
      ru: `Основание (И цзин, 18 этапов): «${bHex.titles.ru}»${changed ? ` через черты ${movingLines.join(', ')} переходит к «${nHex.titles.ru}»` : ' устойчива'}, с опорой на ключевой знак текста «${cueZh}».`,
    };

    const qText = question.trim() || category;
    const verdict = buildQuestionSpecificVerdict({
      question: qText,
      polarity,
      lang,
      weather,
      cityName,
      system: 'yarrow',
      basisDetail: basisDetailByLang,
      movingLine: primaryLine,
    });

    const baguaPrefix: Record<LangCode, string> = {
      en: changed
        ? `From "${bHex.titles.en}" (${bUp.imagery.en} / ${bLo.imagery.en}) to "${nHex.titles.en}". `
        : `Pure "${bHex.titles.en}" (${bUp.imagery.en} / ${bLo.imagery.en}). `,
      zh: changed
        ? `由「${bHex.zh}」（上${bUp.names.zh}下${bLo.names.zh}）转为「${nHex.zh}」：`
        : `得静卦「${bHex.zh}」（上${bUp.names.zh}下${bLo.names.zh}）：`,
      fr: changed ? `De « ${bHex.titles.fr} » vers « ${nHex.titles.fr} » : ` : `Tirage fixe « ${bHex.titles.fr} » : `,
      de: changed ? `Von „${bHex.titles.de}“ zu „${nHex.titles.de}“: ` : `Stabiles Bild „${bHex.titles.de}“: `,
      es: changed ? `De «${bHex.titles.es}» a «${nHex.titles.es}»: ` : `Signo estable «${bHex.titles.es}»: `,
      ja: changed ? `「${bHex.titles.ja}」から「${nHex.titles.ja}」へ変化：` : `不変の「${bHex.titles.ja}」：`,
      ru: changed ? `От «${bHex.titles.ru}» к «${nHex.titles.ru}»: ` : `Устойчивый знак «${bHex.titles.ru}»: `,
    };

    return {
      badge: `${badgeLead[lang]} · ${polarityWord[polarity][lang]}`,
      baguaSummary: `${verdict.headline}`,
      practicalTip: `${baguaPrefix[lang]}${POLARITY_TEXT[polarity][lang]}`,
      basisDetail: verdict.rationale,
    };
  };

  return {
    en: makeLangEntry('en'),
    zh: makeLangEntry('zh'),
    fr: makeLangEntry('fr'),
    de: makeLangEntry('de'),
    es: makeLangEntry('es'),
    ja: makeLangEntry('ja'),
    ru: makeLangEntry('ru'),
  };
}
