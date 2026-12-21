import { DailyOracleEntry, LangCode, OracleGlyph } from '../types/oracle';

import dailyTranslations from './dailyTranslations.json';
import { EXTRA_FLAGSHIP_EXHIBITS } from './extraFlagshipExhibits';
import { EXHIBITION_EPOCH, getMonthlyTheme } from './monthlyThemes';
import oracleCorpusData from './oracleCorpus.json';
import { SIMP_TO_TRAD, YINXU_SITES } from './semanticHub';
import { lookupStandardGlyph } from '../utils/glyphDictionary';

type DailySeed = {
  char: keyof typeof dailyTranslations;
  pit: string;
  era: string;
  category: 'relic' | 'story' | 'landmark' | 'life';
  featureImage: string;
  featureCredit: string;
  inscriptionQuote?: string;
  titleZh: string;
  titleEn: string;
  reflZh: string;
  reflEn: string;
  noteZh: string;
  noteEn: string;
  featTitleZh: string;
  featTitleEn: string;
  featStoryZh: string;
  featStoryEn: string;
};

const RAW_31_DAYS: DailySeed[] = [
  {
    char: '旦',
    pit: 'Pit YH127 · Xiaotun, Anyang',
    era: 'Wu Ding Period · c. 1250 BCE',
    category: 'story',
    featureImage: './assets/anyang/oracle-plastron-museum.jpg',
    featureCredit: 'National Museum of Chinese Writing, Anyang (Wikimedia Commons)',
    inscriptionQuote: '甲申卜，殻貞：今日至旦其雨？',
    titleZh: '旦 · 洹水初日',
    titleEn: 'Dawn Over the Huan River',
    reflZh: '一轮太阳刚跃出大地横线之上。今日宜静心启程，晨光初绽时万物早已明晰。',
    reflEn: 'A round sun lifting just above a straight horizon line—clarity arrives before the day grows noisy.',
    noteZh: '1936 年出土于安阳殷墟 YH127 甲骨窖穴，该窖穴一次性出土刻辞甲骨 17,096 片。',
    noteEn: 'Excavated in 1936 from Pit YH127 alongside 17,096 inscribed tortoise shells.',
    featTitleZh: '甲骨之都 · 3,200 年前的清晨之问',
    featTitleEn: 'Morning Inquiry in the Shang Capital',
    featStoryZh: '三千年前小屯宫殿区的贞人在黎明前洁净龟甲，只为向天问一句“到明早天亮会下雨吗”。中国文字博物馆今天依然静立于安阳洹水之畔，守护着文字与时间的起点。',
    featStoryEn: 'Before dawn at Xiaotun Palace, scribes cleansed tortoise shells to ask whether rain would fall by sunrise—preserved today along the Huan River in Anyang.',
  },
  {
    char: '鼎',
    pit: 'Wuguan Village · Anyang',
    era: 'Late Shang · c. 1200 BCE',
    category: 'relic',
    featureImage: './assets/anyang/houmuwu-ding.jpg',
    featureCredit: 'Houmuwu Ding, National Museum of China (Wikimedia Commons)',
    inscriptionQuote: '后母戊（铸铭于鼎腹内壁）',
    titleZh: '鼎 · 镇国重器之铭',
    titleEn: 'The Bronze Cauldron of Weight',
    reflZh: '双耳立于四足之上，承载一诺千钧的分量与青铜时代的沉着秩序。',
    reflEn: 'Grounded legs and twin handles—carrying the gravity of promises kept and bronze-age poise.',
    noteZh: '重达 832.8 公斤的世界青铜器之冠「后母戊鼎」即铸造并出土于安阳武官村。',
    noteEn: 'The 832.8 kg Houmuwu Ding—heaviest ancient bronze vessel known—was cast and unearthed in Anyang.',
    featTitleZh: '镇馆国宝 · 832.8 公斤后母戊鼎',
    featTitleEn: 'Houmuwu Ding · Monumental Royal Bronze',
    featStoryZh: '高 133 厘米、重逾八百公斤，商王为祭祀母亲「戊」动用二十余座陶范、数百工匠协同浇铸。鼎耳双虎噬人纹与夔龙纹至今仍展现着安阳冶铸业巅峰。',
    featStoryEn: 'Cast in Anyang with dozens of clay piece-molds for royal ancestral rites to Queen Wu, its twin tigers and dragons mark the zenith of Shang bronze metallurgy.',
  },
  {
    char: '安',
    pit: 'Xiaotun Core · Anyang',
    era: 'Late Shang · c. 1200 BCE',
    category: 'landmark',
    featureImage: './assets/anyang/writing-museum.jpg',
    featureCredit: 'National Museum of Chinese Writing, Anyang (Wikimedia Commons)',
    inscriptionQuote: '丁卯卜，爭貞：王夕安？',
    titleZh: '安 · 屋檐庇佑与安阳之名',
    titleEn: 'Sanctuary & The Name of Anyang',
    reflZh: '屋顶之下女子安坐，正是甲骨文故乡「安阳」的首字。愿心有栖居，风雨不惊。',
    reflEn: 'A figure seated peacefully beneath a roof—bearing the opening character of Anyang itself.',
    noteZh: '商王夜间常占“王夕安？”（今夜安寝否），安阳因坐落洹水南岸得名“安阳”。',
    noteEn: 'Shang kings often divined “Will the king rest safely tonight?”—echoed in the city name Anyang.',
    featTitleZh: '安阳地标 · 中国文字博物馆',
    featTitleEn: 'Landmark · National Museum of Chinese Writing',
    featStoryZh: '位于安阳东区的金顶饕餮建筑群，外墙悬雕「字」母徽记，内藏甲骨、金文、简帛与历代汉字体系，是全球唯一一座以“文字”为主题的国家级博物馆。',
    featStoryEn: 'Crowned with bronze-inspired eaves in Anyang, this national museum traces the full arc from Shang oracle bones to modern script.',
  },
  {
    char: '鳥',
    pit: 'Tomb M5 of Fu Hao · Anyang',
    era: 'Wu Ding Period · c. 1200 BCE',
    category: 'relic',
    featureImage: './assets/anyang/fuhao-owl-zun.jpg',
    featureCredit: 'Fu Hao Owl-Shaped Zun, Henan Museum (Wikimedia Commons)',
    inscriptionQuote: '辛巳卜，貞：登婦好三千，登旅萬，呼伐羌。',
    titleZh: '鳥 · 妇好鸮尊之威',
    titleEn: 'Owl Zun of Queen-General Fu Hao',
    reflZh: '鸮鸟双足昂首稳立，于夜色中洞悉四方；沉静观察比盲目疾飞更有力量。',
    reflEn: 'The bronze owl stands poised through nightfall—quiet discernment sees farther than haste.',
    noteZh: '1976 年安阳殷墟妇好墓出土的一对青铜鸮尊，铸有「婦好」铭文。',
    noteEn: 'Unearthed intact from Tomb M5 in Anyang, inscribed inside with the royal title Fu Hao.',
    featTitleZh: '巾帼传奇 · 妇好青铜鸮尊',
    featTitleEn: 'Queen-General Fu Hao’s Bronze Owl',
    featStoryZh: '商代将领与王后妇好曾率一万三千大军征战，是甲骨文里最耀眼的女性英雄。鸮尊以猫头鹰为形，古人视鸮为夜战智勇与通灵神鸟。',
    featStoryEn: 'Leader of 13,000 Shang troops in oracle inscriptions, Fu Hao honored the owl as a fearless guardian of night vigilance and strategy.',
  },
  {
    char: '車',
    pit: 'Chariot Pit · Xiaotun, Anyang',
    era: 'Late Shang · c. 1150 BCE',
    category: 'story',
    featureImage: './assets/anyang/yinxu-chariot.jpg',
    featureCredit: 'Shang Chariot from Yinxu, Anyang (Wikimedia Commons)',
    inscriptionQuote: '癸巳卜，殻貞：旬亡禍？王占曰：有祟！五日丁酉，王車弗振，坠……',
    titleZh: '車 · 史上最早车祸记事',
    titleEn: 'The Earliest Recorded Chariot Mishap',
    reflZh: '双轮辐条、车厢与轭具清晰可辨。行路千万里，切记稳驭当下、防患未然。',
    reflEn: 'Twin spoked wheels and wooden yoke carved directly on bone—steady hands govern every journey.',
    noteZh: '菁二刻辞（小屯出土）详录了商王武丁打猎途中两车相撞翻车、小臣坠伤的奇闻。',
    noteEn: 'An Anyang ox scapula famously records a royal hunting chariot collision over 3,200 years ago.',
    featTitleZh: '甲骨奇闻 · 三千年前的“交通事故报告”',
    featTitleEn: 'A 3,200-Year-Old Royal Chariot Accident',
    featStoryZh: '武丁曾预言“十天内恐有惊险”，五天后田猎追逐犀牛时，小臣所驾战车失控撞上王车，将王子央甩下车辕——这段惊险瞬间被刻上牛骨流传至今。',
    featStoryEn: 'King Wu Ding predicted trouble within ten days; five days later, an escort chariot collided with the royal carriage during a rhino hunt—immortalized on bone.',
  },
  {
    char: '鳳',
    pit: 'Tomb of Fu Hao · Anyang',
    era: 'Wu Ding Period · c. 1200 BCE',
    category: 'relic',
    featureImage: './assets/anyang/fuhao-jade-phoenix.jpg',
    featureCredit: 'Shang Jade Phoenix, Fu Hao Tomb (Wikimedia Commons)',
    inscriptionQuote: '甲戌卜，其寧風，三羊三犬三豕。',
    titleZh: '鳳 · 玉凤与商代之风',
    titleEn: 'The Jade Phoenix & Four Winds',
    reflZh: '冠羽华美、长尾卷曲。在商代甲骨文中，“凤”与“风”同源——好风总会送来远信。',
    reflEn: 'Plumed crest and sweeping tail—to Shang scribes, phoenix and wind shared one living sign.',
    noteZh: '妇好墓出土黄褐色和田玉凤，首冠短翎、回首顾盼，工艺与甲骨文「鳳」字宛若孪生。',
    noteEn: 'Carved from nephrite jade in Tomb M5, mirroring the plumed lines of the oracle glyph 鳳.',
    featTitleZh: '殷墟美玉 · 妇好墓黄玉凤佩',
    featTitleEn: 'Treasure · Jade Phoenix of Tomb M5',
    featStoryZh: '这件珍稀玉凤佩长仅十余厘米，却用阴刻双勾技法琢出层层羽翼。商代人相信四方之风各有神名，风来之时如同凤鸟振翅掠过中原。',
    featStoryEn: 'Carved with crisp double-line incisions, this nephrite phoenix reflects the Shang belief that sacred winds blew from the wings of the celestial bird.',
  },
  {
    char: '雨',
    pit: 'Pit YH127 · Royal Weather Archive',
    era: 'Wu Ding Period · c. 1250 BCE',
    category: 'story',
    featureImage: './assets/anyang/ox-oracle-bone.jpg',
    featureCredit: 'Shang Ox Bone Oracle Inscription (Wikimedia Commons)',
    inscriptionQuote: '乙卯卜，爭貞：今日其雨？',
    titleZh: '雨 · 商王祈雨之兆',
    titleEn: 'Rain From the Shang Sky',
    reflZh: '天穹横线之下雨点垂落。古人看云卜雨与今日看预报一样，都是对大地作息的深情。',
    reflEn: 'Vault of heaven releasing falling drops—looking up to the sky unites ancient kings with us today.',
    noteZh: '殷墟甲骨中，“今日其雨 / 不其雨”是占比最庞大的自然主题卜辞之一。',
    noteEn: 'Weather forecasts (“Will it rain today?”) form one of the largest clusters in Anyang archives.',
    featTitleZh: '牛骨天书 · 商代的实时天气档案',
    featTitleEn: 'Anyang’s Royal Meteorological Archive',
    featStoryZh: '商王不仅问明天会不会下雨，还要连续追问“从东边落雨还是西边落雨”“雨势足以润泽麦田吗”，并将真实落雨验辞仔细追刻在牛肩胛骨上。',
    featStoryEn: 'Diviners tracked rain direction and harvest moisture daily, later etching verification notes when the clouds actually broke.',
  },
  {
    char: '易',
    pit: 'Youli City · Tangyin, Anyang',
    era: 'Late Shang · c. 1060 BCE',
    category: 'landmark',
    featureImage: './assets/anyang/youli-city.jpg',
    featureCredit: 'Youli City Zhouyi Site, Anyang (Wikimedia Commons)',
    inscriptionQuote: '日多陰 / 易（日月交替变化之象）',
    titleZh: '易 · 羑里演易之地',
    titleEn: 'Youli City · Birthplace of Zhouyi',
    reflZh: '云日交替变幻不定。世事流动恰如阴阳相推，顺应变化便能从容破局。',
    reflEn: 'Sunlight shifting past cloud—change is not chaos, but the natural hinge of new momentum.',
    noteZh: '距安阳殷墟南约 20 公里的汤阴羑里城，相传为周文王拘囚七载演绎六十四卦之所。',
    noteEn: 'Just south of Anyang lies Youli City, traditional site where King Wen arranged the 64 Zhouyi hexagrams.',
    featTitleZh: '安阳南翼 · 汤阴羑里城《周易》发源地',
    featTitleEn: 'Anyang Landmark · Youli City of the I Ching',
    featStoryZh: '被商王纣囚于羑里的七年岁月里，姬昌将上古八卦推演为《周易》六十四卦。安阳一城既孕育了甲骨文字，也见证了《易经》哲学成型。',
    featStoryEn: 'Here near Anyang, the archaic eight trigrams were woven into the 64 hexagrams—making Anyang home to both Oracle Bone Script and the Zhouyi.',
  },
  {
    char: '爵',
    pit: 'Xiaotun Bronze Workshop · Anyang',
    era: 'Late Shang · c. 1200 BCE',
    category: 'life',
    featureImage: './assets/anyang/shang-bronze-jue.jpg',
    featureCredit: 'Shang Bronze Jue Libation Vessel (Wikimedia Commons)',
    inscriptionQuote: '丁亥卜，酌鬯于祖乙。',
    titleZh: '酒 · 青铜爵与郁鬯礼酿',
    titleEn: 'Bronze Jue & Spiced Sacrificial Ale',
    reflZh: '长流尖尾，三足承托，商代人举爵不仅为欢饮，更以醇厚郁金香酒通神敬先。',
    reflEn: 'Three slender legs and a pouring spout—ceremonial ale bound kinship with ancestral memory.',
    noteZh: '殷墟遗址出土大量青铜爵、觚与酿酒陶器，印证《尚书》所载商代浓厚的酿酒习俗。',
    noteEn: 'Countless bronze Jue goblets from Anyang bear witness to the Shang craft of spiced millet ale.',
    featTitleZh: '殷商生活 · 青铜爵里的黑黍香酒',
    featTitleEn: 'Shang Life · Millet Ale in Bronze Jue',
    featStoryZh: '商代祭礼用黑黍加郁金香草酿造「鬯」酒，置入三足青铜爵中温热后敬献。饮前以爵柱抑住酒沫，饮后余香敬天地，礼节考究非凡。',
    featStoryEn: 'Brewed from black millet and aromatic herbs, royal libations were gently warmed over embers in tripod bronze Jue vessels.',
  },
  {
    char: '高',
    pit: 'Wenfeng Pagoda · Old City, Anyang',
    era: 'Five Dynasties – Ming · Anyang Heritage',
    category: 'landmark',
    featureImage: './assets/anyang/wenfeng-pagoda.jpg',
    featureCredit: 'Wenfeng Pagoda, Anyang (Wikimedia Commons)',
    inscriptionQuote: '辛未卜，登于高邑，亡災？',
    titleZh: '高 · 文峰塔与古城天际线',
    titleEn: 'Lofty Tower & Anyang Skyline',
    reflZh: '台基之上一座飞檐高楼矗立。偶尔登高远望，喧嚣琐碎都会在视野里变小。',
    reflEn: 'Pitched roof rising above a stepped terrace—step onto higher ground to regain perspective.',
    noteZh: '始建于五代、明代重修的安阳文峰塔上宽下窄如伞盖，是安阳老城千年文运地标。',
    noteEn: 'Unique umbrella-tiered Wenfeng Pagoda anchors Anyang’s historic skyline to this day.',
    featTitleZh: '安阳名胜 · 上宽下窄的奇塔文峰塔',
    featTitleEn: 'Landmark · Wenfeng Pagoda of Anyang',
    featStoryZh: '文峰塔自下而上逐层放宽、宛若一柄青砖巨伞矗立于安阳古城中心，登塔可南望汤阴羑里、北眺殷墟洹水，连接商代与明清烟火。',
    featStoryEn: 'Unusual for expanding rather than tapering upward, Wenfeng Pagoda offers sweeping views from ancient Yinxu across the Anyang plain.',
  },
  {
    char: '馬',
    pit: 'South Xiaotun Chariot Pit · Anyang',
    era: 'Late Shang · c. 1150 BCE',
    category: 'relic',
    featureImage: './assets/anyang/yinxu-chariot-pit.jpg',
    featureCredit: 'Yinxu Chariot Sacrificial Pit, Anyang (Wikimedia Commons)',
    inscriptionQuote: '甲辰卜，王往逐白馬？',
    titleZh: '馬 · 殷墟车马坑之雄姿',
    titleEn: 'Royal Steeds of the Yinxu Chariot Pit',
    reflZh: '昂首长鬃、目大足健。保持良驹的敏锐与奔劲，方能穿越大片原野。',
    reflEn: 'Flowing mane and swift hooves etched in profile—vitality carried cleanly across open plains.',
    noteZh: '殷墟出土多座双马单辕战车坑，车轮十八至二十六辐，轮径逾一米四，工艺惊人。',
    noteEn: 'Anyang’s chariot pits reveal two-horse timber carriages with 18–26 delicate spokes.',
    featTitleZh: '考古现场 · 原地封存的殷墟车马坑',
    featTitleEn: 'Site Feature · The Yinxu Chariot Sacrificial Pit',
    featStoryZh: '战车与双马在三千年前原位埋入黄土，木质车舆虽化为土痕，却完整拓印出铜泡饰、马衔马镳与八尺车轮轮廓，震撼了整部东方车乘史。',
    featStoryEn: 'Though timber decayed over three millennia, bronze fittings and soil impressions preserve the exact posture of Shang warhorses.',
  },
  {
    char: '友',
    pit: 'Huayuanzhuang East Pit · Anyang',
    era: 'Wu Ding Period · c. 1200 BCE',
    category: 'story',
    featureImage: './assets/anyang/bronze-simuwu-copy.jpg',
    featureCredit: 'Yinxu Bronze Replication, Anyang (Wikimedia Commons)',
    inscriptionQuote: '子卜，呼友共田，獲鹿五。',
    titleZh: '友 · 并肩同往',
    titleEn: 'Two Hands Moving Together',
    reflZh: '两只同向伸出的右手并肩而行，不需多言修饰便道尽信赖与同行。',
    reflEn: 'Two right hands aligned side by side—true companionship needs no ornament.',
    noteZh: '花园庄东地“子”卜辞记载了非王室贵族呼友同游、互赠玉器的生动日常。',
    noteEn: 'The Huayuanzhuang “Prince” archive documents warm invitations to friends for hunts and feasts.',
    featTitleZh: '花东甲骨 · 商代贵族青年的日常日记',
    featTitleEn: 'Huayuanzhuang East · A Shang Prince’s Diary',
    featStoryZh: '不同于严肃的商王卜辞，“花东”500 余片完整龟甲里记录了王子邀请好友打猎、为朋友病愈祈福、甚至问“今天要请客吃什么”的鲜活日常。',
    featStoryEn: 'Unlike royal state records, the Huayuanzhuang prince’s shells record friendly hunts, banquets, and prayers for companions’ health.',
  },
  {
    char: '明',
    pit: 'Pit YH127 · Anyang',
    era: 'Wu Ding Period · c. 1250 BCE',
    category: 'story',
    featureImage: './assets/anyang/oracle-plastron-museum.jpg',
    featureCredit: 'National Museum of Chinese Writing (Wikimedia Commons)',
    inscriptionQuote: '癸酉卜，明雨？夕其明？',
    titleZh: '明 · 日月交辉',
    titleEn: 'Sun & Moon in Resonance',
    reflZh: '日与月并悬于骨面，当昼夜两种节奏彼此成全，便生出澄澈光明。',
    reflEn: 'Two cosmic lights beside each other—illumination arrives when opposite rhythms cooperate.',
    noteZh: '殷墟卜辞中，“明”既指天体清明，也专指破晓启祭的吉时。',
    noteEn: 'In Shang records, 明 also marked the crisp morning light before royal rituals.',
    featTitleZh: '甲骨天象 · 三千年前的日食“日有食之”',
    featTitleEn: 'Ancient Astronomy · Solar & Lunar Records',
    featStoryZh: '安阳殷墟甲骨保存了人类最早一批有准确干支日期的日食、月食与新星记录，“日又戠（食）”“新大星并火”至今仍能用来校准夏商周绝对年代！',
    featStoryEn: 'Dated to exact Ganzhi days, Anyang eclipse records remain key anchors in modern astronomical chronology.',
  },
  {
    char: '龍',
    pit: 'Xiaotun Palace Site · Anyang',
    era: 'Late Shang · c. 1220 BCE',
    category: 'life',
    featureImage: './assets/anyang/fuhao-jade-dragon.jpg',
    featureCredit: 'Shang Jade Dragon, Fu Hao Tomb (Wikimedia Commons)',
    inscriptionQuote: '甲辰卜，求年于龍？',
    titleZh: '龍 · 商人心中的司雨神灵',
    titleEn: 'Dragon · Spirit of Rising Waters',
    reflZh: '辛角曲身、鳞尾蜿蜒，象征春雷涌水时的无穷生机。',
    reflEn: 'Crowned horn and coiling body—emblem of spring thunder and surging river life.',
    noteZh: '妇好墓曾出土盘曲精致的商代玉龙玦，与甲骨文「龍」的字头几乎完全重合。',
    noteEn: 'Jade dragon pendants from Tomb M5 closely echo the coiled silhouette of the oracle glyph 龍.',
    featTitleZh: '玉器微雕 · 商代的「龙」还长什么样',
    featTitleEn: 'Shang Life · Early Silhouettes of the Dragon',
    featStoryZh: '商代甲骨的「龍」字尚未定型为后世五爪长龙，而是头戴“辛”形平顶王冠、张口卷尾的盘曲灵兽，常见于祈雨、求丰收卜辞与玉饰。',
    featStoryEn: 'Early Shang dragons wore a distinct crown and curled effortlessly—appearing both on rain-prayer bones and carved jade.',
  },
  {
    char: '象',
    pit: 'Wuguan & Xibeigang · Anyang',
    era: 'Wu Ding Period · c. 1200 BCE',
    category: 'story',
    featureImage: './assets/anyang-yinxu-map.jpg',
    featureCredit: 'Anyang Yinxu Archaeological Site Overview',
    inscriptionQuote: '今夕其雨？王逐象，獲？',
    titleZh: '象 · 河南简称“豫”的殷商记忆',
    titleEn: 'Elephants Roaming Ancient Anyang',
    reflZh: '长鼻垂地、大耳阔步——原来三千年前的安阳曾水草丰美、野象成群。',
    reflEn: 'Sweeping trunk and heavy stride—three millennia ago, wild elephants roamed Anyang’s riverbanks.',
    noteZh: '殷墟西北冈祭祀坑曾出土完整的亚洲象骨骸，“人牵大象”正是河南简称“豫”字本义。',
    noteEn: 'Actual Asian elephant skeletons buried at Anyang explain Henan’s emblem “豫” (person leading elephant).',
    featTitleZh: '气候密码 · 安阳为什么出产完整象坑',
    featTitleEn: 'Climate Memory · Why Elephants Lived in Anyang',
    featStoryZh: '商代中原气候比今天温暖湿润约 2°C，安阳洹河湿地竹林繁茂，不仅野生亚洲象出没，商王还会驯养战象与礼象——“豫州”的“豫”便由此而来。',
    featStoryEn: 'Warm, lush Shang wetlands allowed royal courts to tame elephants in Anyang—birthing the modern province symbol 豫.',
  },
  {
    char: '星',
    pit: 'Pit YH127 · Anyang',
    era: 'Wu Ding Period · c. 1250 BCE',
    category: 'story',
    featureImage: './assets/anyang/ox-oracle-bone.jpg',
    featureCredit: 'Shang Ox Bone Inscription (Wikimedia Commons)',
    inscriptionQuote: '七日己巳夕，出（有）新大星並火。',
    titleZh: '星 · 七日新大星并火',
    titleEn: 'New Great Star Beside Antares',
    reflZh: '三点明晶并聚成星。仰望同一片夜空的人，隔着三千年依然心意相通。',
    reflEn: 'Three bright celestial sparks—shared night skies connect observers across three millennia.',
    noteZh: '甲骨载录「新大星並火」被公认为人类历史上最早的超新星/新星观测实录之一。',
    noteEn: 'The Anyang inscription recording a “new great star beside Fire (Antares)” is among humanity’s oldest nova sightings.',
    featTitleZh: '天文宝库 · 三千年前的超新星爆发目击',
    featTitleEn: 'Celestial Record · Nova Sighting at Yinxu',
    featStoryZh: '天文学家对照碳十四测年发现，商人在安阳夜空记录的这颗突然亮起、紧邻天蝎座心宿二（“火”）的亮星，比西方文字天文记录早了整整上千年。',
    featStoryEn: 'Recorded long before Greek star catalogs, Shang observers noted a sudden brilliant star flaring beside red Antares.',
  },
  {
    char: '虎',
    pit: 'Xiaotun & Houjiazhuang · Anyang',
    era: 'Late Shang · c. 1200 BCE',
    category: 'relic',
    featureImage: './assets/anyang/fuhao-jade-tiger.jpg',
    featureCredit: 'Shang Jade Tiger, Fu Hao Tomb (Wikimedia Commons)',
    inscriptionQuote: '壬子卜，王逐虎，獲？',
    titleZh: '虎 · 商代青铜虎纹与勇略',
    titleEn: 'The Bronze Tiger of Shang',
    reflZh: '利齿班纹、尾端回卷；真正的威严不是虚张声势，而是蓄势待发的定力。',
    reflEn: 'Striped flank and poised jaw—true courage lies in coiled stillness before action.',
    noteZh: '安阳殷墟出土的青铜大鼎耳部与石磬皆常见张口虎纹，“司母戊”鼎耳即有双虎食人首纹。',
    noteEn: 'Twin tiger reliefs adorn the monumental ears of Anyang’s Houmuwu Ding.',
    featTitleZh: '青铜图腾 · 鼎耳上的双虎神威',
    featTitleEn: 'Bronze Motif · Twin Tigers on Royal Vessels',
    featStoryZh: '商代人将虎视为沟通天地山林的猛灵，不仅铸上大鼎双耳、石磬声腔，武士发兵前也常在甲骨问“今日遇虎，王其射之否”。',
    featStoryEn: 'Revered as a bridge between mountain spirits and royal courage, the tiger guards ritual vessels and stone chimes alike.',
  },
  {
    char: '火',
    pit: 'Pit YH127 · Anyang Firing Hearths',
    era: 'Wu Ding Period · c. 1250 BCE',
    category: 'life',
    featureImage: './assets/anyang/bronze-simuwu-copy.jpg',
    featureCredit: 'Shang Bronze Casting Tradition (Wikimedia Commons)',
    inscriptionQuote: '丙寅卜，燎于土，三牛。',
    titleZh: '火 · 灼骨与范铸青铜的火候',
    titleEn: 'Sacred Fire of Shell and Bronze',
    reflZh: '三朵跃动的火舌向上升腾；恰如人生淬炼，守住内里的真金不怕火候考验。',
    reflEn: 'Three leaping tongues of flame—heat reveals the hidden crack and refines molten bronze.',
    noteZh: '商代安阳苗圃北地曾发现大规模青铜冶铸作坊，熔铜炉温需突破 1100°C。',
    noteEn: 'Excavated Anyang foundries near Miaopu reached over 1,100°C to cast monumental Shang bronzes.',
    featTitleZh: '工匠奇观 · 安阳苗圃北地千度青铜炉火',
    featTitleEn: 'Foundry Wonder · 1,100°C Furnaces of Miaopu',
    featStoryZh: '不仅烧甲需要荆枝火炭精确控温，殷墟南部的巨型铸铜遗址更证明商代工匠早已掌握复杂锡铅青铜合金配比与分铸焊接技艺。',
    featStoryEn: 'Beyond pyromancy embers, Anyang’s sprawling southern foundries mastered high-heat alloys and intricate piece-mold casting.',
  },
  {
    char: '水',
    pit: 'Huan River Bank · Anyang',
    era: 'Shang – Today · Anyang',
    category: 'landmark',
    featureImage: './assets/anyang/wenfeng-pagoda.jpg',
    featureCredit: 'Historic Anyang Waterfront Heritage (Wikimedia Commons)',
    inscriptionQuote: '甲戌卜，涉洹水，亡災？',
    titleZh: '水 · 绕殷墟而流的洹河',
    titleEn: 'Water · The Flowing Huan River',
    reflZh: '蜿蜒主脉伴随奔涌水滴，三千年来洹河一直沿着殷墟北侧静静流向东方。',
    reflEn: 'A winding channel flanked by droplets—the Huan River has framed Yinxu for thirty-two centuries.',
    noteZh: '殷墟之所以选址安阳小屯，正是看重三面环绕宫殿区的天然护城河「洹水」。',
    noteEn: 'Yinxu’s palaces sat nestled inside a natural protective bend of Anyang’s Huan River.',
    featTitleZh: '地理母亲 · 环抱小屯宫殿的三面洹河',
    featTitleEn: 'River Artery · The Huan Bend Around Xiaotun',
    featStoryZh: '商王盘庚迁殷后，洹水不仅供给全城灌溉饮用与制陶用泥，更成为航运粮草与青铜矿料的重要水道，“涉洹亡灾”屡现甲骨之中。',
    featStoryEn: 'Forming a natural moat on three sides of Xiaotun, the Huan carried timber, copper ore, and royal boats directly to the capital.',
  },
  {
    char: '鹿',
    pit: 'Shang Hunting Records · Anyang',
    era: 'Wu Ding Period · c. 1220 BCE',
    category: 'story',
    featureImage: './assets/anyang/ox-oracle-bone.jpg',
    featureCredit: 'Shang Hunting Inscription Bone (Wikimedia Commons)',
    inscriptionQuote: '戊午卜，王田于孟，獲鹿七十有一。',
    titleZh: '鹿 · 商王田猎一次获七十一鹿',
    titleEn: 'Seventy-One Stags in One Royal Hunt',
    reflZh: '分枝长角、回眸灵动，鹿字本身就像一幅剪影壁画。',
    reflEn: 'Branched antlers and alert silhouette—a miniature cave painting carved in five lines.',
    noteZh: '殷墟田猎卜辞常详细统计每次围猎战果，一次竟曾“獲鹿百六十二”。',
    noteEn: 'Anyang hunting bones log meticulous tallies—sometimes over a hundred stags in a single outing.',
    featTitleZh: '林薮生态 · 商代中原居然有麋鹿与犀牛',
    featTitleEn: 'Ancient Ecology · Stags, Bears & Wild Herds',
    featStoryZh: '殷墟卜辞里的猎物清单宛若野生动物园：除了几十上百头鹿，还有野猪、麋、狐甚至水牛与犀。太行山麓与洹水草甸当年曾野性勃发。',
    featStoryEn: 'Oracle tallies read like an ecological survey of ancient Henan, listing deer, boars, elk, and wild bovines along the Taihang foothills.',
  },
  {
    char: '玉',
    pit: 'Tomb of Fu Hao · Anyang',
    era: 'Wu Ding Period · c. 1200 BCE',
    category: 'relic',
    featureImage: './assets/anyang/fuhao-jade-phoenix.jpg',
    featureCredit: 'Nephrite Jade From Fu Hao Tomb (Wikimedia Commons)',
    inscriptionQuote: '己卯卜，取玉于京？',
    titleZh: '玉 · 一墓七百五十五件美玉',
    titleEn: '755 Jades From Tomb M5',
    reflZh: '三块温润玉片以丝绳串联而起；外有光泽，内有坚贞之骨。',
    reflEn: 'Three luminous stones threaded on silk cord—gentle warmth outside, enduring poise within.',
    noteZh: '仅安阳妇好墓一处便出土玉器 755 件，其中和田玉料远自数千里外昆仑山脉而来。',
    noteEn: '755 jade pieces emerged from Fu Hao’s single tomb—some traveling thousands of km from Xinjiang.',
    featTitleZh: '早期丝路 · 穿越四千公里的昆仑和田玉',
    featTitleEn: 'Proto-Silk Road · Khotan Jade Reaches Anyang',
    featStoryZh: '经地质检测，殷墟出土的大批美玉竟然源自新疆和田昆仑山！这说明早在张骞通西域前上千年，玉石交换通道早已隐隐连向安阳殷都。',
    featStoryEn: 'Mineral testing confirms many Anyang jades came from Khotan—proving long-distance trans-Eurasian exchange a millennium before the Han Silk Road.',
  },
  {
    char: '樂',
    pit: 'Yinxu Music & Bronze Chime Archive',
    era: 'Late Shang · c. 1200 BCE',
    category: 'life',
    featureImage: './assets/anyang/houmuwu-ding.jpg',
    featureCredit: 'Shang Ceremonial Court Heritage (Wikimedia Commons)',
    inscriptionQuote: '丁巳卜，奏樂于大甲？',
    titleZh: '樂 · 桑木与双绞丝的礼乐之声',
    titleEn: 'Strings & Chimes of Shang Liturgy',
    reflZh: '双绞丝弦架在木架之上，奏响悦耳琴音——心有所和，处处皆乐。',
    reflEn: 'Twisted silk strings stretched on hardwood—harmony begins when inner strings align.',
    noteZh: '殷墟出土了全套商代五音石磬、三联青铜铙、陶埙与象牙雕排箫。',
    noteEn: 'Anyang tombs yielded complete sets of pentatonic stone chimes, triple bronze nao bells, and bone flutes.',
    featTitleZh: '商颂之声 · 殷墟出土三联青铜大铙与石磬',
    featTitleEn: 'Shang Music · Triple Bronze Nao & Stone Chimes',
    featStoryZh: '商代祭礼并不沉闷：大铙口朝上敲击、石磬刻满虎纹，配合骨笛与鼍鼓（鳄鱼皮鼓）合奏，正是三千年前《诗经·商颂》描述的壮阔雅乐。',
    featStoryEn: 'Archaeological finds of tiger-carved stone chimes and bronze nao bells bring the grand Shang hymns vividly back to life.',
  },
  {
    char: '魚',
    pit: 'Huan River Excavations · Anyang',
    era: 'Late Shang · c. 1200 BCE',
    category: 'life',
    featureImage: './assets/anyang/shang-bronze-jue.jpg',
    featureCredit: 'Shang Banquet Vessel Tradition (Wikimedia Commons)',
    inscriptionQuote: '辛未卜，在洹漁，其獲？',
    titleZh: '魚 · 洹水垂钓与商代玉鱼',
    titleEn: 'Fishing the Huan River & Jade Fish',
    reflZh: '圆目、鳞身、双叉尾摆；在激流之中也能保有一份自在游弋的心境。',
    reflEn: 'Scales and forked tail carved in crisp motion—moving freely even in swift currents.',
    noteZh: '商王曾在洹水专门占问捕鱼吉凶，殷墟贵族墓中还流行佩戴袖珍玉鱼护身符。',
    noteEn: 'Royal divinations checked fishing luck along the Huan, while jade fish charms filled elite burials.',
    featTitleZh: '小物件大生活 · 殷墟贵族腰间的玉鱼佩',
    featTitleEn: 'Everyday Charm · Pocket Jade Fish of Anyang',
    featStoryZh: '从手掌长的青鱼佩到两厘米小的袖珍鱼饰，商代人对鱼充满喜爱：一者象征富足生息，二者在祭礼盘盂之间寄托“如鱼得水”的期盼。',
    featStoryEn: 'From palm-sized ornaments to tiny charms, jade fish embodied abundance and effortless flow for Anyang citizens.',
  },
  {
    char: '册',
    pit: 'Pit YH127 · Anyang',
    era: 'Wu Ding Period · c. 1250 BCE',
    category: 'landmark',
    featureImage: './assets/anyang/writing-museum.jpg',
    featureCredit: 'National Museum of Chinese Writing, Anyang (Wikimedia Commons)',
    inscriptionQuote: '唯殷先人，有冊有典。（《尚书·多士》）',
    titleZh: '冊 · 甲骨之外的商代竹简档案',
    titleEn: 'Bamboo Scrolls Beyond the Bones',
    reflZh: '数片竹简以绳韦编连。凡刻骨、编简者，都是在替时间留下诚实的注脚。',
    reflEn: 'Vertical bamboo slips bound by cord—preserving fleeting days against oblivion.',
    noteZh: '甲骨文既有大量“冊”字，证明商代已用毛笔朱墨在竹简上书写长篇政书。',
    noteEn: 'The frequent glyph 冊 confirms Shang scribes also brushed long texts onto bamboo books.',
    featTitleZh: '学术考证 · 为什么竹简没能和甲骨一起留下来',
    featTitleEn: 'Archival Note · Why Bones Outlasted Bamboo',
    featStoryZh: '《尚书》说“唯殷先人，有册有典”，安阳其实早有成捆竹简书卷，只是竹木埋土三千年易腐，唯独坚硬龟甲牛骨把文字锁存至今。',
    featStoryEn: 'Organic bamboo scrolls decayed in Anyang’s soil over millennia, leaving fire-cured bone to carry China’s earliest books.',
  },
  {
    char: '步',
    pit: 'Xiaotun Footpaths · Anyang',
    era: 'Wu Ding Period · c. 1250 BCE',
    category: 'story',
    featureImage: './assets/anyang/yinxu-chariot-pit.jpg',
    featureCredit: 'Yinxu Archaeological Roadway (Wikimedia Commons)',
    inscriptionQuote: '癸卯卜，王步于召，亡災？',
    titleZh: '步 · 一左一右稳健前行',
    titleEn: 'Left Foot, Right Foot Forward',
    reflZh: '两枚脚印一前一后印在泥土上——再远的路，也是从抬起下一只脚开始。',
    reflEn: 'Two footprints alternating forward—every great distance begins with the next unhurried step.',
    noteZh: '商王出行前常问「王步于某地」，把脚印节奏也交由卜辞细心记录。',
    noteEn: 'Shang kings regularly asked whether stepping out toward neighboring settlements would be safe.',
    featTitleZh: '殷商行记 · 古汉字里的“双足走路哲学”',
    featTitleEn: 'Script Story · Footprints Inside Chinese Verbs',
    featStoryZh: '仔细看甲骨文会发现，“止”是左脚趾，“步”是左右两脚交替，“行”是十字路口，“歸”是凯旋回家。古人造字把走路的脚感写进了每个动作。',
    featStoryEn: 'Look closely: oracle verbs like 步 (step), 行 (crossroads), and 歸 (return) literally draw footprints stepping through Anyang’s streets.',
  },
  {
    char: '家',
    pit: 'Xiaotun Residential Foundations · Anyang',
    era: 'Late Shang · c. 1200 BCE',
    category: 'life',
    featureImage: './assets/anyang/yinxu-chariot.jpg',
    featureCredit: 'Yinxu Excavation Archive (Wikimedia Commons)',
    inscriptionQuote: '辛未卜，保我宗家，亡禍？',
    titleZh: '家 · 屋檐下有畜有烟火',
    titleEn: 'Shelter & Hearth Under One Roof',
    reflZh: '高屋顶下圈养着猪畜、有饭食烟火。真正的安心从来藏在日常温饱与守望里。',
    reflEn: 'Beneath a pitched roof rests livelihood and shelter—peace lives inside ordinary daily warmth.',
    noteZh: '安阳小屯发现大量带台阶与柱础的商代夯土基址，屋内常见贮藏窖与炊灶。',
    noteEn: 'Tamped-earth foundations across Xiaotun reveal warm domestic courtyards with hearths and storage pits.',
    featTitleZh: '建筑密码 · 三千年前安阳民居长什么样',
    featTitleEn: 'Architecture · Courtyards of Late Shang Anyang',
    featStoryZh: '安阳遗址不仅有宏大宗庙，四周还星罗棋布着制骨、制玉、铸铜工匠的家族院落，屋外廊柱、屋顶覆茅，屋里供暖做饭，烟火气十足。',
    featStoryEn: 'Surrounding royal temples lay vibrant artisan neighborhoods of bone carvers, jade polishers, and bronze casters.',
  },
  {
    char: '宿',
    pit: 'Pit YH127 · Anyang',
    era: 'Wu Ding Period · c. 1250 BCE',
    category: 'story',
    featureImage: './assets/anyang/oracle-plastron-museum.jpg',
    featureCredit: 'Anyang Oracle Bone Archive (Wikimedia Commons)',
    inscriptionQuote: '甲戌卜，王今夕亡夢？',
    titleZh: '夢 · 商王武丁的夜晚与好梦',
    titleEn: 'Royal Dreams Inscribed on Shell',
    reflZh: '屋檐下人卧席上安睡；白昼想不通的结，往往会在一夜好眠后松开。',
    reflEn: 'Resting quietly on a woven mat beneath the eaves—many daytime knots untangle overnight.',
    noteZh: '商王武丁常因夜间做梦而在次日晨起急召贞人占问梦境吉凶。',
    noteEn: 'King Wu Ding often summoned diviners at dawn to interpret vivid royal dreams.',
    featTitleZh: '殷墟心理史 · 商王甚至连“做了噩梦”也要刻骨问一卦',
    featTitleEn: 'Royal Mind · Even Vivid Dreams Were Consulted',
    featStoryZh: 'YH127 出土卜辞里有不少“王梦……”记录——商王梦见先祖、梦见猎鬼或梦见白羽神鸟，都要慎重其事地烧龟甲求个安心定心丸。',
    featStoryEn: 'Surviving shells preserve King Wu Ding’s dreams of ancestors and white birds—showing deep human vulnerability 3,200 years ago.',
  },
  {
    char: '心',
    pit: 'Huayuanzhuang & Xiaotun · Anyang',
    era: 'Wu Ding Period · c. 1200 BCE',
    category: 'life',
    featureImage: './assets/anyang/youli-city.jpg',
    featureCredit: 'Anyang Cultural Corridor (Wikimedia Commons)',
    inscriptionQuote: '辛亥卜，王心安？',
    titleZh: '心 · 心脏腔室的直接素描',
    titleEn: 'The Living Heart Drawn True',
    reflZh: '直接描出心脏轮廓与动脉管壁；三千年来，让人心动的永远是赤诚。',
    reflEn: 'An anatomical sketch of the beating heart—sincerity has stayed recognizable for 3,200 years.',
    noteZh: '甲骨文「心」字准确描绘出心脏轮廓及心室大血管，被医史界称为最早解剖学剪影之一。',
    noteEn: 'Historians of medicine marvel at how accurately the oracle glyph 心的 curves depict cardiac chambers.',
    featTitleZh: '甲骨与医学 · 最早的“心脏图”与牙痛卜辞',
    featTitleEn: 'Medicine · Toothache & Heart Glyphs at Yinxu',
    featStoryZh: '甲骨文不仅画出逼真心脏，还有“疾齿（牙痛）”“疾腹”“疾耳”等十多种人体部位病症记录，是最早的中华医学文字实录。',
    featStoryEn: 'Oracle archives list ailments from toothache to ear trouble—making Yinxu a cornerstone of early medical history.',
  },
  {
    char: '秋',
    pit: 'Anyang Agricultural Records',
    era: 'Wu Ding Period · c. 1240 BCE',
    category: 'life',
    featureImage: './assets/anyang/wenfeng-pagoda.jpg',
    featureCredit: 'Anyang Autumn Heritage (Wikimedia Commons)',
    inscriptionQuote: '丁卯卜，求年于秋？受年？',
    titleZh: '秋 · 谷穗与微火焙熟的丰收',
    titleEn: 'Autumn · Ripened Grain Above Gentle Fire',
    reflZh: '一株垂穗谷物配一点温暖火光——时间沉淀下来的硕果才最醇厚。',
    reflEn: 'Heavy grain ripened by quiet warmth—what matures slowly bears the deepest sweetness.',
    noteZh: '殷墟「求年」「受年」卜辞祈求粟、黍、稻、麦五谷丰登，安阳自古乃中原沃土。',
    noteEn: 'Harvest prayers (“受年”) track millet, wheat, and rice across Anyang’s fertile plains.',
    featTitleZh: '丰收之占 · 安阳平原的三千年麦黍飘香',
    featTitleEn: 'Agrarian Rhythm · Golden Fields of Ancient Anyang',
    featStoryZh: '每逢夏末秋初，商王亲自前往农田行藉礼观耕，并在甲骨问“今岁受年（今年会有好收成吗）”，祈愿洹水两岸仓廪实而天下安。',
    featStoryEn: 'At harvest time, royal rituals prayed for abundant millet and wheat across the fertile river terraces surrounding Anyang.',
  },
  {
    char: '吉',
    pit: 'Pit YH127 · Anyang',
    era: 'Wu Ding Period · c. 1250 BCE',
    category: 'story',
    featureImage: './assets/anyang/fuhao-owl-zun.jpg',
    featureCredit: 'Royal Ritual Bronze, Anyang Heritage (Wikimedia Commons)',
    inscriptionQuote: '王占曰：吉！',
    titleZh: '吉 · 宝器安放稳妥，口传佳音',
    titleEn: 'Auspicious · Sacred Vessel Grounded Safe',
    reflZh: '礼器稳安于口器之上。所谓吉祥，往往就是心里踏实、嘴角有笑。',
    reflEn: 'Sacred emblem resting steady above speech—good fortune starts with grounded calm.',
    noteZh: '商王亲自审看灼骨裂纹后，若认可兆象顺直，便在末尾刻下「王占曰：吉」。',
    noteEn: 'After reading the hot bone crack himself, King Wu Ding added the famous verdict: “吉 (Auspicious)!”',
    featTitleZh: '帝王亲批 · 龟甲上的「王占曰：吉」',
    featTitleEn: 'Royal Verdict · Engraved by the King’s Reading',
    featStoryZh: '并不是贞人写完就算结束——关键大事必须由商王亲自审视裂纹（“王占曰”），往往只批一两个简练大字“吉”或“大吉”，千钧一发尽在其中。',
    featStoryEn: 'On state decisions, the king personally examined the fissure direction and dictated concise verdicts etched beside the crack.',
  },
  {
    char: '歸',
    pit: 'Xiaotun Palace Site · Anyang',
    era: 'Late Shang · c. 1200 BCE',
    category: 'story',
    featureImage: './assets/anyang/yinxu-chariot.jpg',
    featureCredit: 'Yinxu Archaeological Museum Showcase (Wikimedia Commons)',
    inscriptionQuote: '庚申卜，婦好其來歸？',
    titleZh: '歸 · 扫尘迎归，山丘在望',
    titleEn: 'Homecoming · Returning to Yinxu',
    reflZh: '行装未卸、故土已近；无论走得多远，安阳的那一盏灯始终等你归来。',
    reflEn: 'No matter how many miles from Anyang, every wandering trail keeps a quiet path home.',
    noteZh: '三千年前妇好凯旋回都的卜辞与今天游子返乡的心境如出一辙。',
    noteEn: 'Prayers for safe homecoming echo the same warmth whether three millennia ago or tonight.',
    featTitleZh: '殷墟尾声 · 把三千年的文字带回今天',
    featTitleEn: 'Living Legacy · Carrying Yinxu Into Today',
    featStoryZh: '每一枚留在安阳殷墟土层里的甲骨，都是古人写给未来的一封信。今天我们用数字画卷与音律重新唤醒它们，让世界听见中华文明最早的心跳。',
    featStoryEn: 'Every bone preserved in Anyang’s loess soil is a letter sent forward through time—reawakened today as living art across the world.',
  },
];

// Category labels appear on the daily exhibit cards.
const CAT_TAG: Record<'relic' | 'story' | 'landmark' | 'life', Record<LangCode, string>> = {
  relic: { zh: '镇馆重器', en: 'Museum Treasure', fr: 'Trésor du Musée', de: 'Museumsschatz', es: 'Tesoro del Museo', ja: '国宝・重器', ru: 'Шедевр музея' },
  story: { zh: '甲骨故事', en: 'Oracle Bone Story', fr: 'Récit sur Os', de: 'Orakel-Geschichte', es: 'Relato Oracular', ja: '甲骨文の物語', ru: 'История на кости' },
  landmark: { zh: '安阳风物', en: 'Anyang Landmark', fr: 'Site d’Anyang', de: 'Wahrzeichen Anyangs', es: 'Lugar de Anyang', ja: '安陽の名所', ru: 'Памятник Аньяна' },
  life: { zh: '殷商生活', en: 'Shang Daily Life', fr: 'Vie Quotidienne Shang', de: 'Alltag der Shang', es: 'Vida Cotidiana Shang', ja: '商代の暮らし', ru: 'Быт эпохи Шан' },
};

export function getCategoryLabel(cat: 'relic' | 'story' | 'landmark' | 'life' | undefined, lang: LangCode): string {
  return CAT_TAG[cat || 'story'][lang];
}

const FLAGSHIP_MONTH_MAP: Record<string, number> = {
  // Month 1 · Royal Altar & Ancestral Rites
  元: 1, 祭: 1, 祖: 1, 福: 1, 吉: 1,
  // Month 2 · Vernal Awakening & First Shells
  卜: 2, 生: 2, 龜: 2, 安: 2,
  // Month 3 · Royal Plowing & Millet Harvest
  年: 3, 禾: 3, 牛: 3, 田: 3,
  // Month 4 · Boats on the Huan & Open Roads
  步: 4, 舟: 4, 水: 4, 行: 4,
  // Month 5 · Miaopu Foundries & Molten Bronze
  火: 5, 戊: 5, 鼎: 5, 工: 5,
  // Month 6 · Summer Zenith & Grand Yinxu
  天: 6, 雷: 6, 明: 6, 易: 6,
  // Month 7 · Prince Zi's Huayuanzhuang Diary
  子: 7, 友: 7, 爵: 7, 家: 7, 樂: 7,
  // Month 8 · Royal Hunts & Wild Spirits
  馬: 8, 車: 8, 鹿: 8, 象: 8, 射: 8, 犬: 8,
  // Month 9 · Autumn Harvest & Bamboo Books
  秋: 9, 册: 9, 高: 9, 文: 9, 魚: 9,
  // Month 10 · 1928 Dig & Human Script Roots
  史: 10, 心: 10, 目: 10, 疾: 10,
  // Month 11 · Pit YH127 Skies, Winds & Royal Dreams
  旦: 11, 雨: 11, 星: 11, 月: 11, 風: 11, 虹: 11, 夢: 11, 宿: 11,
  // Month 12 · Tomb M5 of Fu Hao & Royal Treasures (Dec 21 highlights 婦)
  鳥: 12, 鳳: 12, 玉: 12, 虎: 12, 戈: 12, 監: 12, 婦: 12, 龍: 12, 磬: 12, 歸: 12,
};

const BASE_31_ARTIFACTS: DailyOracleEntry[] = RAW_31_DAYS.map((seed) => {
  const translated = dailyTranslations[seed.char];
  const img = seed.featureImage || './assets/anyang-yinxu-map.jpg';
  const monthThemeId = FLAGSHIP_MONTH_MAP[seed.char] ?? 12;
  return {
    char: seed.char,
    pit: seed.pit,
    era: seed.era,
    category: seed.category,
    monthThemeId,
    isFlagship: true,
    featureImage: img,
    featureCredit: seed.featureCredit,
    inscriptionQuote: seed.inscriptionQuote,
    title: {
      zh: seed.titleZh,
      en: seed.titleEn,
      ...translated.title,
    },
    reflection: {
      zh: seed.reflZh,
      en: seed.reflEn,
      ...translated.reflection,
    },
    artifactNote: {
      zh: seed.noteZh,
      en: seed.noteEn,
      ...translated.artifactNote,
    },
    featureTitle: {
      zh: seed.featTitleZh,
      en: seed.featTitleEn,
      ...translated.featureTitle,
    },
    featureStory: {
      zh: seed.featStoryZh,
      en: seed.featStoryEn,
      ...translated.featureStory,
    },
  };
});

export const DAILY_CURATED_ARTIFACTS: DailyOracleEntry[] = [
  ...BASE_31_ARTIFACTS,
  ...EXTRA_FLAGSHIP_EXHIBITS,
];

function canonicalChar(ch: string): string {
  return SIMP_TO_TRAD[ch] || ch;
}

function buildAttestedStudyEntry(
  glyph: OracleGlyph,
  monthNum: number,
  corpusMap: Map<string, OracleGlyph>
): DailyOracleEntry {
  const theme = getMonthlyTheme(monthNum);
  const site = YINXU_SITES[theme.siteKey];
  const std = lookupStandardGlyph(glyph.char, 'en', corpusMap);
  const variants = Math.max(1, glyph.variants || 1);
  const idLabel = `#${glyph.id}`;

  const noteByLang: Record<LangCode, string> = {
    zh: `收录自《JGW-1203》实证甲骨库（编号 ${idLabel}，U+${glyph.unicode}，${variants} 枚原拓/摹本参校），对应「${theme.title.zh}」主题馆藏。`,
    en: `Attested in the JGW-1203 Anyang corpus (${idLabel}, U+${glyph.unicode}, corroborated across ${variants} rubbing variants) for ${theme.title.en}.`,
    fr: `Attesté dans le corpus d’Anyang JGW-1203 (${idLabel}, U+${glyph.unicode}, recoupé sur ${variants} variantes) — ${theme.title.fr}.`,
    de: `Belegt im Anyang-Korpus JGW-1203 (${idLabel}, U+${glyph.unicode}, geprüft an ${variants} Varianten) — ${theme.title.de}.`,
    es: `Atestiguado en el corpus de Anyang JGW-1203 (${idLabel}, U+${glyph.unicode}, cotejado en ${variants} variantes) — ${theme.title.es}.`,
    ja: `安陽甲骨コーパス JGW-1203 収録（${idLabel}・U+${glyph.unicode}・原拓 ${variants} 種対照）— ${theme.title.ja}。`,
    ru: `Засвидетельствовано в корпусе Аньяна JGW-1203 (${idLabel}, U+${glyph.unicode}, сверено по ${variants} оттискам) — ${theme.title.ru}.`,
  };

  return {
    char: glyph.char,
    pit: site.nameEn,
    era: site.era,
    category: glyph.rubbing ? 'relic' : 'story',
    monthThemeId: monthNum,
    isFlagship: false,
    title: std.gloss,
    reflection: std.etymology,
    artifactNote: noteByLang,
  };
}

function buildZeroOverlapTimeline(): DailyOracleEntry[] {
  const rawCorpus = oracleCorpusData as OracleGlyph[];
  const cleanMap = new Map<string, OracleGlyph>();
  for (const item of rawCorpus) {
    if (!item.char || [...item.char].length !== 1 || !item.paths?.length) continue;
    const cp = item.char.codePointAt(0) ?? 0;
    if (cp < 0x4e00 || cp > 0x9fff) continue;
    if (!cleanMap.has(item.char)) cleanMap.set(item.char, item);
  }

  const allClean = Array.from(cleanMap.values());
  const richCharSet = new Set(
    allClean
      .filter((g) => {
        const std = lookupStandardGlyph(g.char, 'en', cleanMap);
        return !std.gloss.en.includes('Attested Yinxu Oracle Bone Glyph');
      })
      .map((g) => g.char)
  );
  const rubbingRich = allClean.filter((g) => Boolean(g.rubbing) && richCharSet.has(g.char));
  const svgRich = allClean.filter((g) => !g.rubbing && richCharSet.has(g.char));
  const rubbingPlain = allClean.filter((g) => Boolean(g.rubbing) && !richCharSet.has(g.char));
  const svgPlain = allClean.filter((g) => !g.rubbing && !richCharSet.has(g.char));
  const orderedPool = [...rubbingRich, ...svgRich, ...rubbingPlain, ...svgPlain];

  // Reserve Flagship characters AND each month's preferredChars during Year 1
  // so earlier months never steal November/December thematic glyphs.
  const reservedCanonical = new Set(DAILY_CURATED_ARTIFACTS.map((e) => canonicalChar(e.char)));
  const reservedThemePreferred = new Set<string>();
  for (let m = 1; m <= 12; m++) {
    for (const ch of getMonthlyTheme(m).preferredChars) {
      reservedThemePreferred.add(canonicalChar(ch));
    }
  }
  const flagshipsByMonth = new Map<number, DailyOracleEntry[]>();
  for (let m = 1; m <= 12; m++) flagshipsByMonth.set(m, []);
  for (const entry of DAILY_CURATED_ARTIFACTS) {
    const m = entry.monthThemeId ?? 12;
    flagshipsByMonth.get(m)!.push(entry);
  }

  const usedCanonical = new Set<string>();
  const timeline: DailyOracleEntry[] = [];

  const takeGlyph = (candidateChar: string): OracleGlyph | null => {
    const g = cleanMap.get(candidateChar) || cleanMap.get(canonicalChar(candidateChar));
    if (!g) return null;
    const canon = canonicalChar(g.char);
    if (usedCanonical.has(canon) || reservedCanonical.has(canon)) return null;
    usedCanonical.add(canon);
    return g;
  };

  let unreservedCursor = 0;
  let anyCursor = 0;
  const takeNextPoolGlyph = (allowThemeReserved: boolean): OracleGlyph | null => {
    if (!allowThemeReserved) {
      while (unreservedCursor < orderedPool.length) {
        const g = orderedPool[unreservedCursor++];
        const canon = canonicalChar(g.char);
        if (
          !usedCanonical.has(canon) &&
          !reservedCanonical.has(canon) &&
          !reservedThemePreferred.has(canon)
        ) {
          usedCanonical.add(canon);
          return g;
        }
      }
    }
    while (anyCursor < orderedPool.length) {
      const g = orderedPool[anyCursor++];
      const canon = canonicalChar(g.char);
      if (!usedCanonical.has(canon) && !reservedCanonical.has(canon)) {
        usedCanonical.add(canon);
        return g;
      }
    }
    return null;
  };

  const maxMonthsToAllocate = 39; // Covers 2026-01 through 2029-03 (~1,185 days, saturates 1,165 unique chars)
  for (let monthOffset = 0; monthOffset < maxMonthsToAllocate; monthOffset++) {
    const curMonthDate = new Date(EXHIBITION_EPOCH.year, EXHIBITION_EPOCH.month0 + monthOffset, 1);
    const y = curMonthDate.getFullYear();
    const m0 = curMonthDate.getMonth();
    const m1 = m0 + 1;
    const daysCount = new Date(y, m0 + 1, 0).getDate();
    const monthSlots: (DailyOracleEntry | null)[] = Array(daysCount).fill(null);

    // Year 2026 receives all 63 dedicated Flagship museum-photo exhibits spaced across their themed months
    if (y === EXHIBITION_EPOCH.year) {
      const flagships = flagshipsByMonth.get(m1) ?? [];
      const count = flagships.length;
      for (let i = 0; i < count; i++) {
        const slotIdx =
          count === 1 ? 0 : Math.round((i * (daysCount - 1)) / Math.max(1, count - 1));
        const item = flagships[i];
        if (!monthSlots[slotIdx] && !usedCanonical.has(canonicalChar(item.char))) {
          monthSlots[slotIdx] = item;
          usedCanonical.add(canonicalChar(item.char));
        }
      }
    }

    const theme = getMonthlyTheme(m1);
    // Prioritize rubbing-backed preferred chars from this month's hall first, then SVG-only preferred chars
    const preferredQueue = [
      ...theme.preferredChars.filter((ch) => Boolean(cleanMap.get(ch)?.rubbing)),
      ...theme.preferredChars.filter((ch) => !cleanMap.get(ch)?.rubbing),
    ];
    let prefIdx = 0;

    for (let dIdx = 0; dIdx < daysCount; dIdx++) {
      if (monthSlots[dIdx]) continue;
      let chosen: OracleGlyph | null = null;
      while (prefIdx < preferredQueue.length && !chosen) {
        chosen = takeGlyph(preferredQueue[prefIdx++]);
      }
      if (!chosen) {
        chosen = takeNextPoolGlyph(monthOffset >= 12);
      }
      if (!chosen) {
        // Only reached after all 1,165 unique corpus glyphs have been exhausted (> 3.19 years)
        return timeline;
      }
      monthSlots[dIdx] = buildAttestedStudyEntry(chosen, m1, cleanMap);
    }

    for (const slot of monthSlots) {
      if (slot) timeline.push(slot);
    }
  }

  return timeline;
}

export const DAILY_TIMELINE: DailyOracleEntry[] = buildZeroOverlapTimeline();

export function getDateEpochIndex(date = new Date()): number {
  const epochUtc = Date.UTC(EXHIBITION_EPOCH.year, EXHIBITION_EPOCH.month0, EXHIBITION_EPOCH.day);
  const targetUtc = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  return Math.floor((targetUtc - epochUtc) / 86400000);
}

export function isDateBeforeEpoch(date = new Date()): boolean {
  return getDateEpochIndex(date) < 0;
}

export function getGanZhiDate(date = new Date(), lang: LangCode = 'en'): {
  ganZhi: string;
  monthLabel: string;
  dayNum: string;
  solarTerm: Record<LangCode, string>;
} {
  const stems = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
  const branches = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
  const base = Date.UTC(2000, 0, 1);
  const cur = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  const diffDays = Math.floor((cur - base) / 86400000);
  const stemIdx = (((4 + diffDays) % 10) + 10) % 10;
  const branchIdx = (((6 + diffDays) % 12) + 12) % 12;

  const m = date.getMonth();
  const d = date.getDate();

  let solarTerm: Record<LangCode, string> = {
    en: 'Winter Solstice Season · 大雪 / 冬至',
    zh: '仲冬 · 大雪将至冬至',
    fr: 'Saison du Solstice d’Hiver',
    de: 'Wintersonnenwende-Zeit',
    es: 'Estación del Solsticio',
    ja: '仲冬・大雪の候',
    ru: 'Пора зимнего солнцестояния',
  };
  if (m >= 2 && m <= 4) {
    solarTerm = {
      en: 'Vernal Awakening · 春分 / 谷雨',
      zh: '仲春 · 草木萌动',
      fr: 'Éveil Printanier',
      de: 'Frühlingserwachen',
      es: 'Despertar Primaveral',
      ja: '春分・草木萌動',
      ru: 'Весеннее пробуждение',
    };
  } else if (m >= 5 && m <= 7) {
    solarTerm = {
      en: 'High Summer Zenith · 夏至 / 小暑',
      zh: '盛夏 · 骄阳流金',
      fr: 'Zénith d’Été',
      de: 'Hochsommer-Zenit',
      es: 'Cenit Estival',
      ja: '夏至・盛夏の候',
      ru: 'Зенит лета',
    };
  } else if (m >= 8 && m <= 10) {
    solarTerm = {
      en: 'Golden Autumn · 秋分 / 霜降',
      zh: '深秋 · 金风玉露',
      fr: 'Automne Doré',
      de: 'Goldener Herbst',
      es: 'Otoño Dorado',
      ja: '秋分・白露の候',
      ru: 'Золотая осень',
    };
  }

  return {
    ganZhi: `${stems[stemIdx]}${branches[branchIdx]}日`,
    monthLabel: new Intl.DateTimeFormat(lang, { month: 'short' }).format(date),
    dayNum: String(d).padStart(2, '0'),
    solarTerm,
  };
}

export function getTodaysArtifact(date = new Date()): DailyOracleEntry {
  const idx = getDateEpochIndex(date);
  const len = DAILY_TIMELINE.length;
  const safeIdx = ((idx % len) + len) % len;
  return DAILY_TIMELINE[safeIdx];
}
