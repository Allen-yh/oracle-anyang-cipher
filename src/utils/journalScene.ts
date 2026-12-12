import { SEMANTIC_CONCEPTS, SIMP_TO_TRAD } from '../data/semanticHub';
import { LangCode, OracleGlyph } from '../types/oracle';

export interface DiaryGlyph {
  word: string;
  glyph: OracleGlyph;
  bridgeNote?: Record<LangCode, string>;
}

const BRIDGE_NOTES: Record<string, Record<LangCode, string>> = {
  coffee: {
    zh: '商代无咖啡，借「鼎」象热饮烹煮器皿',
    en: 'No coffee in Shang times — bridged to Bronze Cauldron (鼎)',
    fr: 'Pas de café sous les Shang — évoqué par le chaudron (鼎)',
    de: 'Kein Kaffee in der Shang-Zeit — übertragen auf Dreifuß (鼎)',
    es: 'Sin café en la era Shang — enlazado al caldero (鼎)',
    ja: '商代にコーヒーは無いため煮炊き器「鼎」で表現',
    ru: 'В эпоху Шан кофе не было — образ передан бронзовым котлом (鼎)',
  },
  cat: {
    zh: '甲骨文未见家猫专字，借同属猫科的「虎」象形',
    en: 'No domestic cat glyph in Shang corpus — bridged to Feline (虎)',
    fr: 'Pas de chat attesté — représenté par le félin (虎)',
    de: 'Kein Hauskatzen-Zeichen belegt — Großkatze (虎) als Bild',
    es: 'Sin glifo de gato doméstico — enlazado al felino (虎)',
    ja: '家猫の甲骨文字が無いため同じネコ科の「虎」で表現',
    ru: 'Знака домашней кошки нет — образ передан хищником семейства кошачьих (虎)',
  },
  modernTech: {
    zh: '现代读写/讯息，借商代竹简典籍「册 / 典」象形',
    en: 'Modern writing/devices — bridged to Bamboo Strips (册/典)',
    fr: 'Écriture moderne — évoquée par les tablettes de bambou (册)',
    de: 'Modernes Schreiben — übertragen auf Bambusrollen (册)',
    es: 'Escritura moderna — enlazada a tablillas de bambú (册)',
    ja: '現代の読書や記録を竹簡「册・典」で表現',
    ru: 'Современное письмо и экран — образ бамбуковых свитков Шан (册/典)',
  },
  modernTransit: {
    zh: '现代交通出行，借商代战车/马车「車」象形',
    en: 'Modern transit — bridged to Shang Chariot/Cart (車)',
    fr: 'Transport moderne — évoqué par le char Shang (車)',
    de: 'Moderner Verkehr — übertragen auf den Streitwagen (車)',
    es: 'Transporte moderno — enlazado al carro Shang (車)',
    ja: '現代の乗り物を商代の馬車「車」で表現',
    ru: 'Современный транспорт — образ колесницы династии Шан (車)',
  },
  snow: {
    zh: '以寒冬飘零意象，借「冬 / 冰」表现霜雪之景',
    en: 'Winter/snowfall motif — bridged to Winter/Frost (冬/冰)',
    fr: 'Neige et hiver — représentés par l’hiver et le givre (冬/冰)',
    de: 'Schnee & Winter — dargestellt durch Winter/Eis (冬/冰)',
    es: 'Nieve e invierno — enlazado a invierno/hielo (冬/冰)',
    ja: '雪と寒さを「冬・氷」の象形で表現',
    ru: 'Зима и снегопад — образы зимы и стужи (冬/冰)',
  },
  boss: {
    zh: '现代“领导/上司”，对应商代执令主事之「君 / 尹」',
    en: 'Manager/boss — bridged to Commander / Elder (君/尹)',
    fr: 'Responsable/chef — relié au commandant Shang (君/尹)',
    de: 'Vorgesetzter/Chef — übertragen auf Befehlshaber (君/尹)',
    es: 'Jefe/líder — enlazado al dignatario Shang (君/尹)',
    ja: '上司・リーダーを命令を下す「君・尹」で表現',
    ru: 'Руководитель — соотнесён со старшим наставником или главой Шан (君/尹)',
  },
  scold: {
    zh: '现代“骂/批评”，借商代众口喧哗「噪」或诘问「訊」象形',
    en: 'Scold/yell/criticize — bridged to Clamor (噪) / Questioning (訊)',
    fr: 'Gronder/critiquer — évoqué par le vacarme (噪) / réprimande (訊)',
    de: 'Schimpfen/tadeln — übertragen auf Geschrei (噪) / Verhör (訊)',
    es: 'Regañar/gritar — enlazado a clamor (噪) / interrogatorio (訊)',
    ja: '叱責・小言を厳しい問いかけ「訊・噪」で表現',
    ru: 'Упрёк или спор — образ шума речей (噪) и строгого спроса (訊)',
  },
  workerSelf: {
    zh: '委屈受训语境下，以「臣」象垂首承压之人',
    en: 'Under pressure — represented by bowed retainer (臣)',
    fr: 'Sous pression — représenté par le serviteur incliné (臣)',
    de: 'Unter Druck — dargestellt durch den gebeugten Diener (臣)',
    es: 'Bajo presión — representado por el subordinado inclinado (臣)',
    ja: '叱られ耐える立場を「臣」の姿で表現',
    ru: 'Под давлением — образ склонённого служащего (臣)',
  },
  salaryMoney: {
    zh: '现代钱财/工资，对应商代海贝货币「貝」',
    en: 'Pay/money — bridged to Shang Cowrie Currency (貝)',
    fr: 'Salaire/argent — relié aux cauris monétaires Shang (貝)',
    de: 'Gehalt/Geld — übertragen auf Kauri-Muschelgeld (貝)',
    es: 'Salario/dinero — enlazado a las conchas cauri (貝)',
    ja: '給料・お金を商代の貨幣「貝」で表現',
    ru: 'Оплата и достаток — древние раковины каури (貝)',
  },
  radical: {
    zh: '按现代字形偏旁与近义意象，稳妥桥接至商代真迹字',
    en: 'Semantic radical bridge from modern term to attested Shang glyph',
    fr: 'Passerelle sémantique vers un glyphe Shang attesté',
    de: 'Semantische Brücke zum belegten Shang-Zeichen',
    es: 'Puente semántico hacia un glifo Shang autenticado',
    ja: '漢字の部首と近義から実在の甲骨文字へ橋渡し',
    ru: 'Смысловой мост от современного слова к подлинному знаку Шан',
  },
};

const BRIDGE_TRIGGERS: Record<string, keyof typeof BRIDGE_NOTES> = {
  咖啡: 'coffee', coffee: 'coffee', cafe: 'coffee', kaffee: 'coffee', 'コーヒー': 'coffee', 奶茶: 'coffee', кофе: 'coffee',
  小猫: 'cat', 猫: 'cat', 猫咪: 'cat', cat: 'cat', cats: 'cat', kitten: 'cat', chat: 'cat', chats: 'cat', katze: 'cat', katzen: 'cat', gato: 'cat', gatos: 'cat', 猫ちゃん: 'cat', кот: 'cat', кошка: 'cat',
  手机: 'modernTech', 电脑: 'modernTech', 微信: 'modernTech', 日记: 'modernTech', 写日记: 'modernTech', 看书: 'modernTech', 读书: 'modernTech', phone: 'modernTech', laptop: 'modernTech', message: 'modernTech', journal: 'modernTech', book: 'modernTech', books: 'modernTech', livre: 'modernTech', buch: 'modernTech', libro: 'modernTech', 本: 'modernTech', книга: 'modernTech', дневник: 'modernTech', телефон: 'modernTech',
  地铁: 'modernTransit', 高铁: 'modernTransit', 火车: 'modernTransit', 汽车: 'modernTransit', 骑车: 'modernTransit', 开车: 'modernTransit', 航班: 'modernTransit', subway: 'modernTransit', train: 'modernTransit', car: 'modernTransit', bus: 'modernTransit', bike: 'modernTransit', flight: 'modernTransit', voiture: 'modernTransit', auto: 'modernTransit', zug: 'modernTransit', coche: 'modernTransit', 電車: 'modernTransit', машина: 'modernTransit', поезд: 'modernTransit', метро: 'modernTransit',
  下雪: 'snow', 飞雪: 'snow', 雪花: 'snow', 降雪: 'snow', 雪: 'snow', snow: 'snow', snowing: 'snow', neige: 'snow', neiger: 'snow', schnee: 'snow', schneit: 'snow', nieve: 'snow', снег: 'snow',
  领导: 'boss', 老板: 'boss', 上司: 'boss', 主管: 'boss', 主任: 'boss', 导师: 'boss', 经理: 'boss', 老师: 'boss', boss: 'boss', manager: 'boss', chef: 'boss', jefe: 'boss', leiter: 'boss', 上司に: 'boss', начальник: 'boss', руководитель: 'boss', шеф: 'boss',
  骂: 'scold', 骂我: 'scold', 训斥: 'scold', 批评: 'scold', 责怪: 'scold', 吵架: 'scold', 唠叨: 'scold', 训话: 'scold', 咆哮: 'scold', scold: 'scold', scolded: 'scold', yell: 'scold', yelled: 'scold', shout: 'scold', argue: 'scold', blame: 'scold', crier: 'scold', gronder: 'scold', schimpfen: 'scold', reganar: 'scold', 叱る: 'scold', 怒る: 'scold', ругал: 'scold', ругали: 'scold', отругал: 'scold', спорил: 'scold',
  工资: 'salaryMoney', 发工资: 'salaryMoney', 奖金: 'salaryMoney', 赚钱: 'salaryMoney', 买东西: 'salaryMoney', 花钱: 'salaryMoney', money: 'salaryMoney', salary: 'salaryMoney', pay: 'salaryMoney', buy: 'salaryMoney', argent: 'salaryMoney', geld: 'salaryMoney', dinero: 'salaryMoney', お金: 'salaryMoney', деньги: 'salaryMoney', зарплата: 'salaryMoney',
};

export interface DiaryBeat {
  text: string;
  glyphs: DiaryGlyph[];
}

export interface JournalScene {
  beats: DiaryBeat[];
}

// Broad 6-language everyday vocabulary (including workplace, conflict, emotion, modern life) mapped strictly to attested oracle-bone characters.
const EXTRA: Record<LangCode, Record<string, string>> = {
  zh: {
    // Workplace & conflict
    领导: '君', 老板: '君', 上司: '尹', 主管: '尹', 经理: '尹', 主任: '官', 老师: '尹', 同事: '友', 员工: '臣', 打工人: '臣', 自己: '臣',
    骂: '噪', 骂我: '噪', 训斥: '訊', 批评: '訊', 责怪: '訊', 指责: '訊', 训话: '言', 吵架: '噪', 唠叨: '口', 咆哮: '噪', 挨骂: '訊', 被骂: '噪',
    夸: '喜', 夸奖: '喜', 表扬: '喜', 鼓励: '喜', 赞美: '嘉', 称赞: '嘉', 真棒: '喜', 太棒: '喜', 太棒了: '喜', 很棒: '喜', 加薪: '貝', 发工资: '貝', 工资: '貝', 奖金: '貝', 赚钱: '貝', 花钱: '貝', 买东西: '貝', 买: '貝',
    加班: '困', 熬夜: '宿', 工作: '工', 上班: '工', 摸鱼: '魚', 划水: '水', 躺平: '休', 开会: '會', 汇报: '告', 说话: '言', 聊天: '言', 听: '聽',
    // Emotion
    委屈: '怨', 难受: '心', 伤心: '哭', 难过: '哭', 悲伤: '哭', 崩溃: '哭', 哭泣: '哭', 哭: '哭', 焦虑: '心', 烦躁: '火', 郁闷: '困', 生气: '火', 发火: '火', 气死: '火', 害怕: '畏',
    开心: '喜', 高兴: '喜', 快乐: '樂', 幸福: '福', 微笑: '喜', 哈哈: '喜', 喜欢: '好', 爱: '好', 想念: '心', 想家: '家', 放松: '休', 舒服: '安', 累: '困', 好累: '困', 疲惫: '困', 困: '困', 病: '疾',
    // Daily life & nature
    月下: '月', 月光: '月', 月光下: '月', 月亮: '月', 今晚: '月', 夜晚: '月', 夜色: '月', 晚上: '月',
    小狗: '犬', 条狗: '犬', 狗狗: '犬', 狗: '犬', 小猫: '虎', 猫: '虎', 猫咪: '虎', 虎: '虎', 马: '馬', 小马: '馬', 鹿: '鹿', 象: '象', 牛: '牛', 羊: '羊',
    看见: '見', 看到: '見', 看: '見', 遇见: '見', 看着: '見', 眺望: '望', 望见: '望',
    下雨: '雨', 降雨: '雨', 下起雨: '雨', 雨夜: '雨', 细雨: '雨', 小雨: '雨', 大雨: '雨', 阵雨: '雨', 雨天: '雨', 落雨: '雨', 打雷: '雷', 雷声: '雷',
    下雪: '冬', 飞雪: '冬', 雪花: '冬', 降雪: '冬', 冰雪: '冰', 结冰: '冰', 寒冷: '冰', 冬天: '冬',
    河边: '水', 河水: '水', 小河: '水', 河流: '水', 江河: '川', 湖边: '水', 湖面: '水', 大海: '水', 海边: '水', 泉水: '泉', 溪水: '泉',
    小鱼: '魚', 游鱼: '魚', 鱼儿: '魚', 小鸟: '鳥', 飞鸟: '鳥', 飞翔: '飛', 燕子: '燕', 乌鸦: '鳥', 凤凰: '鳳', 龙: '龍',
    小船: '舟', 坐船: '舟', 划船: '舟', 汽车: '車', 火车: '車', 骑车: '車', 开车: '車', 乘车: '車', 地铁: '車', 高铁: '車', 航班: '車',
    山上: '山', 山里: '山', 山峰: '山', 登山: '山', 爬山: '山', 树林: '林', 森林: '森', 大树: '木', 树木: '木', 花朵: '華', 开花: '華', 草地: '屮',
    散步: '步', 走路: '行', 步行: '步', 跑步: '走', 奔跑: '走', 旅行: '行', 出发: '出', 回家: '歸', 回来: '來', 离开: '去',
    喝茶: '饮', 喝咖啡: '饮', 咖啡: '鼎', 奶茶: '饮', 热茶: '饮', 喝酒: '酒', 吃饭: '食', 外卖: '食', 火锅: '鼎', 晚餐: '食', 早餐: '食', 美食: '食', 做饭: '鼎',
    读书: '册', 看书: '册', 写字: '典', 写日记: '册', 日记: '册', 手机: '册', 电脑: '典', 学习: '學', 弹琴: '樂', 音乐: '樂', 唱歌: '樂', 跳舞: '舞', 舞蹈: '舞', 打鼓: '鼓',
    朋友: '友', 好朋友: '友', 好友: '友', 家人: '家', 家里: '家', 房间: '室', 开门: '門', 回家了: '歸',
    做梦: '夢', 睡觉: '宿', 休息: '休',
    太阳: '日', 阳光: '光', 清晨: '旦', 早上: '旦', 早晨: '旦', 日落: '暮', 黄昏: '暮', 星空: '星', 星星: '星', 云朵: '雲', 白云: '雲', 晴天: '日', 微风: '風', 大风: '風',
    秋天: '秋', 春天: '春', 火焰: '火', 烛光: '光', 玉石: '玉', 宁静: '寧', 平安: '安', 种树: '木',
  },
  en: {
    boss: '君', manager: '尹', leader: '君', teacher: '尹', coworker: '友', colleague: '友', worker: '臣',
    scold: '噪', scolded: '噪', yell: '噪', yelled: '噪', shout: '噪', argue: '噪', blame: '訊', criticize: '訊', praise: '喜', praised: '喜', compliment: '嘉', excited: '喜', amazing: '喜', wonderful: '喜',
    tired: '困', exhausted: '困', overtime: '困', stressed: '怨', anxious: '心', frustrated: '怨', angry: '火', mad: '火', hurt: '哭', upset: '哭', cry: '哭', cried: '哭', sob: '哭',
    salary: '貝', money: '貝', pay: '貝', buy: '貝', shop: '貝', work: '工', office: '室', phone: '册', laptop: '典', email: '告',
    sun: '日', sunny: '日', sunlight: '光', sunshine: '光', morning: '旦', sunrise: '旦', dawn: '旦', sunset: '暮', dusk: '暮', evening: '夕', night: '月', midnight: '月', moonlight: '月', moon: '月', star: '星', stars: '星', starry: '星', sky: '天', cloud: '雲', clouds: '雲', cloudy: '雲',
    rain: '雨', raining: '雨', rained: '雨', rains: '雨', rainy: '雨', drizzle: '雨', storm: '雷', thunder: '雷', lightning: '雷', snow: '冬', snowing: '冬', winter: '冬', cold: '冰', ice: '冰', wind: '風', windy: '風', breeze: '風',
    dog: '犬', dogs: '犬', puppy: '犬', puppies: '犬', cat: '虎', cats: '虎', kitten: '虎', bird: '鳥', birds: '鳥', fly: '飛', flying: '飛', flew: '飛', swallow: '燕', fish: '魚', fishes: '魚', horse: '馬', horses: '馬', deer: '鹿', tiger: '虎', dragon: '龍', phoenix: '鳳', elephant: '象', cow: '牛', sheep: '羊',
    river: '水', rivers: '水', stream: '泉', lake: '水', ocean: '水', sea: '水', water: '水', fountain: '泉', mountain: '山', mountains: '山', hill: '山', hills: '山', tree: '木', trees: '木', forest: '林', woods: '林', flower: '華', flowers: '華', blossom: '華', bloom: '華', spring: '春', autumn: '秋', fall: '秋',
    walk: '步', walked: '步', walking: '步', step: '步', run: '走', ran: '走', running: '走', travel: '行', trip: '行', journey: '行', go: '行', went: '行', come: '來', came: '來', leave: '去', left: '去', see: '見', saw: '見', seen: '見', watch: '見', look: '望',
    boat: '舟', boats: '舟', ship: '舟', sail: '舟', car: '車', train: '車', bus: '車', subway: '車', drive: '車', drove: '車', bike: '車', cycling: '車', flight: '車',
    coffee: '鼎', tea: '饮', drink: '饮', drank: '饮', drinking: '饮', wine: '酒', beer: '酒', eat: '食', ate: '食', dinner: '食', lunch: '食', breakfast: '食', meal: '食', food: '食', cook: '鼎',
    book: '册', books: '册', read: '册', reading: '册', write: '典', wrote: '典', writing: '典', journal: '册', study: '學', learn: '學', music: '樂', song: '樂', sing: '樂', singing: '樂', guitar: '樂', drum: '鼓', dance: '舞', dancing: '舞', danced: '舞',
    friend: '友', friends: '友', family: '家', home: '家', house: '家', room: '室', door: '門', gate: '門', city: '邑', town: '邑',
    happy: '喜', glad: '喜', joy: '喜', smile: '喜', laughed: '喜', love: '好', loved: '好', heart: '心', sad: '哭', sleep: '宿', slept: '宿', sleeping: '宿', dream: '夢', dreamed: '夢', fire: '火', light: '光', bright: '明', peace: '安', quiet: '寧', calm: '寧', luck: '吉', lucky: '吉', fortune: '福',
  },
  fr: {
    chef: '君', patron: '君', responsable: '尹', gronder: '噪', gronde: '噪', crier: '噪', crie: '噪', fatigue: '困', argent: '貝', salaire: '貝', bureau: '室',
    soleil: '日', matin: '旦', aube: '旦', soir: '暮', nuit: '月', lune: '月', 'clair de lune': '月', etoile: '星', etoiles: '星', ciel: '天', nuage: '雲', nuages: '雲',
    pluie: '雨', pleuvoir: '雨', pleut: '雨', plu: '雨', orage: '雷', tonnerre: '雷', neige: '冬', neiger: '冬', froid: '冰', vent: '風', brise: '風',
    chien: '犬', chiens: '犬', chienne: '犬', chat: '虎', chats: '虎', oiseau: '鳥', oiseaux: '鳥', voler: '飛', poisson: '魚', poissons: '魚', cheval: '馬', chevaux: '馬', cerf: '鹿', tigre: '虎', dragon: '龍',
    riviere: '水', fleuve: '川', lac: '水', mer: '水', eau: '水', montagne: '山', montagnes: '山', arbre: '木', arbres: '木', foret: '林', fleur: '華', fleurs: '華', printemps: '春', automne: '秋', hiver: '冬',
    marcher: '步', marche: '步', courir: '走', voyager: '行', voyage: '行', venir: '來', partir: '去', voir: '見', vu: '見', regarder: '望',
    bateau: '舟', bateaux: '舟', voiture: '車', train: '車', cafe: '鼎', the: '饮', boire: '饮', vin: '酒', manger: '食', repas: '食', diner: '食',
    livre: '册', lire: '册', ecrire: '典', travail: '工', musique: '樂', chanter: '樂', danser: '舞', danse: '舞', ami: '友', amis: '友', maison: '家', porte: '門', ville: '邑',
    heureux: '喜', joie: '喜', sourire: '喜', aimer: '好', coeur: '心', triste: '哭', pleurer: '哭', dormir: '宿', reve: '夢', rever: '夢', feu: '火', lumiere: '光', paix: '安', calme: '寧',
  },
  de: {
    chef: '君', leiter: '尹', schimpfen: '噪', schreien: '噪', mude: '困', geld: '貝', gehalt: '貝', buro: '室',
    sonne: '日', morgen: '旦', abend: '暮', nacht: '月', mond: '月', mondlicht: '月', stern: '星', sterne: '星', himmel: '天', wolke: '雲', wolken: '雲',
    regen: '雨', regnet: '雨', regnete: '雨', geregnet: '雨', gewitter: '雷', donner: '雷', schnee: '冬', schneit: '冬', kalt: '冰', wind: '風', brise: '風',
    hund: '犬', hunde: '犬', hundin: '犬', katze: '虎', katzen: '虎', vogel: '鳥', vogelchen: '鳥', fliegen: '飛', fisch: '魚', fische: '魚', pferd: '馬', hirsch: '鹿', tiger: '虎', drache: '龍',
    fluss: '水', see: '水', meer: '水', wasser: '水', berg: '山', berge: '山', baum: '木', baume: '木', wald: '林', blume: '華', blumen: '華', fruhling: '春', herbst: '秋', winter: '冬',
    gehen: '行', ging: '行', spazieren: '步', laufen: '走', reisen: '行', kommen: '來', sehen: '見', sah: '見', gesehen: '見',
    boot: '舟', boote: '舟', schiff: '舟', auto: '車', zug: '車', kaffee: '鼎', tee: '饮', trinken: '饮', wein: '酒', essen: '食',
    buch: '册', lesen: '册', schreiben: '典', arbeit: '工', musik: '樂', singen: '樂', tanzen: '舞', tanz: '舞', freund: '友', freunde: '友', haus: '家', zuhause: '家', tur: '門', stadt: '邑',
    glucklich: '喜', freude: '喜', lacheln: '喜', liebe: '好', herz: '心', traurig: '哭', weinen: '哭', schlafen: '宿', traum: '夢', traumen: '夢', feuer: '火', licht: '光', frieden: '安', ruhe: '寧',
  },
  es: {
    jefe: '君', lider: '君', reganar: '噪', gritar: '噪', cansado: '困', dinero: '貝', salario: '貝', oficina: '室',
    sol: '日', manana: '旦', tarde: '暮', noche: '月', luna: '月', 'luz de luna': '月', estrella: '星', estrellas: '星', cielo: '天', nube: '雲', nubes: '雲',
    lluvia: '雨', llovio: '雨', llueve: '雨', llover: '雨', tormenta: '雷', trueno: '雷', nieve: '冬', frio: '冰', viento: '風', brisa: '風',
    perro: '犬', perros: '犬', perra: '犬', perrito: '犬', gato: '虎', gatos: '虎', pajaro: '鳥', ave: '鳥', volar: '飛', pez: '魚', peces: '魚', caballo: '馬', ciervo: '鹿', tigre: '虎', dragon: '龍',
    rio: '水', lago: '水', mar: '水', agua: '水', montana: '山', montanas: '山', arbol: '木', arboles: '木', bosque: '林', flor: '華', flores: '華', primavera: '春', otono: '秋', invierno: '冬',
    caminar: '步', camine: '步', andar: '行', correr: '走', viajar: '行', viaje: '行', venir: '來', ver: '見', vi: '見', mirar: '望',
    barco: '舟', barcos: '舟', coche: '車', tren: '車', cafe: '鼎', te: '饮', beber: '饮', vino: '酒', comer: '食', cena: '食',
    libro: '册', leer: '册', escribir: '典', trabajo: '工', musica: '樂', cantar: '樂', bailar: '舞', baile: '舞', amigo: '友', amigos: '友', casa: '家', puerta: '門', ciudad: '邑',
    feliz: '喜', alegria: '喜', sonreir: '喜', amor: '好', corazon: '心', triste: '哭', llorar: '哭', dormir: '宿', sueno: '夢', fuego: '火', luz: '光', paz: '安', calma: '寧',
  },
  ja: {
    上司: '尹', 部長: '君', 先生: '尹', 叱る: '噪', 叱ら: '噪', 叱られ: '噪', 叱: '噪', 怒る: '火', 疲れた: '困', 仕事: '工', お金: '貝',
    月明かり: '月', 月光: '月', 月: '月', 今夜: '月', 夜: '月', 太陽: '日', 朝: '旦', 夕方: '暮', 星: '星', 空: '天', 雲: '雲',
    雨が降る: '雨', 雨が降った: '雨', 雨: '雨', 雷: '雷', 雪: '冬', 冬: '冬', 風: '風', 氷: '冰',
    犬: '犬', 子犬: '犬', 猫: '虎', 鳥: '鳥', 飛ぶ: '飛', 魚: '魚', 魚たち: '魚', 馬: '馬', 鹿: '鹿', 虎: '虎', 龍: '龍',
    川: '川', 河: '水', 海: '水', 湖: '水', 水: '水', 山: '山', 木: '木', 森: '森', 林: '林', 花: '華', 春: '春', 秋: '秋',
    歩く: '步', 歩いた: '步', 走る: '走', 行く: '行', 来る: '來', 見る: '見', 見た: '見',
    船: '舟', 舟: '舟', 車: '車', 電車: '車', コーヒー: '鼎', 茶: '饮', お茶: '饮', 飲む: '饮', 酒: '酒', 食べる: '食', ご飯: '食',
    本: '册', 読む: '册', 書く: '典', 音楽: '樂', 歌う: '樂', 踊る: '舞', 友達: '友', 家: '家', 門: '門', 街: '邑',
    嬉しい: '喜', 楽しい: '樂', 心: '心', 悲しい: '哭', 泣く: '哭', 眠る: '宿', 夢: '夢', 火: '火', 光: '光', 安心: '安',
  },
  ru: {
    начальник: '君', руководитель: '尹', шеф: '君', учитель: '尹', коллега: '友', ругал: '噪', ругали: '噪', отругал: '噪', спорил: '噪', хвалил: '喜', похвалил: '喜', молодец: '嘉',
    устал: '困', устала: '困', переработка: '困', стресс: '怨', тревога: '心', злой: '火', обида: '怨', плакал: '哭', плакала: '哭', грустно: '哭', деньги: '貝', зарплата: '貝', работа: '工',
    солнце: '日', рассвет: '旦', утро: '旦', вечер: '暮', закат: '暮', ночь: '月', луна: '月', луной: '月', звезда: '星', звезды: '星', звёзды: '星', небо: '天', облако: '雲', облака: '雲',
    дождь: '雨', дождя: '雨', гроза: '雷', гром: '雷', снег: '冬', зима: '冬', лед: '冰', лёд: '冰', холод: '冰', ветер: '風',
    собака: '犬', собаку: '犬', щенок: '犬', кот: '虎', кошка: '虎', птица: '鳥', полет: '飛', полёт: '飛', рыба: '魚', лошадь: '馬', конь: '馬', олень: '鹿', тигр: '虎', дракон: '龍',
    река: '水', реки: '水', реке: '水', озеро: '水', море: '水', вода: '水', гора: '山', горы: '山', дерево: '木', лес: '林', цветок: '華', цветы: '華', весна: '春', осень: '秋',
    гулял: '步', гуляла: '步', прогулка: '步', бег: '走', идти: '行', пошел: '行', пошёл: '行', шел: '行', шёл: '行', увидел: '見', увидела: '見', видел: '見', смотрел: '望',
    лодка: '舟', машина: '車', поезд: '車', метро: '車', кофе: '鼎', чай: '饮', пить: '饮', вино: '酒', еда: '食', ужин: '食',
    книга: '册', дневник: '册', читать: '册', писать: '典', экзамен: '册', сдал: '册', сдала: '册', тест: '册', музыка: '樂', песня: '樂', танец: '舞', друг: '友', друзья: '友', другом: '友', семья: '家', дом: '家', дома: '家', дверь: '門', город: '邑',
    радость: '喜', радостно: '喜', рад: '喜', рада: '喜', счастлив: '喜', счастлива: '喜', улыбка: '喜', любовь: '好', сердце: '心', сон: '夢', спать: '宿', мечта: '夢', огонь: '火', свет: '光', мир: '安', покой: '寧', удача: '吉',
  },
};

const EXTRA_SIMP_TO_TRAD: Record<string, string> = {
  ...SIMP_TO_TRAD,
  飲: '饮', 饮: '饮', 喝: '饮', 饭: '食', 吃: '食', 梦: '夢', 步: '步', 飞: '飛', 哭: '哭',
  書: '册', 书: '册', 冊: '册', 册: '册', 学: '學', 门: '門', 车: '車', 舟: '舟', 马: '馬', 鱼: '魚',
  鸟: '鳥', 龙: '龍', 凤: '鳳', 风: '風', 云: '雲', 雷: '雷', 冰: '冰', 泉: '泉',
  川: '川', 山: '山', 林: '林', 森: '森', 华: '華', 友: '友', 心: '心', 好: '好',
  喜: '喜', 乐: '樂', 舞: '舞', 鼓: '鼓', 安: '安', 宁: '寧', 福: '福', 吉: '吉',
  归: '歸', 来: '來', 去: '去', 出: '出', 入: '入', 望: '望', 见: '見', 光: '光',
  明: '明', 旦: '旦', 暮: '暮', 星: '星', 日: '日', 月: '月', 火: '火', 玉: '玉',
  象: '象', 鹿: '鹿', 虎: '虎', 犬: '犬', 牛: '牛', 羊: '羊', 家: '家', 室: '室',
  邑: '邑', 工: '工', 休: '休', 宿: '宿', 岁: '歲', 灵: '靈', 贝: '貝', 听: '聽', 讯: '訊',
};

const REVERSE_TRAD_TO_SIMP: Record<string, string> = Object.fromEntries(
  Object.entries(SIMP_TO_TRAD).map(([simp, trad]) => [trad, simp])
);

// Layer 2: CJK semantic-radical fallback for unseen modern Chinese/Kanji terms
const CHAR_SEMANTIC_FALLBACK: Record<string, string> = {
  怒: '火', 恐: '心', 悲: '哭', 愁: '心', 闷: '困', 慌: '心', 急: '心', 烦: '火', 羞: '心', 愧: '心', 惨: '哭', 痛: '疾', 苦: '哭',
  吵: '噪', 喊: '噪', 叫: '口', 吼: '噪', 叹: '口', 嘲: '口', 讽: '言', 说: '言', 谈: '言', 讲: '言', 诉: '言', 议: '言', 论: '言', 斥: '訊', 责: '訊', 赞: '嘉',
  跑: '走', 追: '走', 逃: '走', 赶: '步', 逛: '步', 踢: '步', 跳: '舞', 打: '伐', 推: '伐', 拍: '舞',
  睡: '宿', 躺: '休', 醒: '旦', 醉: '酒', 买: '貝', 卖: '貝', 赔: '貝', 赚: '貝', 贵: '貝', 穷: '困',
  冷: '冰', 冻: '冰', 凉: '風', 热: '火', 烤: '火', 烧: '火', 炒: '鼎', 晒: '日', 暖: '日', 暗: '月', 晚: '月', 黑: '月',
  盯: '見', 瞧: '見', 瞪: '見', 闻: '聽', 啃: '食', 咬: '口', 吞: '食', 吸: '饮', 喝: '饮', 写: '典', 画: '典', 涂: '典',
};

const TIME_BREAK: Record<LangCode, RegExp> = {
  zh: /(?:后来|然后|随后|接着|之后|可是|但是|但|却|于是|所以|虽然|而且|突然|忽然)/gu,
  en: /(?:\band then\b|\bbut\b|\blater\b|\bafterward[s]?\b|\bthen\b|\bwhile\b|\bsuddenly\b|\bbecause\b)/giu,
  fr: /\b(?:mais|puis|ensuite|plus tard|pendant|soudain|alors)\b/giu,
  de: /\b(?:aber|dann|später|danach|plötzlich|während|weil)\b/giu,
  es: /\b(?:pero|luego|más tarde|después|mientras|de repente|entonces)\b/giu,
  ja: /(?:しかし|その後|それから|あとで|けれど|すると|突然)/gu,
  ru: /(?:^|\s)(?:потом|затем|позже|но|однако|вдруг|когда|потому что)(?=\s|$)/giu,
};

const NEGATION_WORD: Record<LangCode, RegExp> = {
  zh: /^(?:没|没有|未|未曾|不|不是|并非|并无|无|别)$/u,
  en: /^(?:no|not|never|without|\w+n['’]t)$/iu,
  fr: /^(?:ne|n|pas|jamais|sans|aucun|aucune)$/iu,
  de: /^(?:nicht|kein(?:e[nmrs]?)?|nie|ohne)$/iu,
  es: /^(?:no|nunca|jamás|sin|ningún|ninguna)$/iu,
  ja: /^(?:ない|なかった|ません|ず|ぬ)$/u,
  ru: /^(?:не|нет|никогда|без)$/iu,
};

const STOP = /^(?:我|你|他|她|它|您|们|的|了|着|过|在|是|有|就|都|也|很|太|真|还|又|只|把|被|给|从|向|往|对|于|而|之|和|与|跟|一起|周末|刚才|时候|突然|但是|可是|却|但|后来|然后|随后|接着|之后|于是|所以|虽然|而且|忽然|吗|呢|吧|啊|哦|呀|么|个|条|张|杯|碗|顿|件|次|天|日子|今天|昨日|明日|明天|昨天|现在|这里|那里|一下|一点|非常|什么|怎么|i|me|my|mine|we|our|you|your|he|she|it|they|their|a|an|the|in|on|at|to|of|for|by|from|with|as|is|was|are|were|be|been|being|am|have|had|has|do|did|does|this|that|there|here|very|really|today|yesterday|tomorrow|un|une|le|la|les|du|de|des|je|tu|il|elle|nous|vous|et|est|dans|sur|pour|avec|der|die|das|ein|eine|ich|du|er|sie|wir|und|ist|war|mit|auf|el|la|los|las|un|una|yo|tu|el|ella|y|es|en|con|por|para|私|僕|わたし|あなた|今日|昨日|明日|は|が|を|に|で|と|の|も|へ|から|まで|です|ます|た|だ|て|я|мы|ты|вы|он|она|оно|они|меня|мне|мной|мой|моя|мое|наш|в|во|на|под|над|у|к|по|из|от|с|со|о|об|про|для|и|а|но|или|что|это|как|так|очень|сегодня|вчера|завтра|потом|затем|позже|был|была|было|были)$/iu;

const key = (word: string) =>
  word
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ß/g, 'ss')
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[\s\u3000]+/g, ' ')
    .trim();

const WORD_MAPS = new Map<LangCode, Map<string, string>>();
const SEGMENTERS = new Map<LangCode, Intl.Segmenter>();

function getWordMap(lang: LangCode): Map<string, string> {
  const cached = WORD_MAPS.get(lang);
  if (cached) return cached;
  const map = new Map<string, string>();
  for (const concept of SEMANTIC_CONCEPTS) {
    for (const word of [concept.char, ...concept.keywords[lang]]) {
      const k = key(word);
      if (k && !STOP.test(k)) map.set(k, concept.char);
    }
  }
  for (const [word, char] of Object.entries(EXTRA[lang])) {
    map.set(key(word), char);
  }
  WORD_MAPS.set(lang, map);
  return map;
}

function getSegmenter(lang: LangCode): Intl.Segmenter {
  let seg = SEGMENTERS.get(lang);
  if (!seg) {
    seg = new Intl.Segmenter(lang, { granularity: 'word' });
    SEGMENTERS.set(lang, seg);
  }
  return seg;
}

function findAttestedGlyph(char: string, corpus: Map<string, OracleGlyph>): OracleGlyph | null {
  const candidates = [char, EXTRA_SIMP_TO_TRAD[char], SIMP_TO_TRAD[char], REVERSE_TRAD_TO_SIMP[char]].filter(Boolean) as string[];
  for (const ch of candidates) {
    const g = corpus.get(ch);
    if (g && g.confidence === 'high' && g.paths.length) return g;
  }
  return null;
}

function resolveWordCandidates(
  rawWord: string,
  lang: LangCode,
  wordMap: Map<string, string>
): { chars: string[]; fromRadicalFallback: boolean } {
  const norm = key(rawWord);
  if (!norm || STOP.test(norm)) return { chars: [], fromRadicalFallback: false };
  const direct = wordMap.get(norm);
  if (direct) return { chars: [direct], fromRadicalFallback: false };

  if (lang === 'ru' && norm.length > 3) {
    const ruStems = [
      norm.replace(/(?:ами|ями|ому|ему|ого|его|ыми|ими|ов|ев|ей|ах|ях|ам|ям|ой|ою|ею|ом|ем|у|ю|а|я|е|и|ы)$/iu, ''),
      norm.replace(/(?:ами|ями|ому|ему|ов|ей|ах|ях|ам|ям|ой|ом|ем|у|ю|а|я|е|и|ы)$/iu, 'а'),
    ];
    for (const stem of ruStems) {
      const hit = wordMap.get(stem);
      if (hit) return { chars: [hit], fromRadicalFallback: false };
    }
  } else if (lang !== 'zh' && lang !== 'ja' && norm.length > 3) {
    const stems = [
      norm.replace(/(?:ing|ed|es|er|ly|s)$/i, ''),
      norm.replace(/(?:ed|ing)$/i, 'e'),
      norm.replace(/e$/i, ''),
      norm.replace(/en$/i, ''),
    ];
    for (const stem of stems) {
      const hit = wordMap.get(stem);
      if (hit) return { chars: [hit], fromRadicalFallback: false };
    }
  }

  // Fallback for CJK characters: match single Hanzi directly OR check radical/semantic map
  if ((lang === 'zh' || lang === 'ja') && /[\u4e00-\u9fff]/.test(rawWord)) {
    const chars: string[] = [];
    let rad = false;
    for (const ch of rawWord) {
      if (!/[\u4e00-\u9fff]/.test(ch) || STOP.test(ch)) continue;
      const trad = EXTRA_SIMP_TO_TRAD[ch] || ch;
      if (CHAR_SEMANTIC_FALLBACK[ch] && !wordMap.has(ch)) {
        chars.push(CHAR_SEMANTIC_FALLBACK[ch]);
        rad = true;
      } else {
        chars.push(trad);
      }
    }
    return { chars, fromRadicalFallback: rad };
  }

  return { chars: [], fromRadicalFallback: false };
}

export function buildJournalScene(sentence: string, lang: LangCode, corpus: Map<string, OracleGlyph>): JournalScene {
  const wordMap = getWordMap(lang);
  const segmenter = getSegmenter(lang);
  const normalizedSentence = sentence.normalize('NFKC').trim();
  if (!normalizedSentence) return { beats: [] };

  const beats = normalizedSentence
    .replace(TIME_BREAK[lang], (match) => '，' + match + ' ')
    .split(/[，,；;。.!?！？\n]+/u)
    .map((text) => text.trim())
    .filter(Boolean);

  const built = beats.map((text) => {
    const glyphs: DiaryGlyph[] = [];
    const seen = new Set<string>();
    const parts = Array.from(segmenter.segment(text)).filter((part) => part.isWordLike);
    let skipNegated = 0;

    for (let index = 0; index < parts.length; index++) {
      const segText = parts[index].segment;

      if (NEGATION_WORD[lang].test(key(segText))) {
        skipNegated = 2;
        continue;
      }
      if ((lang === 'zh' || lang === 'ja') && /^(?:没有|没|不|未)/.test(segText) && segText.length <= 4) {
        skipNegated = segText.length === 1 ? 2 : 0;
        continue;
      }

      let matchedLength = 1;
      let resolvedChars: string[] = [];
      let matchedWord = segText;
      let fromRadicalFallback = false;

      for (let count = Math.min(4, parts.length - index); count > 0; count--) {
        const phrase = text.slice(
          parts[index].index,
          parts[index + count - 1].index + parts[index + count - 1].segment.length
        );
        const directHit = wordMap.get(key(phrase));
        if (directHit) {
          resolvedChars = [directHit];
          matchedWord = phrase;
          matchedLength = count;
          break;
        }
        if (count === 1) {
          const res = resolveWordCandidates(phrase, lang, wordMap);
          resolvedChars = res.chars;
          fromRadicalFallback = res.fromRadicalFallback;
          matchedWord = phrase;
        }
      }

      if (skipNegated > 0) {
        if (resolvedChars.length > 0) {
          skipNegated = 0;
          index += matchedLength - 1;
          continue;
        }
        skipNegated -= 1;
        continue;
      }

      for (const char of resolvedChars) {
        const glyph = findAttestedGlyph(char, corpus);
        if (!glyph) continue;
        if (!seen.has(glyph.char)) {
          seen.add(glyph.char);
          const bridgeKey = BRIDGE_TRIGGERS[key(matchedWord)];
          glyphs.push({
            word: matchedWord,
            glyph,
            bridgeNote: bridgeKey
              ? BRIDGE_NOTES[bridgeKey]
              : fromRadicalFallback
                ? BRIDGE_NOTES.radical
                : undefined,
          });
        }
        if (glyphs.length === 6) break;
      }

      index += matchedLength - 1;
      if (glyphs.length === 6) break;
    }

    // If authority/scold scene (君/尹 + 噪/訊) involves "me/I" ("我"), pair bowed 臣 opposite 君/尹!
    const hasAuthority = glyphs.some((g) => g.glyph.char === '君' || g.glyph.char === '尹');
    const mentionsSelf = /(?:我|me\b|my\b|myself\b|私|僕|\b(?:я|меня|мне|мной)\b)/iu.test(text);
    if (hasAuthority && mentionsSelf && !seen.has('臣')) {
      const subGlyph = findAttestedGlyph('臣', corpus);
      if (subGlyph) {
        glyphs.push({ word: { zh: '我', en: 'me', fr: 'moi', de: 'ich', es: 'yo', ja: '私', ru: 'я' }[lang], glyph: subGlyph, bridgeNote: BRIDGE_NOTES.workerSelf });
      }
    }

    return { text, glyphs };
  });

  // Layer 3 Safety Floor: if no beat found any concrete glyph at all (pure filler), anchor the final beat with attested emotional/atmospheric glyph so canvas is never blank
  const anyGlyph = built.some((b) => b.glyphs.length > 0);
  if (!anyGlyph && built.length > 0) {
    const anchor = findAttestedGlyph('心', corpus) || findAttestedGlyph('日', corpus);
    if (anchor) {
      built[0].glyphs.push({
        word: built[0].text.slice(0, 8),
        glyph: anchor,
        bridgeNote: BRIDGE_NOTES.radical,
      });
    }
  }

  return { beats: built };
}
