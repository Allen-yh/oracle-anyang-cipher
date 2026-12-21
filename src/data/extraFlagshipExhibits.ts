import { DailyOracleEntry, LangCode } from '../types/oracle';

type T7 = Record<LangCode, string>;
const t7 = (
  zh: string,
  en: string,
  fr: string,
  de: string,
  es: string,
  ja: string,
  ru: string
): T7 => ({ zh, en, fr, de, es, ja, ru });

export const EXTRA_FLAGSHIP_EXHIBITS: DailyOracleEntry[] = [
  // Month 1 · Royal Altar & Ancestral Rites
  {
    char: '元',
    pit: 'Xiaotun Palace-Temple Area, Yinxu',
    era: 'Wu Ding Period · c. 1250 BCE',
    category: 'story',
    monthThemeId: 1,
    isFlagship: true,
    featureImage: './assets/anyang/yinxu-new-museum.jpg',
    featureCredit: 'Yinxu Museum New Hall, Anyang (Wikimedia Commons)',
    inscriptionQuote: '丁卯卜，賓貞：王其賓大乙，元吉？',
    title: t7(
      '元 · 首出为元，开岁新章',
      'Yuan · First Origin & New Beginning',
      'Yuan · L’Origine et le Premier Souffle',
      'Yuan · Ursprung und Neubeginn',
      'Yuan · Primer Origen y Comienzo',
      '元・万象の始まりと首の象形',
      'Юань · Исток и начало года'
    ),
    reflection: t7(
      '侧面站立之人突出头部轮廓。万事抬首启新，清朗之念即是好开端。',
      'A standing figure highlighting the crown of the head—every long journey starts with clear sight.',
      'Une silhouette mettant en valeur la tête : tout grand cycle commence par une pensée claire.',
      'Eine stehende Gestalt mit betontem Haupt — jeder Neubeginn entspringt klarem Blick.',
      'Una figura erguida destaca la cabeza: todo nuevo ciclo nace de una mente lúcida.',
      '人の頭部を強調した象形。一年と万事の始まりは、まっすぐ顔を上げる瞬間から。',
      'Фигура человека с выделенной головой — любое большое дело начинается с ясного взгляда.'
    ),
    artifactNote: t7(
      '甲骨文中「元」为「首」本字，又引申为岁首之「元」；安阳洹畔新落成的殷墟博物馆新馆正全景呈现「大邑商」开篇气象。',
      'Literally depicting a human head, 元 came to mean “first” and “origin”—echoed in the new Yinxu Museum along the Huan River.',
      'Figurée par une tête humaine, la graphie 元 signifie « premier », célébrée au nouveau Musée de Yinxu.',
      'Ursprünglich der Kopf des Menschen, bedeutet 元 „Ursprung“ — heute im neuen Yinxu-Museum zu erleben.',
      'Representando la cabeza humana, 元 pasó a significar «origen», exhibido en el nuevo Museo de Yinxu.',
      '本来は人の頭を示し、転じて「はじめ」を意味する字。安陽の殷墟博物館新館が商文明の原点を開きます。',
      'Изначально изображавший голову знак «Юань» стал символом первоначала.'
    ),
    featureTitle: t7(
      '安阳地标 · 洹水南岸的殷墟博物馆新馆',
      'Landmark · Yinxu Museum New Hall on the Huan River',
      'Lieu · Le Nouveau Musée de Yinxu à Anyang',
      'Wahrzeichen · Das Neue Yinxu-Museum am Huan',
      'Hito · El Nuevo Museo de Yinxu junto al río Huan',
      '安陽の名所・洹水南岸に佇む殷墟博物館新館',
      'Достопримечательность · Новый музей Иньсюй на Хуаньхэ'
    ),
    featureStory: t7(
      '坐落于安阳洹水南岸、毗邻小屯宫殿宗庙区的殷墟博物馆新馆，以青铜重器、万片甲骨与高规格车马坑，系统展现三千年前中国最早被文献与考古双重印证的都城。',
      'Standing beside Xiaotun Palace Ruins, the monumental Yinxu Museum displays thousands of bronzes, oracle bones, and royal chariots from China’s earliest verified capital.',
      'Érigé face aux palais de Xiaotun, le nouveau Musée de Yinxu déploie bronzes, écailles et chars de la première capitale vérifiée de Chine.',
      'Direkt neben den Palastruinen von Xiaotun zeigt das neue Yinxu-Museum Bronzen, Orakelknochen und Streitwagen der ersten historisch belegten Hauptstadt.',
      'Alzado junto al palacio de Xiaotun, el Museo de Yinxu exhibe bronces, huesos oraculares y carros de la primera capital histórica de China.',
      '小屯宮殿遺跡を望む殷墟博物館新館は、青銅器・甲骨・車馬坑を通じて三千年前の大邑商を立体的に伝えます。',
      'Расположенный рядом с дворцами Сяотунь новый музей Иньсюй хранит сокровища первой документально подтверждённой столицы Китая.'
    ),
  },
  {
    char: '祭',
    pit: 'Xiaotun Palace-Temple Area, Yinxu',
    era: 'Late Shang · c. 1250 BCE',
    category: 'landmark',
    monthThemeId: 1,
    isFlagship: true,
    featureImage: './assets/anyang/xiaotun-palace-earth.jpg',
    featureCredit: 'Xiaotun Rammed Earth Foundation, Yinxu (Wikimedia Commons)',
    inscriptionQuote: '辛亥卜，爭貞：翌壬子祭于大甲？',
    title: t7(
      '祭 · 持肉奉神与小屯宗庙基址',
      'Ji · Offering Rite & Xiaotun Temple Terraces',
      'Ji · L’Offrande et les Terrasses de Xiaotun',
      'Ji · Opfergabe auf den Tempelfundamenten',
      'Ji · Ofrenda y Terrazas del Templo de Xiaotun',
      '祭・肉を捧げる手と小屯宗廟の版築基壇',
      'Цзи · Жертвенный дар и террасы храма Сяотунь'
    ),
    reflection: t7(
      '右手持肉置于示台之前。诚敬不在繁文缛节，而在亲手捧出的那份郑重。',
      'A right hand presenting an offering beside an altar—sincerity lies in deliberate care.',
      'Une main offrant devant l’autel : la sincérité réside dans la juste attention.',
      'Eine rechte Hand reicht eine Gabe zum Altar — Aufrichtigkeit liegt in bewusster Sorgfalt.',
      'Una mano ofrece sobre el altar: la sinceridad nace del cuidado atento.',
      '祭壇の前に肉を捧げる手の形。敬虔さとは、心を込めて手を差し出すことに宿ります。',
      'Правая рука, подносящая дар к алтарю — искренность рождается из бережного уважения.'
    ),
    artifactNote: t7(
      '小屯宫殿宗庙区发现数十座大型商代夯土基址，当年商王室便在此依历法「五祀」周期隆重祭祀先王。',
      'Dozens of massive rammed-earth temple foundations at Xiaotun hosted the Shang court’s cyclical ancestral rites.',
      'Des dizaines de fondations en terre damée à Xiaotun abritaient les cycles rituels de la cour Shang.',
      'Dutzende mächtiger Stampflehmfundamente in Xiaotun trugen die Ahnentempel der späten Shang.',
      'Decenas de cimientos de tierra apisonada en Xiaotun sostenían los templos de los ciclos rituales Shang.',
      '小屯宮殿宗廟区では数十基の版築基壇が発掘され、商王朝の五祀祭祀の場と確認されています。',
      'На десятках утрамбованных фундаментов в Сяотунь совершались регулярные обряды предков.'
    ),
    featureTitle: t7(
      '殷墟现场 · 三千年前小屯的夯土宗庙地基',
      'Site Feature · Tamped-Earth Royal Foundations at Xiaotun',
      'Site · Les Fondations en Terre Damée de Xiaotun',
      'Ausgrabung · Stampflehm-Fundamente von Xiaotun',
      'Yacimiento · Cimientos de Tierra Apisonada en Xiaotun',
      '考古現場・三千年前の小屯宗廟版築基壇',
      'Место раскопок · Утрамбованный фундамент храмов Сяотунь'
    ),
    featureStory: t7(
      '商代尚未大量使用砖石，却把黄土层层夯实到坚若岩石，筑起高台宗庙与四合院宫殿。甲骨文里的「祭」礼与「宗」室，就曾真实发生在这些柱础之上。',
      'Without brick or cut stone, Shang builders compacted loess soil layer by layer into rock-hard temple terraces overlooking the Huan River.',
      'Sans brique ni pierre de taille, les bâtisseurs Shang compactaient le lœss en terrasses aussi dures que la roche.',
      'Ohne Ziegel stampften Shang-Baumeister Löss schichtweise zu steinharten Tempelterrassen.',
      'Sin ladrillo, los constructores Shang compactaban el loes capa a capa hasta hacerlo duro como la piedra.',
      '煉瓦以前の商代、人々は黄土を層ごとに突き固め、岩のように堅牢な宗廟基壇を築き上げました。',
      'Не зная кирпича, зодчие Шан послойно трамбовали лёсс до каменной твёрдости под храмы предков.'
    ),
  },
  {
    char: '祖',
    pit: 'Xiaotun Core · Anyang',
    era: 'Wu Ding Period · c. 1220 BCE',
    category: 'story',
    monthThemeId: 1,
    isFlagship: true,
    featureImage: './assets/anyang/oracle-plastron-museum.jpg',
    featureCredit: 'National Museum of Chinese Writing, Anyang (Wikimedia Commons)',
    inscriptionQuote: '甲戌卜，其侑于大祖乙？',
    title: t7(
      '祖 · 神主牌位与商代世系实证',
      'Zu · Ancestral Tablet & Shang Royal Genealogy',
      'Zu · La Tablette Ancestrale et la Généalogie Shang',
      'Zu · Ahnentafel und Königsgenealogie',
      'Zu · Estela Ancestral y Genealogía Real Shang',
      '祖・位牌の象形と《史記》商代世系の実証',
      'Цзу · Табличка предка и династия Шан'
    ),
    reflection: t7(
      '层叠石柱立于地基，铭记先人来路。知道自己从何处出发，走再远也不迷途。',
      'A carved stele standing firm—knowing whose shoulders carry you steadies every step ahead.',
      'Une stèle gravée dressée : savoir d’où l’on vient éclaire toute route à venir.',
      'Eine aufgerichtete Ahnentafel — wer seine Wurzeln kennt, schreitet sicher voraus.',
      'Una estela erigida con firmeza: recordar de dónde venimos guía cada paso futuro.',
      '先祖の位牌を象る文字。自らの原点を知る心は、どれほど遠くへ進んでも揺らぎません。',
      'Вырезанная табличка предка напоминает: знание своих корней даёт опору в любом пути.'
    ),
    artifactNote: t7(
      '殷墟甲骨卜辞完整记录了从上甲微到帝乙的商王祭祀谱系，印证司马迁《史记·殷本纪》绝非传说。',
      'Yinxu oracle inscriptions confirmed the Shang royal genealogy recorded centuries later by Sima Qian in the Shiji.',
      'Les os de Yinxu ont validé la liste des rois Shang transmise des siècles plus tard par Sima Qian.',
      'Orakelknochen aus Yinxu bestätigten die gesamte Königsliste der Shang-Dynastie.',
      'Los huesos de Yinxu confirmaron la lista real Shang compilada siglos después por Sima Qian.',
      '殷墟甲骨の祭祀譜系は、千年以上後に書かれた『史記』殷本紀の王統が実在したことを証明しました。',
      'Надписи из Иньсюй подтвердили подлинность царской генеалогии Шан, описанной Сыма Цянем.'
    ),
    featureTitle: t7(
      '学术传奇 · 甲骨文印证《史记·殷本纪》',
      'Historic Proof · Oracle Bones Confirm the Shiji Chronicles',
      'Preuve Historique · Les Os Valident les Mémoires de Sima Qian',
      'Historischer Beleg · Orakelknochen bestätigen das Shiji',
      'Hito Histórico · Los Huesos Confirman las Crónicas del Shiji',
      '歴史の証明・甲骨文字が裏付けた『史記』殷本紀',
      'Исторический триумф · Кости подтвердили летописи Шан'
    ),
    featureStory: t7(
      '20世纪初王国维先生通过对照安阳甲骨文里的先公先王祭名（如大乙、祖乙、武丁），证明《史记》商王世系几乎丝毫不差，一举将中国信史前推数百年。',
      'By matching ancestral names on Anyang bones against ancient chronicles, scholar Wang Guowei proved the Shang Dynasty was verifiable history, not myth.',
      'En recoupant les noms d’ancêtres gravés à Anyang, Wang Guowei fit entrer la dynastie Shang dans l’histoire attestée.',
      'Durch den Abgleich der Ahnentitel auf Anyang-Knochen bewies Wang Guowei die historische Realität der Shang.',
      'Al cotejar los nombres de ancestros en los huesos de Anyang, Wang Guowei demostró la historicidad de la dinastía Shang.',
      '王国維が安陽甲骨の「大乙」「祖乙」などの先王名を照合したことで、商王朝の実在が確定しました。',
      'Сопоставив имена предков на костях из Аньяна, Ван Говэй научно доказал реальность династии Шан.'
    ),
  },
  {
    char: '福',
    pit: 'Pit YH127 · Anyang',
    era: 'Wu Ding Period · c. 1250 BCE',
    category: 'life',
    monthThemeId: 1,
    isFlagship: true,
    featureImage: './assets/anyang/fuhao-tomb-statue.jpg',
    featureCredit: 'Tomb of Fu Hao, Anyang Yinxu (Wikimedia Commons)',
    inscriptionQuote: '癸卯卜，王受又（祐）？福于大示？',
    title: t7(
      '福 · 双手奉酉敬祭神明',
      'Fu · Two Hands Lifting Wine in Blessing',
      'Fu · Deux Mains Offrant le Vin Sacré',
      'Fu · Zwei Hände erheben den Opferwein',
      'Fu · Dos Manos Alzando el Vino de Bendición',
      '福・両手で酒壺を神前に捧げる祈り',
      'Фу · Две руки, возносящие сосуд благословения'
    ),
    reflection: t7(
      '双手捧起满盛醇酿的酒坛置于祭台之前。懂得感恩与分享丰盈，福气自然回流。',
      'Two hands lifting a full wine jar before an altar—gratitude for what already brims invites blessing.',
      'Deux mains présentant une jarre pleine à l’autel : la gratitude attire la grâce.',
      'Zwei Hände halten einen vollen Weinkrug an den Altar — Dankbarkeit öffnet den Weg für Segen.',
      'Dos manos alzan una vasija colmada ante el altar: agradecer la plenitud atrae fortuna.',
      '神卓の前に満たされた酒壺を両手で捧げる姿。満ち足りた今への感謝が福を呼びます。',
      'Две руки возносят полную амфору к алтарю — благодарность притягивает благополучие.'
    ),
    artifactNote: t7(
      '甲骨文「福」常直接画作双手奉尊（酉）于「示」旁，意为献上最好的美酒祈求先祖降福。',
      'Early oracle forms draw two hands presenting a brimming wine jar beside the altar sign 示.',
      'Les formes oraculaires figurent deux mains offrant une jarre de vin à côté de l’autel 示.',
      'Frühe Orakelformen zeigen zwei Hände mit einem Weinkrug neben dem Altarzeichen 示.',
      'Las grafías primitivas dibujan dos manos presentando vino junto al signo de altar 示.',
      '甲骨の「福」は「示（祭壇）」の傍らに酒壺「酉」を両手で捧げる会意字です。',
      'Древний знак «Фу» буквально рисует две руки, возносящие чашу вина перед алтарём «示».'
    ),
    featureTitle: t7(
      '安阳印象 · 殷墟神坛前的祝福礼制',
      'Anyang Heritage · Ritual Offerings & Shang Gratitude',
      'Patrimoine d’Anyang · Rites de Gratitude',
      'Anyang-Erbe · Opferriten und Dankbarkeitskultur',
      'Legado de Anyang · Ritos de Gratitud Shang',
      '安陽の記憶・殷墟神壇に捧げられた祈福の礼',
      'Наследие Аньяна · Обряды благодарности эпохи Шан'
    ),
    featureStory: t7(
      '在殷墟妇好墓与小屯宫殿出土的大批礼器里，酒器占比极高。商人以黑黍酿鬯敬神，认为饱满的诚意与美酿必能换来合境康宁。',
      'Excavations across Yinxu reveal that wine vessels outnumbered nearly all other ritual bronzes—expressing reverence through shared hospitality.',
      'Les fouilles de Yinxu montrent que les vases à vin dominaient les rituels, unissant piété et convivialité.',
      'Funde aus Yinxu zeigen, dass Weingefäße die Mehrheit der Ritualbronzen bildeten.',
      'Las excavaciones en Yinxu muestran que las vasijas rituales de vino encabezaban las ofrendas.',
      '殷墟から出土する青銅器の多くが酒器である事実は、美酒を神と分かち合う商人の精神を映します。',
      'Раскопки в Иньсюй показывают: среди бронзовых сосудов преобладали чаши для жертвенного вина.'
    ),
  },

  // Month 2 · Vernal Awakening & First Shells
  {
    char: '卜',
    pit: 'Pit YH127 · Anyang',
    era: 'Wu Ding Period · c. 1250 BCE',
    category: 'story',
    monthThemeId: 2,
    isFlagship: true,
    featureImage: './assets/anyang/yinxu-divination-bones.jpg',
    featureCredit: 'Chinese Writing Museum, Anyang (Wikimedia Commons)',
    inscriptionQuote: '甲子卜，殻貞：旬亡禍？',
    title: t7(
      '卜 · 灼骨裂纹的直接象形',
      'Bu · The Literal Fissure of Fire Divination',
      'Bu · L’Image Directe de la Fissure sur Os',
      'Bu · Das direkte Bild des Orakelrisses',
      'Bu · La Grieta Literal de la Piromancia',
      '卜・火で炙った亀甲の割れ目を写した字',
      'Бу · Очертание трещины от огня на панцире'
    ),
    reflection: t7(
      '一竖兆干斜出兆枝，清脆如「卜」声裂骨。把心里的疑问坦然摊开，答案便有轮廓。',
      'One vertical trunk and one branching crack—naming a question clearly already gives it shape.',
      'Un trait vertical et une branche : formuler une question lui donne déjà forme.',
      'Ein senkrechter Stamm und ein Seitenriss — klar zu fragen verleiht der Antwort Kontur.',
      'Un trazo vertical y una rama diagonal: formular bien la duda ya le da contorno.',
      '縦の兆幹に斜めの兆枝。「ポク」という骨の裂け音まで聞こえるような象形文字です。',
      'Вертикальная черта и косая ветвь — чётко заданный вопрос уже обретает форму.'
    ),
    artifactNote: t7(
      '整个甲骨文系统最具元代码意味的字：直接摹写烧灼龟甲背面钻凿后爆裂出的「卜」字形兆纹。',
      'The ultimate self-referential glyph: literally drawing the vertical + diagonal fissure burned into turtle plastrons.',
      'Le signe le plus emblématique : il dessine exactement la fêlure verticale et oblique brûlée dans la carapace.',
      'Das Urzeichen der Schrift: es zeichnet exakt den durch Glut erzeugten „T“-ähnlichen Knochenriss.',
      'El signo fundacional: dibuja literalmente la fisura vertical y oblicua abierta por el fuego sobre el caparazón.',
      '甲骨文字の原点そのもの。亀甲の裏に彫った窪みを火で炙って生じる縦横の裂け目を描きました。',
      'Знак-первооснова: буквально изображает трещину, возникающую при прокаливании панциря.'
    ),
    featureTitle: t7(
      '文字源头 · 为什么「卜」字读作 bo / bu？',
      'Origin Code · Why the Word “Bu” Sounds Like a Crack',
      'Origine · Pourquoi « Bu » Imite le Craquement de l’Os',
      'Ursprung · Der Klang des brechenden Knochens',
      'Origen · El Sonido del Hueso al Quebrarse',
      '漢字の原像・「卜」という音に刻まれた裂骨の響き',
      'Исток письменности · Звук трескающейся кости'
    ),
    featureStory: t7(
      '语文学家研究发现，「卜」（上古拟音 *puk）正是模拟荆枝炭棒将龟甲烧灼到 900°C 时「噗/啵」一声爆裂开缝的拟声词！先闻其声，再摹其形，文字自此诞生。',
      'Linguists trace “Bu” (*puk in Old Chinese) to the crisp pop when glowing embers split a 900°C turtle shell—sound and image fused into writing.',
      'Les linguistes relient « Bu » (*puk en chinois archaïque) au claquement sec de l’écaille fissurée par la braise.',
      'Sprachforscher führen „Bu“ (*puk) auf das trockene Knacken zurück, mit dem die Schale in der Glut reißt.',
      'Los lingüistas asocian «Bu» (*puk) al chasquido seco de la concha al agrietarse sobre las brasas.',
      '古代音「*puk」は、九百度の熱で亀甲が「ポクッ」と割れる音そのものを写した擬音語とされます。',
      'Лингвисты возводят чтение «Бу» (*puk) к характерному треску панциря, лопающегося от жара.'
    ),
  },
  {
    char: '生',
    pit: 'Xiaotun Core · Anyang',
    era: 'Wu Ding Period · c. 1240 BCE',
    category: 'life',
    monthThemeId: 2,
    isFlagship: true,
    featureImage: './assets/anyang/oracle-plastron-museum.jpg',
    featureCredit: 'National Museum of Chinese Writing, Anyang (Wikimedia Commons)',
    inscriptionQuote: '丁卯卜，殻貞：婦好娩，嘉？生？',
    title: t7(
      '生 · 草木破土而出',
      'Sheng · Tender Shoot Breaking the Soil',
      'Sheng · La Jeune Pousse Perçant la Terre',
      'Sheng · Ein junger Trieb durchbricht den Boden',
      'Sheng · Brote Nuevo Rompiendo la Tierra',
      '生・大地の一線を突き破る若芽',
      'Шэн · Росток, пробивающий почву'
    ),
    reflection: t7(
      '大地一横之上嫩芽挺立舒叶。凡有生机在怀，寒冬终究挡不住破土那一刻。',
      'A fresh green shoot rising cleanly above the earth line—quiet persistence always breaks through.',
      'Une jeune tige perce la ligne du sol : la persévérance finit toujours par éclore.',
      'Ein frischer Spross über der Erdlinie — stille Beharrlichkeit bricht immer durch.',
      'Un tallo tierno emerge sobre la línea de la tierra: la constancia siempre florece.',
      '大地を表す横線から真っ直ぐ伸びる若草。静かな生命力は必ず冬の土を押し上げます。',
      'Зелёный побег над линией земли — тихое упорство всегда пробивается к свету.'
    ),
    artifactNote: t7(
      '甲骨文以「屮」加一横地平线绘出萌芽之「生」，后与「星」「青」「姓」等诸多核心汉字同源。',
      'A sprouting leaf above a ground stroke forms 生—rooting words from “starlight” (星) to “clan” (姓).',
      'Une pousse surmontant la ligne de terre forme 生, racine de mots tels qu’« étoile » (星) et « lignée » (姓).',
      'Ein Keimling über dem Bodenstrich bildet 生 — Wurzel für „Stern“ (星) wie „Geschlecht“ (姓).',
      'Un brote sobre la línea del suelo forma 生, raíz de palabras como «estrella» (星) y «linaje» (姓).',
      '地面の横線から芽吹く草を描いた「生」は、「星」「姓」など数多の漢字の親字となりました。',
      'Росток над чертой земли образовал знак «Шэн», ставший основой многих иероглифов.'
    ),
    featureTitle: t7(
      '安阳春意 · 商王室迎接新生命的祈祝',
      'Royal Births · Anyang Prayers for New Life',
      'Naissances Royales · Prières de Vie à Anyang',
      'Königliche Geburten · Segenswünsche für neues Leben',
      'Nacimientos Reales · Plegarias por la Vida en Anyang',
      '安陽の春・商王室が新命の誕生を祝う祈り',
      'Весна в Аньяне · Молитвы о новой жизни'
    ),
    featureStory: t7(
      '安阳甲骨里最温情的卜辞之一，便是武丁为王后妇好及诸妃占问分娩（「娩嘉」「生男/生女」），将对春生万物的礼赞与家族血脉温柔相连。',
      'Among Anyang’s warmest inscriptions are King Wu Ding’s anxious, tender divinations praying for Queen Fu Hao’s safe childbirth.',
      'Parmi les plus émouvantes inscriptions d’Anyang figurent les prières du roi Wu Ding pour la naissance des enfants de Fu Hao.',
      'Zu den berührendsten Inschriften Anyangs zählen Wu Dings Gebete für die sichere Niederkunft der Königin Fu Hao.',
      'Entre las inscripciones más cálidas de Anyang destacan las plegarias del rey Wu Ding por el feliz parto de Fu Hao.',
      '武丁が妻・婦好の出産の無事を案じた卜辞は、安陽甲骨の中でもひときわ人間味に溢れています。',
      'Одни из самых тёплых надписей Аньяна — тревожные молитвы царя У Дина о благополучных родах Фу Хао.'
    ),
  },
  {
    char: '龜',
    pit: 'Pit YH127 · Xiaotun, Anyang',
    era: 'Wu Ding Period · c. 1250 BCE',
    category: 'relic',
    monthThemeId: 2,
    isFlagship: true,
    featureImage: './assets/anyang/oracle-plastron-museum.jpg',
    featureCredit: 'National Museum of Chinese Writing, Anyang (Wikimedia Commons)',
    inscriptionQuote: '貞：入龜，千？',
    title: t7(
      '龜 · 穹背四足的通灵神龟',
      'Gui · Sacred Plastron & Tributary Turtles',
      'Gui · La Tortue Sacrée et les Tributs Méridionaux',
      'Gui · Heilige Schildkröte & ferne Tribute',
      'Gui · La Tortuga Sagrada y los Tributos del Sur',
      '龜・甲羅と四足をそのまま描いた霊亀',
      'Гуй · Священная черепаха и дань с юга'
    ),
    reflection: t7(
      '侧视描出高隆背甲、头尾与四足。背负重甲依然从容前行，慢亦是稳。',
      'Domed carapace and steady limbs carved in profile—carrying heavy shell never stops a calm pace.',
      'Carapace bombée et pas mesuré : porter sa lourde armure n’empêche jamais d’avancer sereinement.',
      'Gewölbter Panzer und ruhige Glieder — wer Geduld trägt, erreicht jedes Ziel.',
      'Caparazón abovedado y paso firme: cargar con peso propio no detiene un andar sereno.',
      '高い甲羅と四肢を横から描いた字。重い甲を背負いながらも着実に歩む姿です。',
      'Куполообразный панцирь и неторопливые лапы — тяжёлая ноша не мешает уверенному шагу.'
    ),
    artifactNote: t7(
      '殷墟出土龟甲多来自南方长江流域进贡（如「龜入千」），甲骨边缘常刻「某入若干」作入库登记。',
      'Most Yinxu plastrons were sent as tribute from southern Yangtze rivers—scribes even logged donor tallies on the bone bridge.',
      'La plupart des plastrons de Yinxu provenaient en tribut du Yangtsé, minutieusement inventoriés sur le bord de la carapace.',
      'Viele Panzer in Yinxu stammten als Tribut vom fernen Jangtsekiang und trugen genaue Inventarvermerke.',
      'Gran parte de los caparazones llegaban desde el Yangtsé como tributo, con inventario tallado en los bordes.',
      '殷墟亀甲の多くは長江流域など南方からの貢納品で、甲橋には納入者名と枚数が記録されました。',
      'Большинство панцирей доставлялось в дар с южного Янцзы, а писцы вели их учёт прямо на краю кости.'
    ),
    featureTitle: t7(
      '考古奇迹 · 跨越千里的商代龟甲供应链',
      'Ancient Network · How Thousands of Shells Reached Anyang',
      'Réseau Antique · Le Tribut des Carapaces vers Anyang',
      'Fernhandel · Wie tausende Panzer Anyang erreichten',
      'Red Antigua · Cómo Llegaban los Caparazones a Anyang',
      '千里の道・長江から安陽へ運ばれた貢納の亀甲',
      'Древняя логистика · Как панцири добирались до Аньяна'
    ),
    featureStory: t7(
      '动物考古鉴定证明，YH127 一坑上万片龟甲中的主要品种「花龟」并不产于寒冷北方，而是经过千里水陆转运至安阳王廷，背面还留着「雀入二百五十」等档案边款。',
      'Zooarchaeology shows these river turtles traveled over 1,000 km north to Anyang, stamped with clerk notes like “Que contributed 250 shells.”',
      'L’archéozoologie prouve que ces tortues venaient du sud à plus de 1 000 km, marquées de reçus comptables sur leur bord.',
      'Tierarchäologen belegen Transporte über 1.000 km aus dem Süden — quittiert mit Buchhaltungsnotizen am Panzer.',
      'La zooarqueología confirma viajes de más de mil kilómetros desde el sur, sellados con notas de inventario.',
      '動物考古学により、これらの亀甲は千里離れた南方から運ばれ、「雀が二百五十枚を納めた」と裏に記されたことが分かりました。',
      'Археозоология показала: панцири везли за тысячу километров с юга, делая на краю бухгалтерские пометки.'
    ),
  },

  // Month 3 · Royal Plowing & Millet Harvest
  {
    char: '年',
    pit: 'Anyang Agricultural Records',
    era: 'Wu Ding Period · c. 1240 BCE',
    category: 'story',
    monthThemeId: 3,
    isFlagship: true,
    featureImage: './assets/anyang/yinxu-divination-bones.jpg',
    featureCredit: 'Chinese Writing Museum, Anyang (Wikimedia Commons)',
    inscriptionQuote: '戊寅卜，賓貞：王大令衆人曰「協田」，其受年？',
    title: t7(
      '年 · 人背垂穗谷禾即是丰年',
      'Nian · Carrying Ripened Grain Home',
      'Nian · Porter la Gerbe de Mil Mûre',
      'Nian · Die reife Hirsernte auf den Schultern',
      'Nian · Cargar la Espiga Madura al Hombro',
      '年・実った稲穂を人が背負う「豊作」の象形',
      'Нянь · Человек, несущий спелые колосья'
    ),
    reflection: t7(
      '一人弯腰肩扛饱满垂穗之「禾」。所谓「年」，本义就是耕耘之后沉甸甸的收获。',
      'A person carrying heavy stalks of grain—originally “year” meant one full harvest cycle earned.',
      'Une silhouette portant une lourde gerbe : « année » désignait à l’origine une pleine moisson.',
      'Ein Mensch trägt schwere Hirseähren — „Jahr“ meinte ursprünglich die verdiente Ernte.',
      'Una persona carga espigas pesadas: «año» significaba originalmente la cosecha cumplida.',
      '実った穀物を背負う人の姿。「年」とは本来、一巡りの耕作の末に得る豊かな実りを指しました。',
      'Человек несёт тяжёлые колосья — слово «год» первоначально означало полный цикл урожая.'
    ),
    artifactNote: t7(
      '甲骨文「年」上「禾」下「人」，意为农人背负收割的谷物欢归，故「受年」即得丰收，「大有年」即大丰收。',
      'Combining grain (禾) over person (人), 年 literally meant harvest—giving rise to “years” counted from autumn to autumn.',
      'Réunissant grain (禾) et personne (人), 年 signifiait récolte avant de compter les années.',
      'Korn (禾) über Mensch (人) ergab 年: die Ernte, an der man einst die Jahre zählte.',
      'Uniendo grano (禾) sobre persona (人), 年 significaba cosecha antes de medir el calendario.',
      '上の「禾」と下の「人」が合わさり、収穫を背負って帰る姿から「受年（豊作）」の字が生まれました。',
      'Колос над человеком образовал знак «Нянь» — жатва, по которой отсчитывали годы.'
    ),
    featureTitle: t7(
      '殷墟农政 · 「王大令众人曰协田」',
      'Royal Agriculture · “Summon All Hands to Till Together”',
      'Agriculture Royale · « Unir Tous les Bras aux Champs »',
      'Königsagrarik · „Alle Kräfte gemeinsam aufs Feld“',
      'Agronomía Real · «Convocar a Todos a Labrar Juntos»',
      '殷墟の農政・「王、大いに衆人に令して曰く、田に協せよ」',
      'Царское земледелие · «Приказ всем дружно выйти в поле»'
    ),
    featureStory: t7(
      '安阳出土的一块着名大牛骨刻辞（《合集》1），记载商王亲自号令众人协同耕作（「协田」），是研究商代井田集体农作与粮食礼制的第一手史料。',
      'A famous Anyang ox scapula (Heji 1) records the Shang king rallying thousands to plow royal fields in coordinated springtime teams.',
      'Une célèbre omoplate d’Anyang (Heji 1) relate l’appel du roi réunissant le peuple pour labourer ensemble.',
      'Ein berühmtes Schulterblatt aus Anyang (Heji 1) schildert den König, der die Gemeinschaft zum gemeinsamen Pflügen aufruft.',
      'Una célebre escápula de Anyang (Heji 1) narra al rey convocando a la comunidad a arar junta los campos.',
      '安陽出土の有名な牛骨刻辞『合集1』には、商王が民に協同耕作「協田」を命じた記録が鮮やかに残ります。',
      'Знаменитая лопатка из Аньяна (Хэцзи 1) хранит указ царя объединить усилия народа на весенней пашне.'
    ),
  },
  {
    char: '禾',
    pit: 'Anyang Agricultural Records',
    era: 'Wu Ding Period · c. 1240 BCE',
    category: 'life',
    monthThemeId: 3,
    isFlagship: true,
    featureImage: './assets/anyang/ox-oracle-bone.jpg',
    featureCredit: 'Shang Ox Bone Oracle Inscription (Wikimedia Commons)',
    inscriptionQuote: '乙亥卜，告禾于河？',
    title: t7(
      '禾 · 沉甸低垂的北方粟穗',
      'He · Bowed Head of Ripening Foxtail Millet',
      'He · L’Épi de Mil Penché sous le Grain',
      'He · Die schwer geneigte Hirseähre',
      'He · Espiga de Mijo Inclinada por el Grano',
      '禾・実をつけて頭を垂れる北方の粟',
      'Хэ · Склонившийся под тяжестью колос проса'
    ),
    reflection: t7(
      '饱满谷穗自然低垂向下，根脉扎入厚土。越是硕果累累，姿态越是谦和沉稳。',
      'The fuller the millet head, the lower it bows—true substance carries quiet humility.',
      'Plus l’épi est lourd de grains, plus il s’incline avec grâce — la vraie richesse demeure humble.',
      'Je voller die Ähre, desto tiefer neigt sie sich — wahre Reife bleibt bescheiden.',
      'Cuanto más granada la espiga, más se inclina: la plenitud verdadera guarda sencillez.',
      '豊かに実るほど穂先が垂れる禾の姿。本物の実りはいつも穏やかな謙虚さを伴います。',
      'Чем полнее колос, тем ниже он склоняется — зрелая сила всегда спокойна и скромна.'
    ),
    artifactNote: t7(
      '浮选法考古证实，商代安阳主粮为耐旱的粟（小米）与黍（黄米），故甲骨「禾」字绘出单株垂穗的粟米。',
      'Botanical flotation at Anyang confirms drought-hardy millet anchored the Shang diet—drawn cleanly as bowed 禾.',
      'La paléobotanique confirme que le mil formait la base alimentaire d’Anyang, dessiné tel un épi penché (禾).',
      'Archäobotanik zeigt, dass Hirse das Grundnahrungsmittel in Anyang war — gezeichnet als geneigte Ähre 禾.',
      'La arqueobotánica confirma que el mijo fue el cereal rey en Anyang, dibujado como espiga inclinada 禾.',
      '殷墟の植物考古学調査により、当時の主食は耐乾性の粟・黍であり、「禾」はまさに垂れる粟の穂と判明しました。',
      'Археоботаника подтвердила: основой рациона в Аньяне было просо, чья поникшая метёлка стала знаком 禾.'
    ),
    featureTitle: t7(
      '食在安阳 · 三千年前殷商人的谷物清单',
      'Shang Pantry · Millet, Wheat & Barley at Yinxu',
      'Greniers d’Anyang · Mil, Blé et Orge sous les Shang',
      'Kornkammern von Yinxu · Hirse, Weizen und Gerste',
      'Despensa Shang · Mijo, Trigo y Cebada en Yinxu',
      '殷商の食卓・三千年前の安陽の五穀リスト',
      'Житница Шан · Просо, пшеница и ячмень в Иньсюй'
    ),
    featureStory: t7(
      '商代人不仅吃粟米饭、喝黄米醪醴，甲骨文里还已单独区分了「來」（小麦）与「麥」（大麦）和「稻」（水稻），安阳城内多处发现储粮窖穴。',
      'Oracle records distinguish foxtail millet (禾), glutinous millet (黍), wheat (來), and rice (稻)—stored inside deep subterranean grain silos across Anyang.',
      'Les textes séparent mil (禾), millet glutineux (黍), blé (來) et riz (稻), conservés dans des silos souterrains à Anyang.',
      'Die Texte unterscheiden Kolbenhirse (禾), Rispenhirse (黍), Weizen (來) und Reis (稻) aus tiefen Vorratsgruben.',
      'Las inscripciones distinguen mijo (禾), trigo (來) y arroz (稻), guardados en silos excavados por todo Anyang.',
      '安陽の穀倉跡と甲骨には、粟（禾）・黍・小麦（來）・稲まで克明に使い分けられた記録が残ります。',
      'Среди находок Аньяна — подземные зернохранилища и чёткое различие проса, пшеницы и риса в письме.'
    ),
  },
  {
    char: '牛',
    pit: 'Pit YH127 · Royal Archive',
    era: 'Wu Ding Period · c. 1250 BCE',
    category: 'relic',
    monthThemeId: 3,
    isFlagship: true,
    featureImage: './assets/anyang/ox-oracle-bone.jpg',
    featureCredit: 'Shang Ox Bone Oracle Inscription (Wikimedia Commons)',
    inscriptionQuote: '丁卯卜，賓貞：用三牛于父丁？',
    title: t7(
      '牛 · 弯角正面像与大牛肩胛骨',
      'Niu · Sweeping Horns & Royal Ox Scapulae',
      'Niu · Cornes Courbes & Omoplates Royales',
      'Niu · Geschwungene Hörner & königliche Rinderknochen',
      'Niu · Cuernos Curvos y Escápulas de Buey',
      '牛・立派な角の正面像と牛肩胛骨卜辞',
      'Ню · Крутые рога и царские гадательные лопатки'
    ),
    reflection: t7(
      '正视牛首双角上弯、两耳平伸，力量蕴于沉厚之中，耕作与担当从不喧哗。',
      'Twin curved horns seen head-on—quiet strength shoulders heavy fields without boast.',
      'Deux cornes courbes de face : la force tranquille laboure de vastes champs sans fracas.',
      'Geschwungene Hörner frontal gezeichnet — ruhige Kraft trägt schwere Lasten ohne Aufhebens.',
      'Dos cuernos curvos vistos de frente: la fuerza serena sostiene el trabajo sin alarde.',
      '真正面から見た牛の頭と湾曲する二本の角。どっしりとした力は静かに大地を支えます。',
      'Изогнутые рога в анфас — спокойная мощь без шума несёт тяжесть трудов.'
    ),
    artifactNote: t7(
      '除了龟腹甲，安阳殷墟更大量使用牛肩胛骨刻写长篇卜辞（如「牛」字本身一笔勾出弯角神韵），并铸有「亚长牛尊」国宝。',
      'Alongside turtle shells, broad ox scapulae carried Yinxu’s longest state inscriptions—honored too in the bronze Ya Zhang Ox Zun.',
      'Outre les carapaces, les larges omoplates de bœuf portaient les plus longs décrets royaux de Yinxu.',
      'Neben Schildkrötenpanzern trugen breite Rinderschulterblätter die längsten Staatsinschriften von Yinxu.',
      'Junto a los caparazones, las amplias escápulas de buey guardaban las inscripciones estatales más extensas.',
      '亀甲と並び、幅広の牛肩胛骨にも多くの長文卜辞が刻まれ、花園荘からは国宝「亜長牛尊」も出土しています。',
      'Наряду с панцирями широкие воловьи лопатки вмещали длиннейшие летописи Иньсюй.'
    ),
    featureTitle: t7(
      '国宝双璧 · 牛肩胛骨档案与亚长牛尊',
      'Oxen of Yinxu · State Scapulae & the Ya Zhang Bronze Ox',
      'Bœufs de Yinxu · Omoplates d’État et Vase de Ya Zhang',
      'Rinder von Yinxu · Staatsknochen & Bronzebüffel',
      'Bueyes de Yinxu · Escápulas Reales y el Vaso de Ya Zhang',
      '安陽の国宝・長文牛骨档案と「亜長牛尊」',
      'Сокровища Иньсюй · Гадательные лопатки и бронзовый бык'
    ),
    featureStory: t7(
      '安阳花园庄东地 M54 墓出土的「亚长牛尊」，以圣水牛为形、遍饰繁复龙虎鸟纹，是殷墟博物馆新馆的镇馆明星；而整片牛肩胛骨则以宽阔骨面记下商代战争与气象大事。',
      'From the bronze water buffalo vessel unearthed in General Ya Zhang’s tomb to vast inscribed ox scapulae, cattle embodied power and sacred sustenance in Anyang.',
      'Du vase-buffle en bronze de la tombe de Ya Zhang aux grandes omoplates gravées, le bœuf incarnait puissance et prospérité.',
      'Vom Bronzebüffel aus dem Grab des Generals Ya Zhang bis zu großen Knochenarchiven verkörperte das Rind Wohlstand und Kraft.',
      'Desde el vaso de bronce en forma de búfalo hasta las grandes escápulas escritas, el buey simbolizó poder y sustento.',
      '亜長墓から出土した動物形青銅器「亜長牛尊」は水牛の力強さを象り、牛骨は王朝の重大記録を担いました。',
      'От бронзового буйвола из гробницы полководца Я Чжана до исписанных лопаток — бык был символом силы Шан.'
    ),
  },
  {
    char: '田',
    pit: 'Xiaotun Core · Anyang',
    era: 'Wu Ding Period · c. 1240 BCE',
    category: 'story',
    monthThemeId: 3,
    isFlagship: true,
    featureImage: './assets/anyang-yinxu-map.jpg',
    featureCredit: 'Anyang Yinxu Archaeological Landscape',
    inscriptionQuote: '壬寅卜，王其田于孟，亡災？',
    title: t7(
      '田 · 阡陌交错之象与「田猎」双义',
      'Tian · Grid of Fields & Royal Hunting Grounds',
      'Tian · Damier des Champs et Terres de Chasse',
      'Tian · Felderraster und königliche Jagdgründe',
      'Tian · Cuadrícula de Campos y Cotos Reales',
      '田・畦道が交差する耕地と王の「田猟」',
      'Тянь · Клетки полей и царские охотничьи угодья'
    ),
    reflection: t7(
      '方正田块纵横分明，既生百谷又养万灵。生活有清晰的边界与节奏，才会处处生机。',
      'Criss-crossing paths divide fertile squares—clear boundaries let every seed flourish.',
      'Des sentiers croisés découpent des parcelles fertiles : des limites claires font germer chaque graine.',
      'Kreuzende Pfade teilen fruchtbare Felder — klare Grenzen lassen jede Saat gedeihen.',
      'Caminos cruzados dividen parcelas fértiles: los límites claros permiten que germine cada semilla.',
      '縦横に区画された美しい田畑の形。整った区切りとリズムが豊かな実りを生みます。',
      'Пересечённые межи делят плодородные поля — ясный порядок помогает созревать каждому зерну.'
    ),
    artifactNote: t7(
      '甲骨文「田」既俯瞰画出井然田亩，又作动词「田猎（打猎）」——商王往往「田于某地」兼以巡边、练兵与护农。',
      'Aerial view of squared fields—used both for farmland and for “royal hunting” (田) across Anyang’s river plains.',
      'Vue aérienne de parcelles carrées — désignant à la fois les champs cultivés et la chasse royale (田).',
      'Draufsicht auf quadratische Felder — bedeutete zugleich Ackerland und königliche Jagd (田).',
      'Vista aérea de campos cuadriculados: designaba tanto la tierra labrada como la caza real (田).',
      '整然と区画された耕地を上から見た象形。甲骨文では王の軍事演習を兼ねた「田猟」もこの字で表します。',
      'Вид сверху на размеченные поля — означал одновременно пашню и царскую охоту (田).'
    ),
    featureTitle: t7(
      '安阳地理 · 殷墟外围的「四土」田野格局',
      'Geography · The Four Quarters Surrounding Anyang',
      'Géographie · Les Quatre Terres Autour d’Anyang',
      'Geografie · Die vier Fluren rings um Anyang',
      'Geografía · Las Cuatro Tierras Alrededor de Anyang',
      '安陽の地理・殷墟を囲む「四土」の田野空間',
      'География · Четыре стороны земель вокруг Аньяна'
    ),
    featureStory: t7(
      '甲骨常占「东土受年」「南土受年」「西土受年」「北土受年」，反映以安阳「大邑商」为中心、辐射四周沃野与猎场的空间秩序。',
      'Inscriptions check harvests across East, South, West, and North Lands radiating outward from Great Settlement Shang at Anyang.',
      'Les devins vérifiaient les récoltes des Terres d’Est, du Sud, d’Ouest et du Nord autour de la Grande Cité Shang.',
      'Orakel prüften die Ernte aller vier Himmelsländer rund um die Große Siedlung Shang in Anyang.',
      'Los oráculos consultaban las cosechas de las cuatro tierras que rodeaban la Gran Ciudad Shang en Anyang.',
      '卜辞は「東・南・西・北土の受年」を問い、安陽「大邑商」を中心に広がる沃野の秩序を伝えています。',
      'Оракулы проверяли урожаи Восточных, Южных, Западных и Северных земель вокруг Великой столицы Шан.'
    ),
  },

  // Month 4 · Boats on the Huan & Open Roads
  {
    char: '舟',
    pit: 'Huan River Bank · Anyang',
    era: 'Late Shang · c. 1200 BCE',
    category: 'life',
    monthThemeId: 4,
    isFlagship: true,
    featureImage: './assets/anyang-yinxu-map.jpg',
    featureCredit: 'Anyang Huan River & Yinxu Geographic Corridor',
    inscriptionQuote: '癸未卜，王其乘舟，亡災？',
    title: t7(
      '舟 · 俯视独木舟与船舱隔板',
      'Zhou · Dugout Canoe Seen From Above',
      'Zhou · La Pirogue Vue du Ciel',
      'Zhou · Der Einbaum aus der Vogelperspektive',
      'Zhou · Canoa Tallada Vista Desde Arriba',
      '舟・川面に浮かぶ丸木舟と船梁の俯瞰',
      'Чжоу · Выдолбленная ладья и переборки, вид сверху'
    ),
    reflection: t7(
      '船首微翘、舱内横肋井然。人生行旅如渡河，有稳固舱骨便不惧水阔波宽。',
      'Pointed prow and sturdy ribs seen from above—sound framing carries you calmly over wide water.',
      'Proue élancée et membrures solides : une coque bien charpentée traverse sereinement les eaux larges.',
      'Spitzer Bug und feste Spanten — ein gut gezimmerter Rumpf trägt ruhig über breite Flüsse.',
      'Proa esbelta y cuadernas firmes: una buena quilla cruza serenamente las aguas anchas.',
      '船首と船梁を真上から描いた象形。しっかりした骨組みがあれば、広い川も穏やかに渡れます。',
      'Узкий нос и крепкие шпангоуты — надёжный остов спокойно переносит через широкую воду.'
    ),
    artifactNote: t7(
      '甲骨文「舟」是商代木船俯视图；三千年前商王与工匠沿洹水航运铜料、原木与龟甲直抵殷墟码头。',
      'A top-down blueprint of a Shang river boat—carrying copper ingots, timber, and shells right up the Huan River.',
      'Plan zénithal d’une barque Shang transportant cuivre, bois et carapaces sur la rivière Huan.',
      'Draufsicht auf ein Shang-Flussboot, das Kupfer, Holz und Schildkrötenpanzer den Huan hinaufbrachte.',
      'Plano cenital de una barca fluvial que transportaba cobre, madera y caparazones por el río Huan.',
      '商代の川舟を真上から描いた見取り図。洹水は銅や木材を殷墟へ運ぶ大動脈でした。',
      'Чертёж речной ладьи сверху — по Хуаньхэ доставляли медь, лес и черепашьи панцири прямо к Иньсюй.'
    ),
    featureTitle: t7(
      '水上动脉 · 洹河航道如何滋养三千年殷都',
      'River Lifeline · How the Huan Sustained Late Shang Anyang',
      'Artère Fluviale · Comment la Huan Nourrissait Anyang',
      'Lebensader · Wie der Fluss Huan Anyang versorgte',
      'Arteria Fluvial · Cómo el Río Huan Sostenía a Anyang',
      '水運の都・洹河が支えた大邑商の物流',
      'Водная артерия · Как река Хуаньхэ питала столицу Шан'
    ),
    featureStory: t7(
      '考古调查显示，殷墟时期洹河水面比今天更宽阔平稳，大型木舟可直通黄河水系。这解释了为何安阳能汇聚远自江西、湖北的铜锡矿料与长江巨龟。',
      'Ancient channels of the Huan River ran wider and deeper than today, linking Anyang by boat to southern bronze mines and Yangtze wetlands.',
      'Plus large et plus profond qu’aujourd’hui, le cours ancien de la Huan reliait Anyang aux mines de bronze du Sud.',
      'Damals breiter und tiefer als heute, verband der Huan Anyang per Schiff mit den südlichen Kupferminen.',
      'Más ancho y profundo que hoy, el antiguo cauce del Huan conectaba Anyang en barca con las minas del sur.',
      '当時の洹河は現在よりずっと豊かで、長江流域や南方銅山と安陽を結ぶ水上幹線でした。',
      'Древнее русло Хуаньхэ было шире и полноводнее, связывая Аньян ладьями с южными медными рудниками.'
    ),
  },
  {
    char: '行',
    pit: 'Xiaotun Footpaths · Anyang',
    era: 'Wu Ding Period · c. 1220 BCE',
    category: 'landmark',
    monthThemeId: 4,
    isFlagship: true,
    featureImage: './assets/anyang/xiaotun-palace-earth.jpg',
    featureCredit: 'Xiaotun Palace Road & Foundations, Yinxu (Wikimedia Commons)',
    inscriptionQuote: '丁酉卜，王其行，亡災？',
    title: t7(
      '行 · 俯视四通八达的殷都十字街衢',
      'Xing · Blueprint of a Shang Crossroads',
      'Xing · Plan d’un Carrefour de la Capitale Shang',
      'Xing · Grundriss einer Straßenkreuzung in Yinxu',
      'Xing · Plano de una Encrucijada de la Capital Shang',
      '行・四方に伸びる殷都の大通りと十字路',
      'Син · План столичного перекрёстка Иньсюй'
    ),
    reflection: t7(
      '纵横道路交汇成井字街口，通往四方。停下看清路口，比盲目奔跑更早到达。',
      'An aerial intersection opening in four directions—reading the crossroads comes before rushing on.',
      'Un carrefour ouvert aux quatre vents : lire la croisée des chemins vaut mieux que courir à l’aveugle.',
      'Eine Kreuzung in alle vier Richtungen — Orientierung kommt vor bloßer Eile.',
      'Una encrucijada abierta a cuatro rumbos: orientarse vale más que apresurarse a ciegas.',
      '四方に開かれた十字路の鳥瞰図。闇雲に走るより、まず辻を見渡して歩み出すのが近道です。',
      'Перекрёсток, открытый на все четыре стороны: ясный выбор пути важнее суетливой спешки.'
    ),
    artifactNote: t7(
      '甲骨文「行」画出十字交叉街道的鸟瞰图，印证安阳殷墟考古发掘出的方正夯土干道网（宽逾十米，留有双轮车辙）。',
      'Drawing a crossroads from overhead, 行 mirrors Yinxu’s 10-meter-wide tamped-earth avenues still bearing bronze-age wheel ruts.',
      'Dessinant un carrefour vu d’en haut, 行 reflète les larges avenues damées de Yinxu encore marquées d’ornières.',
      'Als Straßenkreuzung aus der Vogelperspektive spiegelt 行 die 10 m breiten Lehmalleen von Yinxu wider.',
      'Como cruce visto desde arriba, 行 refleja las avenidas de tierra apisonada de diez metros halladas en Yinxu.',
      '十字路そのものを描いた「行」は、殷墟で発掘された幅十メートル超の版築道路網と轍の跡を映します。',
      'Изображая перекрёсток сверху, знак 行 отражает десятиметровые утрамбованные проспекты Иньсюй.'
    ),
    featureTitle: t7(
      '考古发掘 · 殷墟十米宽大道与三千年前的车辙印',
      'Yinxu Streets · 10-Meter Avenues & Bronze-Age Wheel Ruts',
      'Urbanisme · Les Avenues de 10 Mètres de Yinxu',
      'Stadtbau · Zehn Meter breite Prachtstraßen in Yinxu',
      'Urbanismo · Avenidas de Diez Metros en Yinxu',
      '殷墟の都市計画・幅十メートルの大道と轍の痕跡',
      'Градостроительство · Десятиметровые улицы Иньсюй'
    ),
    featureStory: t7(
      '近年安阳殷墟考古新发现一条纵横交错的网格化城市干道，路面反复铺垫碎陶片与夯土以便车马通行，证明「大邑商」早已拥有高度规划的都城交通体系。',
      'Recent Yinxu digs uncovered a planned grid of wide tamped avenues surfaced with crushed sherds—confirming organized urban transit 3,200 years ago.',
      'Des fouilles récentes à Yinxu ont mis au jour un réseau routier damé et empierré, preuve d’un urbanisme maîtrisé.',
      'Jüngste Grabungen in Yinxu legten ein planmäßiges Straßennetz mit geschotterten Fahrbahnen frei.',
      'Excavaciones recientes en Yinxu revelaron una red vial planificada y afirmada para carros de guerra.',
      '近年の殷墟調査で、砕いた土器片を敷き詰めて舗装した格子状の幹線道路網が確認されました。',
      'Новые раскопки в Иньсюй вскрыли чёткую сетку мощёных проспектов со следами древних колесниц.'
    ),
  },

  // Month 5 · Miaopu Foundries & Molten Bronze
  {
    char: '戊',
    pit: 'Wuguan & Miaopu Foundry · Anyang',
    era: 'Late Shang · c. 1200 BCE',
    category: 'relic',
    monthThemeId: 5,
    isFlagship: true,
    featureImage: './assets/anyang/bronze-simuwu-copy.jpg',
    featureCredit: 'Shang Bronze Fang Ding Heritage, Anyang (Wikimedia Commons)',
    inscriptionQuote: '后母戊 / 癸卯卜，戊寅其祀？',
    title: t7(
      '戊 · 礼仪大钺之刃与「后母戊」之名',
      'Wu · The Ceremonial Broad-Axe & Houmuwu',
      'Wu · La Hache Rituelle et le Nom Houmuwu',
      'Wu · Die Prunkaxt und Königin Wu',
      'Wu · El Hacha Ceremonial y la Reina Wu',
      '戊・儀礼用大鉞の刃と「后母戊」の尊号',
      'У · Ритуальная секира и имя царицы У'
    ),
    reflection: t7(
      '宽弧锋刃嵌于长柄之上。既有劈开荆棘的果决，亦有稳守礼度的端严。',
      'A sweeping crescent blade mounted steady—decisive edge tempered by ritual dignity.',
      'Lame en croissant montée avec fermeté : la décision tranchante tempérée par la mesure.',
      'Eine geschwungene Klinge am Schaft — Entschlossenheit im Einklang mit Würde.',
      'Hoja en media luna firmemente enastada: decisión templada por la mesura ritual.',
      '弧を描く広刃の鉞。難局を切り拓く決断力と、礼を守る威厳を兼ね備えた形です。',
      'Широкий полумесяц клинка на древке — решительность, уравновешенная достоинством.'
    ),
    artifactNote: t7(
      '甲骨文「戊」象大斧大钺，也是天干第五位；商王武丁王后妇妌的庙号即为「戊」（后母戊鼎）。',
      'Originally picturing a broad ceremonial axe (Yue), 戊 later served as the fifth Heavenly Stem and Queen Jing’s temple name.',
      'À l’origine une large hache cérémonielle, 戊 devint la cinquième tige céleste et le nom posthume de la reine Jing.',
      'Ursprünglich eine Zeremonialaxt, wurde 戊 zum fünften Himmelsstamm und Tempelnamen der Königin.',
      'Originalmente un hacha ceremonial, 戊 pasó a ser el quinto tronco celeste y nombre póstumo real.',
      '大鉞（まさかり）を描いた「戊」は、十干の第五位であると同時に後母戊鼎の「戊」の尊号です。',
      'Изначально секира, знак «У» стал пятым Небесным стволом и храмовым именем царицы.'
    ),
    featureTitle: t7(
      '冶铸之巅 · 安阳工匠如何浇铸八百公斤方鼎',
      'Foundry Mastery · Piece-Mold Casting of Monumental Bronzes',
      'Apogée du Bronze · La Fonte par Moules Assemblés à Anyang',
      'Gießkunst · Wie in Anyang 800-kg-Bronzen entstanden',
      'Maestría del Bronce · Fundición por Moldes en Anyang',
      '鋳造の極み・安陽の匠はいかに832kgの大鼎を鋳たか',
      'Вершина металлургии · Как в Аньяне отливали гигантские котлы'
    ),
    featureStory: t7(
      '在没有起重机的商代，安阳铸铜工匠采用高超的「泥范分铸法」：将上百块精细雕刻的陶范拼合固定、多座熔炉同时注入铜液，成就了后母戊鼎的千年奇迹。',
      'Working without cranes, Anyang artisans locked dozens of carved clay molds together and poured molten alloy simultaneously from multiple crucibles.',
      'Sans grue, les fondeurs d’Anyang assemblaient des dizaines de moules d’argile alimentés simultanément par plusieurs creusets.',
      'Ohne Kräne fügten Gießer in Anyang dutzende Tonformen zusammen und speisten sie gleichzeitig aus mehreren Tiegeln.',
      'Sin grúas, los fundidores ensamblaban decenas de moldes de arcilla y vertían bronce líquido desde varios crisoles a la vez.',
      '安陽の鋳銅職人は精巧な土製鋳型を幾重にも組み、複数の炉から一斉に溶銅を注ぐ「分鋳法」を完成させました。',
      'Мастера Аньяна соединяли десятки резных глиняных форм и заливали металл сразу из нескольких тиглей.'
    ),
  },
  {
    char: '工',
    pit: 'Miaopu & Xiaotun Workshops · Anyang',
    era: 'Late Shang · c. 1200 BCE',
    category: 'life',
    monthThemeId: 5,
    isFlagship: true,
    featureImage: './assets/anyang/fuhao-bronze-yue.jpg',
    featureCredit: 'Shang Bronze Craftsmanship, Yinxu (Wikimedia Commons)',
    inscriptionQuote: '甲戌卜，多工亡尤？',
    title: t7(
      '工 · 矩尺凿具与殷墟「百工」之城',
      'Gong · Carpenter’s Square & Royal Artisans',
      'Gong · L’Équerre et les Cent Métiers de Yinxu',
      'Gong · Winkelmaß und die Handwerkerstadt Yinxu',
      'Gong · La Escuadra y los Gremios de Yinxu',
      '工・匠の定規と殷墟の巨大手工業群',
      'Гун · Угольник зодчего и кварталы ремесленников'
    ),
    reflection: t7(
      '平直规矩连接上下，端正不偏。好手艺的秘诀无他，一寸一分皆肯认真。',
      'A carpenter’s square joining top and bottom true—mastery is patience applied millimeter by millimeter.',
      'Une équerre reliant haut et bas avec justesse : le vrai savoir-faire est patience millimétrée.',
      'Ein Winkelmaß verbindet exakt oben und unten — Meisterschaft wächst Millimeter für Millimeter.',
      'Una escuadra une lo alto y lo bajo con exactitud: el oficio nace de la paciencia milimétrica.',
      '上下を真っ直ぐ繋ぐ大工道具の象形。優れた仕事は、一分一厘をおろそかにしない誠実さから生まれます。',
      'Угольник точно соединяет верх и низ — мастерство складывается из выверенных миллиметров.'
    ),
    artifactNote: t7(
      '安阳殷墟不仅有宫殿，更有庞大制骨、制玉、铸铜、制陶作坊群，甲骨中统称为「多工」或「百工」。',
      'Yinxu operated vast specialized bone, jade, ceramic, and bronze workshops organized in oracle records as “Many Artisans (多工).”',
      'Yinxu regroupait de vastes ateliers spécialisés d’os, de jade, de céramique et de bronze appelés « 多工 ».',
      'Yinxu umfasste riesige Spezialwerkstätten für Knochen, Jade, Ton und Bronze, genannt „Vielhandwerker (多工)“.',
      'Yinxu albergaba enormes talleres de hueso, jade, cerámica y bronce llamados «多工» (los artesanos).',
      '殷墟には製骨・玉器・青銅・陶器の専業工房が広がり、甲骨文では「多工（多くの職人）」と呼ばれました。',
      'В Иньсюй действовали целые кварталы косторезов, гончаров, камнерезов и бронзолитейщиков («多工»).'
    ),
    featureTitle: t7(
      '殷都百工 · 铁三家庄与孝民屯的超级作坊区',
      'Artisan City · Bone Carvers & Bronze Casters of Yinxu',
      'Cité des Artisans · Ateliers d’Os et de Bronze à Yinxu',
      'Handwerkerstadt · Knochenschnitzer und Bronzegießer',
      'Ciudad Artesana · Talleres de Hueso y Bronce en Yinxu',
      '殷都の匠たち・巨大製骨・青銅工房遺跡',
      'Город мастеров · Гигантские мастерские Иньсюй'
    ),
    featureStory: t7(
      '在殷墟铁三家庄制骨作坊遗址中，考古学家清理出数十吨被锯切磨光的牛骨坯料与精致骨笄，证明三千年前的安阳已是分工高度细密的东方手工业都会。',
      'At Tiesanjiazhuang bone workshop alone, archaeologists unearthed tens of tons of sawn bone blanks for hairpins and awls—revealing industrial-scale precision.',
      'À Tiesanjiazhuang, des dizaines de tonnes d’ébauches d’os sciés témoignent d’une véritable production artisanale à grande échelle.',
      'Allein in der Knochenwerkstatt Tiesanjiazhuang fanden sich dutzende Tonnen gesägter Rohlinge für Haarnadeln und Ahlen.',
      'Solo en el taller de Tiesanjiazhuang se hallaron decenas de toneladas de hueso aserrado para alfileres y punzones.',
      '鉄三家荘の製骨工房跡からは数十トンもの牛骨素材が出土し、分業制の巨大産業都市の姿が浮かび上がりました。',
      'В одной косторезной мастерской Тесаньцзячжуан найдены десятки тонн заготовок — свидетельство масштабного производства.'
    ),
  },

  // Month 6 · Summer Zenith & Grand Yinxu
  {
    char: '天',
    pit: 'Pit YH127 · Anyang',
    era: 'Wu Ding Period · c. 1250 BCE',
    category: 'story',
    monthThemeId: 6,
    isFlagship: true,
    featureImage: './assets/anyang/yinxu-new-museum.jpg',
    featureCredit: 'Yinxu Museum New Hall, Anyang (Wikimedia Commons)',
    inscriptionQuote: '丙寅卜，賓貞：天令雨？',
    title: t7(
      '天 · 人头之上至高之穹',
      'Tian · Vault Above Every Human Crown',
      'Tian · La Voûte au-Dessus de Toute Tête',
      'Tian · Das Gewölbe über dem Haupt des Menschen',
      'Tian · La Bóveda Sobre Toda Cabeza',
      '天・人の頭上に広がる至高の蒼穹',
      'Тянь · Небосвод над головой человека'
    ),
    reflection: t7(
      '正面张臂立人而头顶格外高大突显。抬眼便见无垠苍穹，胸中琐虑顿时烟消云散。',
      'A standing figure whose crown opens toward endless space—looking up clears small worries at once.',
      'Une figure debout dont le sommet s’ouvre à l’espace infini : lever les yeux dissipe aussitôt les tracas.',
      'Eine stehende Gestalt, deren Scheitel zum weiten Raum weist — der Blick nach oben befreit den Geist.',
      'Una figura erguida cuya cima señala el infinito: alzar la vista despeja las pequeñas cargas.',
      '両手を広げた人の頭頂を大きく描いた字。見上げれば無限の空があり、心の曇りも晴れていきます。',
      'Фигура с возвышенным венцом — взгляд в бескрайнее небо мгновенно рассеивает мелкие тревоги.'
    ),
    artifactNote: t7(
      '甲骨文「天」由「大」（正面人形）强调头部演化而来，指人头顶之上的广袤天空，也是「天命」哲学起点。',
      'Drawn by emphasizing the head atop 人/大, 天 originally meant both “human crown” and the boundless sky overhead.',
      'Formé en soulignant la tête au sommet de 大, 天 désignait à la fois le sommet du crâne et l’immensité du ciel.',
      'Durch Betonung des Kopfes auf 大 entstand 天 — zuerst der Scheitel, dann der weite Himmel darüber.',
      'Destacando la cabeza sobre 大, 天 significó primero coronilla y pronto la bóveda celeste infinita.',
      '正面立つ人の形「大」の頭頂部を際立たせ、人の頭上にある広大な「天」を表した会意字です。',
      'Выделение головы над фигурой человека «大» породило иероглиф «Тянь» — бескрайнее небо.'
    ),
    featureTitle: t7(
      '大邑商视野 · 殷墟天象与「四方」宇宙观',
      'Cosmic Order · The Shang Universe From Anyang',
      'Ordre Cosmique · L’Univers Shang vu d’Anyang',
      'Kosmos · Das Weltbild der Shang in Anyang',
      'Orden Cósmico · El Universo Shang Desde Anyang',
      '大邑商の宇宙観・安陽から見上げた蒼穹と四方',
      'Космология Шан · Вселенная, увиденная из Аньяна'
    ),
    featureStory: t7(
      '在殷墟甲骨世界里，商王自称居于「中商」，四周有东南西北「四方」与风神雨师呼应；而仰望苍「天」问晴雨、测日食，则构成最早的东方天文秩序。',
      'Viewing Anyang as “Central Shang,” scribes mapped four cardinal directions beneath an observing heaven where eclipses and winds spoke in rhythm.',
      'Voyant Anyang comme le « Shang Central », les scribes cartographiaient quatre points cardinaux sous un ciel observé jour et nuit.',
      'Anyang galt als „Zentral-Shang“, umgeben von vier Himmelsrichtungen unter einem genau beobachteten Sternenzelt.',
      'Considerando Anyang el «Shang Central», los escribas ordenaban cuatro rumbos bajo un cielo observado al detalle.',
      '安陽を「中商」と定めた商人は、東西南北の四方と頭上の蒼穹を結び、世界最古級の天文記録を築きました。',
      'Видя Аньян «Срединным Шаном», писцы соотносили четыре стороны света с ритмами наблюдаемого неба.'
    ),
  },
  {
    char: '雷',
    pit: 'Pit YH127 · Anyang',
    era: 'Wu Ding Period · c. 1240 BCE',
    category: 'story',
    monthThemeId: 6,
    isFlagship: true,
    featureImage: './assets/anyang/yh127-pit.jpg',
    featureCredit: 'Pit YH127 Oracle Archive Excavation, Anyang (Wikimedia Commons)',
    inscriptionQuote: '壬寅卜，今日其雷？不雨？',
    title: t7(
      '雷 · 螺旋电光与青铜云雷纹',
      'Lei · Spiraling Thunder & Bronze Meander Motifs',
      'Lei · Tonnerre en Spirale & Motifs de Bronze',
      'Lei · Spiralförmiger Donner & Bronzemäander',
      'Lei · Trueno en Espiral y Grecas de Bronce',
      '雷・渦巻く雷光と商代青銅器の雲雷紋',
      'Лэй · Спираль грома и узор бронзовых сосудов'
    ),
    reflection: t7(
      '闪电蜿蜒交错配以滚滚回旋。闷热积蓄到顶点，一声春雷便带来破云清凉。',
      'Zigzagging lightning woven with rolling spirals—thunder breaks oppressive stillness with fresh air.',
      'Éclairs sinueux et volutes sonores : un coup de tonnerre purifie l’air lourd et ouvre l’horizon.',
      'Zuckende Blitze und rollende Spiralen — ein Donnerschlag bricht drückende Stille auf.',
      'Relámpagos en zigzag y espirales resonantes: el trueno rompe la calma pesada y refresca el cielo.',
      '稲妻と渦巻く雷鳴の象形。淀んだ空気を震わせる一撃の雷こそ、爽やかな雨の前触れです。',
      'Зигзаг молнии и витки грома — раскат очищает застоявшийся воздух перед свежим ливнем.'
    ),
    artifactNote: t7(
      '甲骨文「雷」以闪电连缀回环螺旋纹表现雷声滚动；这组回旋几何纹也正是安阳商代青铜器经典的「云雷纹」底纹！',
      'Interlocking spirals inside 雷 echo the iconic “cloud-and-thunder” (Yunlei) geometric fretwork cast across Anyang bronzes.',
      'Les spirales entrelacées de 雷 rappellent le célèbre motif « nuages et tonnerre » ciselé sur les bronzes d’Anyang.',
      'Ineinandergreifende Spiralen in 雷 spiegeln das berühmte Wolken-Donner-Muster auf Anyang-Bronzen wider.',
      'Las espirales entrelazadas de 雷 reflejan la célebre greca de «nubes y trueno» de los bronces de Anyang.',
      '渦巻く幾何学線で雷鳴の響きを描いた「雷」の造形は、そのまま商代青銅器の「雲雷紋」と重なります。',
      'Переплетённые спирали иероглифа «Лэй» повторяют знаменитый «грозовой узор» на бронзе Аньяна.'
    ),
    featureTitle: t7(
      '纹饰密码 · 青铜器「云雷纹」从何而来？',
      'Art Motif · Decoding the Bronze Cloud-and-Thunder Fret',
      'Décor · L’Origine du Motif « Nuages et Tonnerre »',
      'Ornamentik · Das Geheimnis des Wolken-Donner-Musters',
      'Motivo Artístico · La Greca de Nubes y Trueno en Bronce',
      '文様の暗号・青銅器を覆う「雲雷紋」の起源',
      'Тайна орнамента · Откуда взялся узор облаков и грома'
    ),
    featureStory: t7(
      '站在后母戊鼎或妇好鸮尊前细看，餮饕主纹周围总铺满密密麻麻的方折回纹——考古学家正是对照甲骨文「雷」字的回旋结构，将其定名为「云雷纹」。',
      'Examine any Anyang bronze vessel up close: surrounding taotie masks are tightly carved spiral frets named after the spiraling oracle glyph 雷.',
      'Autour des masques taotie des bronzes d’Anyang court un fin tapis de spirales baptisé d’après le signe 雷.',
      'Rund um die Taotie-Masken der Anyang-Bronzen liegen feine Spiralmäander, benannt nach dem Schriftzeichen 雷.',
      'Alrededor de las máscaras taotie de los bronces de Anyang se despliegan espirales bautizadas como el glifo 雷.',
      '安陽青銅器の饕餮紋の背景を埋め尽くす精緻な渦巻文様は、甲骨の「雷」の字形から「雲雷紋」と名付けられました。',
      'Вокруг масок таоте на бронзе Аньяна тянется тонкий спиральный узор, получивший имя по знаку «Лэй».'
    ),
  },

  // Month 7 · Prince Zi's Huayuanzhuang Diary
  {
    char: '子',
    pit: 'Huayuanzhuang East Pit (HD), Anyang',
    era: 'Wu Ding Reign · c. 1200 BCE',
    category: 'story',
    monthThemeId: 7,
    isFlagship: true,
    featureImage: './assets/anyang/shang-bronze-jue.jpg',
    featureCredit: 'Shang Bronze Jue Libation Vessel (Wikimedia Commons)',
    inscriptionQuote: '丁卯卜，子其饗多友？',
    title: t7(
      '子 · 襁褓幼子与「花东王子」之称',
      'Zi · Swaddled Child & Prince Zi of Huayuanzhuang',
      'Zi · L’Enfant Emmailloté et le Prince de Huayuanzhuang',
      'Zi · Wickelkind und Prinz Zi von Huayuanzhuang',
      'Zi · El Niño Fajado y el Príncipe Zi de Huayuanzhuang',
      '子・幼子の象形と「花東」王子の呼称',
      'Цзы · Дитя в пелёнках и княжич из Хуаюаньчжуан'
    ),
    reflection: t7(
      '圆头挥舞双臂、下裹襁褓之形。保留孩童般的好奇与轻盈，世界永远有新鲜事。',
      'Large head, outstretched arms, and wrapped legs—carrying childlike wonder keeps every morning new.',
      'Tête ronde, bras ouverts et jambes langées : garder l’émerveillement de l’enfance renouvelle chaque matin.',
      'Runder Kopf, offene Arme — kindliches Staunen hält jeden neuen Tag lebendig.',
      'Cabeza redonda y brazos abiertos: conservar el asombro infantil renueva cada mañana.',
      '丸い頭と広げた両手。子どもような純粋な好奇心を持ち続ければ、毎日が新鮮な発見に満ちます。',
      'Круглая голова и раскинутые ручки — детское удивление миру делает каждое утро свежим.'
    ),
    artifactNote: t7(
      '1991 年安阳花园庄东地 H3 窖穴一次出土 1,558 片甲骨，主角是亲切称作「子」的商代王子（非商王本人）。',
      'Excavated in 1991 at Huayuanzhuang East Pit H3, 1,558 bones record the intimate daily life of an unnamed prince called “Zi (子).”',
      'En 1991, la fosse H3 de Huayuanzhuang livra 1 558 os centrés sur la vie quotidienne d’un prince Shang nommé « Zi (子) ».',
      '1991 kamen in Grube H3 1.558 Knochen zutage, die vom Alltag eines Prinzen namens „Zi (子)“ berichten.',
      'En 1991, la fosa H3 de Huayuanzhuang sacó a la luz 1.558 piezas centradas en la vida íntima de un príncipe llamado «Zi (子)».',
      '1991年発掘の花園荘東地H3坑から出土した1,558片の甲骨は、「子」と呼ばれた商王族青年の私的日記でした。',
      'В 1991 году в яме H3 Хуаюаньчжуан найдено 1 558 пластин с личными записями княжича по имени «Цзы».'
    ),
    featureTitle: t7(
      '考古名坑 · 1991年花东 H3 甲骨里的贵族日常',
      'Famous Pit · Daily Life Inside Huayuanzhuang East H3',
      'Découverte · Le Quotidien de la Fosse H3 (1991)',
      'Sensation 1991 · Prinzen-Alltag aus Grube H3',
      'Hallazgo · La Vida Cotidiana en la Fosa H3 (1991)',
      '考古の秘宝・1991年発掘「花東甲骨」の親密な日常',
      'Находка 1991 года · Живой быт в записях ямы H3'
    ),
    featureStory: t7(
      '花东甲骨不仅有王室宴请、练习射箭与赏赐玉佩，这位「子」甚至还细心问过「新买来的乐器好不好听」「今天请哪几位朋友来吃肉喝酒」，充满了人情烟火气。',
      'Instead of grand wars, Prince Zi asked whether new chimes sounded sweet, who to invite for spiced ale, and if his beloved mother was well.',
      'Loin des grandes guerres, le prince Zi demandait si ses nouvelles cloches sonnaient juste et quels amis inviter à dîner.',
      'Statt großer Schlachten fragte Prinz Zi nach dem Klang neuer Glocken und lud Freunde zum Festmahl ein.',
      'Lejos de grandes guerras, el príncipe Zi preguntaba si sonaban bien sus campanas y a qué amigos invitar a cenar.',
      '花東の「子」は楽音や料理、友との集いを占い、三千年前の商代青年の温かな素顔を伝えています。',
      'Вместо войн княжич Цзы спрашивал о звучании новых колоколов и о том, кого из друзей позвать на пир.'
    ),
  },

  // Month 8 · Royal Hunts & Wild Spirits
  {
    char: '射',
    pit: 'Xiaotun & Chariot Pits · Anyang',
    era: 'Late Shang · c. 1200 BCE',
    category: 'relic',
    monthThemeId: 8,
    isFlagship: true,
    featureImage: './assets/anyang/yinxu-horse-arrows.jpg',
    featureCredit: 'Horse Bits & Bronze Arrowheads From Yinxu, IHP Academia Sinica (Wikimedia Commons)',
    inscriptionQuote: '丁卯卜，王往射鹿，獲？',
    title: t7(
      '射 · 引弓搭箭瞄准之姿',
      'She · Bow Drawn Steady With Bronze Arrow',
      'She · L’Arc Tendu avec Pointe de Bronze',
      'She · Gespannter Bogen und Bronzepfeil',
      'She · Arco Tenso con Punta de Bronce',
      '射・弓を引き矢をつがえた瞬間の象形',
      'Шэ · Натянутый лук со стрелой'
    ),
    reflection: t7(
      '弓弦拉满而箭矢稳稳架在手间。瞄准一处后再松弦，准星比力气更重要。',
      'Bowstring drawn steady while an arrow rests true—aiming calmly outperforms raw force.',
      'Corde tendue et flèche posée avec précision : la visée calme l’emporte sur la force brute.',
      'Die Sehne gespannt, der Pfeil ruhig aufgelegt — klares Zielen übertrifft rohe Kraft.',
      'Cuerda tensa y flecha firme: apuntar con calma supera siempre a la fuerza bruta.',
      '弓弦をいっぱいに引き、狙いを定めて矢を構える姿。焦らず的を見据える集中力が鍵です。',
      'Тетива натянута, стрела выверена — спокойный прицел важнее слепой силы.'
    ),
    artifactNote: t7(
      '甲骨文「射」字清晰描绘出复合弓、箭矢与手指扣弦之态；殷墟车马坑与墓葬出土了成捆双翼青铜镞与弓弭。',
      'Early forms show a recurve bow gripped with an arrow nocked; Yinxu tombs held bundles of barbed bronze arrowheads.',
      'Les graphies anciennes montrent un arc réflexe bandé ; les tombes de Yinxu recelaient des faisceaux de pointes en bronze.',
      'Frühe Zeichen zeigen einen Reflexbogen mit Pfeil; in Yinxu-Gräbern fanden sich Bündel bronzener Pfeilspitzen.',
      'Los signos muestran un arco compuesto con flecha; en Yinxu aparecieron haces de puntas de flecha en bronce.',
      '弓に矢をつがえた瞬間を描いた象形。殷墟の車馬坑や墓葬からは無数の精巧な青銅鏃が出土しています。',
      'Ранние формы изображают сложносоставной лук со стрелой — в могилах Иньсюй найдены целые колчаны бронзовых наконечников.'
    ),
    featureTitle: t7(
      '中研院藏 · 殷墟出土青铜马衔与双翼箭镞',
      'Excavated Gear · Yinxu Bronze Arrowheads & Horse Bits',
      'Artisanat Militaire · Mors et Pointes de Flèches de Yinxu',
      'Funde aus Yinxu · Trensen und Bronzepfeilspitzen',
      'Hallazgos · Bocados de Caballo y Puntas de Flecha',
      '出土遺物・殷墟の青銅馬銜と双翼青銅鏃',
      'Артефакты Иньсюй · Бронзовые удила и наконечники стрел'
    ),
    featureStory: t7(
      '殷墟发掘的商代马具与青铜箭镞（现部分典藏于台北中研院史语所及安阳殷墟博物馆）线条凌厉、倒刺锋利，见证了商代战车射手在田猎与边防中的精湛射艺。',
      'Razor-edged winged bronze arrowheads and horse bits excavated at Yinxu reveal the speed and precision of Shang chariot archers.',
      'Ces pointes ailées et mors de chevaux en bronze témoignent de la précision des archers sur char de l’époque Shang.',
      'Scharfkantige Bronzepfeilspitzen und Pferdegebisse zeugen von der Präzision der Streitwagenschützen von Yinxu.',
      'Las afiladas puntas de bronce aladas y bocados de caballo revelan la precisión de los arqueros en carro.',
      '殷墟から発掘された鋭利な双翼銅鏃と馬銜は、戦車上から放たれた商代射手の高い技術を示しています。',
      'Острые бронзовые наконечники и удила из Иньсюй показывают мастерство шанских лучников на колесницах.'
    ),
  },
  {
    char: '犬',
    pit: 'Xiaotun & Royal Cemetery · Anyang',
    era: 'Wu Ding Period · c. 1200 BCE',
    category: 'life',
    monthThemeId: 8,
    isFlagship: true,
    featureImage: './assets/anyang/yinxu-chariot-pit.jpg',
    featureCredit: 'Yinxu Archaeological Sacrificial Pit, Anyang (Wikimedia Commons)',
    inscriptionQuote: '癸巳卜，貞：令多犬網鹿于辳？',
    title: t7(
      '犬 · 翘耳卷尾的忠诚猎伴',
      'Quan · Alert Hound With Curled Tail',
      'Quan · Le Chien Fidèle aux Oreilles Dressées',
      'Quan · Der wachsame Jagdhund mit Ringelschwanz',
      'Quan · El Sabueso Alerta de Cola Enroscada',
      '犬・耳を立て尾を巻く忠実な猟犬',
      'Цюань · Чуткая гончая с загнутым хвостом'
    ),
    reflection: t7(
      '尖耳直竖、细腰长腿、尾尖向上卷曲。守候与同行本身就是一种静默的勇气。',
      'Pricked ears, lean stride, and curled tail—loyal companionship warms even the wildest trail.',
      'Oreilles dressées, taille fine et queue en boucle : une compagnie fidèle réchauffe chaque piste.',
      'Aufgestellte Ohren, schlanke Gestalt, gerollter Schwanz — treue Gefährten wärmen jeden Weg.',
      'Orejas erguidas, cuerpo ágil y cola rizada: la compañía fiel da aliento hasta en los senderos más ásperos.',
      'ピンと立てた耳と巻き上がった尻尾。三千年前から人と共に野を駆けた頼もしい相棒の姿です。',
      'Навострённые уши, поджарый стан и загнутый хвост — верный спутник с древнейших времён.'
    ),
    artifactNote: t7(
      '商代「犬」不仅是田猎助手，还有专管王室猎犬与警戒的官职「多犬」；殷墟墓葬常见随葬忠犬坑（腰坑）。',
      'Highly prized in Anyang, hounds accompanied royal hunts under officers titled “Many Dogs (多犬)” and guarded tombs.',
      'Très estimés à Anyang, les chiens accompagnaient les chasses royales sous la conduite des officiers « 多犬 ».',
      'In Anyang begleiteten Jagdhunde die Königsjagden unter eigenen Offizieren („多犬“) und bewachten Gräber.',
      'Muy apreciados en Anyang, los perros asistían a las cacerías reales bajo oficiales llamados «多犬».',
      '商代では王室猟犬を率いる「多犬」という官職まで置かれ、墓の腰坑にも忠犬が葬られました。',
      'В Аньяне существовал даже чин «повелителей псов» («多犬»), а верные собаки охраняли царские охоты.'
    ),
    featureTitle: t7(
      '殷墟动物史 · 「多犬」官职与三千年前的中华猎犬',
      'Shang Fauna · Royal Hounds & Tomb Guardians at Yinxu',
      'Faune Shang · Les Chiens de Chasse et Gardiens de Yinxu',
      'Tierwelt · Jagdhunde und Grabwächter in Yinxu',
      'Fauna Shang · Sabuesos Reales y Guardianes en Yinxu',
      '殷墟の動物史・官職「多犬」と商代の人と犬の絆',
      'Животный мир Шан · Царские псы и стражи гробниц'
    ),
    featureStory: t7(
      '考古发掘显示，殷墟大中型墓葬底部常挖有一座小巧「腰坑」专门安葬随行猎犬；而甲骨文还记有商王赐予妇好和大臣「犬」作哨兵与围猎伙伴。',
      'Central “waist pits” beneath Yinxu tombs often interred loyal hunting dogs—honoring their vigil in life and after.',
      'Des fosses centrales sous les tombes de Yinxu inhumaient souvent un chien de chasse fidèle veillant sur son maître.',
      'Zentrale „Taillengruben“ unter Yinxu-Gräbern betteten häufig treue Jagdhunde als Wächter ihres Herrn.',
      'Pequeñas fosas bajo las tumbas de Yinxu solían albergar fieles perros de caza junto a sus dueños.',
      '殷墟の墓の棺の下には「腰坑」と呼ばれる小穴が掘られ、生前主人に仕えた猟犬が大切に葬られました。',
      'В особых «поясных ямах» под гробницами Иньсюй бережно хоронили верных охотничьих псов.'
    ),
  },

  // Month 9 · Autumn Harvest & Bamboo Books
  {
    char: '文',
    pit: 'Writing Museum & Xiaotun · Anyang',
    era: 'Wu Ding Period · c. 1250 BCE',
    category: 'landmark',
    monthThemeId: 9,
    isFlagship: true,
    featureImage: './assets/anyang/writing-museum.jpg',
    featureCredit: 'National Museum of Chinese Writing, Anyang (Wikimedia Commons)',
    inscriptionQuote: '丁巳卜，大乙、文丁……',
    title: t7(
      '文 · 胸前刺画纹饰之形与汉字之文脉',
      'Wen · Tattooed Heart Pattern & Birth of Literature',
      'Wen · L’Ornement du Torse et la Naissance des Lettres',
      'Wen · Brustornament und Ursprung der Schriftkultur',
      'Wen · Trazos en el Pecho y Origen de las Letras',
      '文・胸に紋様を刻む姿と漢字文化の源流',
      'Вэнь · Узор на груди и исток словесности'
    ),
    reflection: t7(
      '正面立人胸膛绘以交错纹样。外修纹彩、内修心迹，人间美意皆从一笔一画流传。',
      'A standing figure bearing woven chest patterns—lines traced in patience outlast dynasties.',
      'Une silhouette ornée de motifs entrelacés sur le cœur : les traits tracés avec soin survivent aux empires.',
      'Eine Gestalt mit gewebtem Brustmuster — sorgsam gezogene Linien überdauern ganze Dynastien.',
      'Una figura con trazos entrelazados en el pecho: las líneas cuidadas sobreviven a los imperios.',
      '正面向きの人の胸に美しい紋様を描いた姿。一筆一画に込められた美意識が時代を超えて伝わります。',
      'Стоящая фигура с узором на груди — линии, нанесённые с душой, переживают целые династии.'
    ),
    artifactNote: t7(
      '甲骨文「文」最初描绘古人在胸膛绘制的对称纹身或礼衣花纹，后引申为纹理、文章、文明——安阳因此建起「中国文字博物馆」。',
      'Originally depicting decorative chest markings, 文 evolved to mean pattern, literature, and civilization—celebrated in Anyang’s Writing Museum.',
      'Figurée par des motifs sur le torse, la graphie 文 en vint à désigner écriture et civilisation à Anyang.',
      'Ursprünglich Körper- oder Gewandmuster, wurde 文 zum Inbegriff von Schrift und Kultur in Anyang.',
      'Originalmente un ornamento en el pecho, 文 pasó a significar escritura y civilización en Anyang.',
      '本来は胸の入れ墨や礼服の文様を描いた「文」は、やがて文字・文明の象徴となり安陽の文字博物館へと連なります。',
      'Изначально нательный узор на груди, знак «Вэнь» стал обозначением письменности и культуры.'
    ),
    featureTitle: t7(
      '安阳名片 · 「一片甲骨惊天下，一座博物藏古今」',
      'Anyang Pride · From Oracle Bones to the National Writing Museum',
      'Fierté d’Anyang · Des Os Oraculaires au Musée de l’Écriture',
      'Anyangs Stolz · Vom Orakelknochen zum Schriftmuseum',
      'Orgullo de Anyang · De los Huesos al Museo de la Escritura',
      '安陽の誇り・一片の甲骨から中国文字博物館へ',
      'Гордость Аньяна · От гадательной кости к Музею письменности'
    ),
    featureStory: t7(
      '安阳被誉为「中国书法之乡」与文字之都。从三千两百年前甲骨上的刀锋「文」字，到今天中国文字博物馆金碧辉煌的字坊长廊，汉字一脉从未中断。',
      'Celebrated as the cradle of Chinese script, Anyang preserves a continuous 3,200-year living lineage from sharp oracle chisels to modern typography.',
      'Berceau de l’écriture chinoise, Anyang préserve une lignée ininterrompue depuis 3 200 ans, du burin sur os à la typographie actuelle.',
      'Als Wiege der chinesischen Schrift bewahrt Anyang eine 3.200-jährige lebendige Tradition ohne Bruch.',
      'Cuna de la escritura china, Anyang custodia un linaje vivo ininterrumpido desde el cincel Shang hasta hoy.',
      '漢字の故郷・安陽では、三千二百年前の甲骨の刀刻から現代の文字に至るまで、一度も途切れることのない文脈が息づいています。',
      'Колыбель китайской письменности Аньян хранит непрерывную 3200-летнюю традицию живого слова.'
    ),
  },

  // Month 10 · 1928 Dig & Human Script Roots
  {
    char: '史',
    pit: 'Xiaotun Core · 1928 First Excavation',
    era: 'Wu Ding Period · c. 1250 BCE',
    category: 'story',
    monthThemeId: 10,
    isFlagship: true,
    featureImage: './assets/anyang/yinxu-1928-dig.jpg',
    featureCredit: 'Oct 1928 Yinxu Trial Excavation (Dong Zuobin & Li Chunyu, Public Domain)',
    inscriptionQuote: '王令大史寮（史官记录政事）',
    title: t7(
      '史 · 执简记事与 1928 年殷墟第一铲',
      'Shi · Hand Holding Records & the 1928 Yinxu Dig',
      'Shi · La Main Tenant les Archives & les Fouilles de 1928',
      'Shi · Hand mit Chronik & Grabungsbeginn 1928',
      'Shi · Mano con Tablilla y la Excavación de 1928',
      '史・記録の簡を執る手と1928年殷墟初掘',
      'Ши · Рука с табличкой летописи и раскопки 1928 года'
    ),
    reflection: t7(
      '右手稳稳握着记事简册或盛简器皿。把当下走过的日子诚实记下来，你就是自己的太史。',
      'A right hand holding a bamboo tally board—honest notes turn fleeting days into lasting history.',
      'Une main tenant une tablette d’archives : noter sincèrement chaque journée fait de chacun son propre historien.',
      'Eine Hand hält die Schreibtafel — ehrliche Notizen verwandeln flüchtige Tage in bleibende Geschichte.',
      'Una mano sostiene la tablilla de registro: anotar los días con verdad nos convierte en cronistas.',
      '記録の札を握る右手の象形。過ぎゆく日々を正直に書き留めること、それが「史」の原点です。',
      'Правая рука держит учётную табличку — честные записи превращают беглые дни в историю.'
    ),
    artifactNote: t7(
      '「史」画手执简器或猎网记事，商代已有「大史」「作册」专职记史；1928 年 10 月董作宾主持殷墟首次科学发掘，开启中国现代考古史。',
      'Drawing a hand holding a record tally, 史 named Shang court archivists—honored here on the anniversary of Dong Zuobin’s Oct 1928 Yinxu dig.',
      'Représentant une main tenant un registre, 史 désignait les archivistes Shang, honorés lors des fouilles d’octobre 1928.',
      'Eine Hand mit Zähltafel steht für 史 (Hofchronist) — im Gedenken an Dong Zuobins erste Grabung im Oktober 1928.',
      'Una mano con tablilla representa 史 (cronista real), en homenaje a la primera excavación científica de octubre de 1928.',
      '記録具を手にする官「史」は、1928年10月董作賓らが安陽小屯で開始した中国初の科学発掘とも重なります。',
      'Знак «Ши» (летописец) напоминает о первой научной экспедиции Дун Цзобиня в Иньсюй в октябре 1928 года.'
    ),
    featureTitle: t7(
      '历史瞬间 · 1928年10月安阳小屯的考古第一铲',
      'Historic Photo · Oct 1928 First Dig at Xiaotun, Anyang',
      'Photo Historique · Octobre 1928, Premiers Coups de Pioche',
      'Historisches Foto · Oktober 1928: Erster Spatenstich in Yinxu',
      'Foto Histórica · Octubre de 1928, Primera Excavación en Yinxu',
      '歴史的瞬間・1928年10月小屯での第一鍬',
      'Исторический кадр · Октябрь 1928 года, первые раскопки Сяотунь'
    ),
    featureStory: t7(
      '这张珍贵的 1928 年 10 月历史老照片，记录了年轻学者董作宾与李春昱在安阳小屯村田野中测量绘图的瞬间——那次试掘共出土 854 片有字甲骨，彻底改写了东方古史。',
      'This archival 1928 photograph captures Dong Zuobin and Li Chunyu surveying Xiaotun’s fields—yielding 854 inscribed bones and launching modern Chinese archaeology.',
      'Ce cliché d’octobre 1928 montre Dong Zuobin et Li Chunyu arpentant Xiaotun : 854 fragments inscrits allaient fonder l’archéologie chinoise moderne.',
      'Diese Aufnahme vom Oktober 1928 zeigt Dong Zuobin bei Vermessungsarbeiten in Xiaotun, die 854 beschriftete Knochen zutage förderten.',
      'Esta fotografía de 1928 muestra a Dong Zuobin midiendo los campos de Xiaotun donde brotaron 854 piezas inscritas.',
      '1928年10月のこの古写真は、小屯の畑で測量図を描く董作賓らの姿を写し、854片の甲骨出土で歴史を塗り替えました。',
      'Архивный снимок октября 1928 года запечатлел Дун Цзобиня в поле Сяотунь — тогда нашли первые 854 кости с надписями.'
    ),
  },
  {
    char: '目',
    pit: 'Xiaotun & Carved Bone Archive · Anyang',
    era: 'Wu Ding Period · c. 1220 BCE',
    category: 'life',
    monthThemeId: 10,
    isFlagship: true,
    featureImage: './assets/anyang/yinxu-carved-bone.jpg',
    featureCredit: 'Carved Kui-Dragon Bone From Xiaotun, Anyang (Wikimedia Commons)',
    inscriptionQuote: '癸卯卜，王目不延（疾目）？',
    title: t7(
      '目 · 横绘人眼瞳眸与骨雕毫芒',
      'Mu · Horizontal Eye & Fine Bone Carving',
      'Mu · L’Œil Horizontal et l’Art de l’Os Gravé',
      'Mu · Das gezeichnete Auge & feine Knochenschnitzerei',
      'Mu · El Ojo Trazado y el Hilo en Hueso Tallado',
      '目・横向きに描かれた瞳と繊細な骨彫',
      'Му · Горизонтальный глаз и тончайшая резьба по кости'
    ),
    reflection: t7(
      '眼眶与瞳仁在甲骨上最初横写，目光所及纤毫毕现。慢下来细察生活，往往看见平时忽略的温柔。',
      'Drawn horizontally with eyelids and pupil—slowing down reveals quiet details missed in haste.',
      'Dessiné à l’horizontale avec paupières et pupille : ralentir révèle les détails que la hâte efface.',
      'Waagerecht mit Lidern und Pupille gezeichnet — Innehalten enthüllt die feinen Spuren des Lebens.',
      'Dibujado en horizontal con párpados y pupila: detenerse revela detalles que la prisa oculta.',
      '最初は横向きに目蓋と瞳を描いた「目」。立ち止まってよく見れば、見落としていた微かな美しさに気づけます。',
      'Глаз с веками и зрачком рисовался горизонтально — неспешный взгляд замечает скрытую тонкость.'
    ),
    artifactNote: t7(
      '安阳小屯不仅刻写甲骨，工匠还用锋利刻刀在牛骨上雕刻出毫米级夔龙云雷纹（如图所示殷墟雕花骨器）。',
      'Yinxu carvers didn’t only write on bone—they incised millimeter-fine dragon reliefs across polished ceremonial bone.',
      'Les graveurs de Yinxu ciselaient aussi des dragons microscopiques sur des ossements rituels polis.',
      'Schnitzer in Yinxu gruben nicht nur Zeichen, sondern auch millimetergenaue Drachenreliefs in polierte Knochen.',
      'Los talladores de Yinxu no solo escribían sobre hueso: cincelaban relieves milimétricos de dragones sobre hueso pulido.',
      '殷墟の匠は文字を刻むだけでなく、牛骨にミリ単位の緻密な夔龍紋を彫り込んだ雕花骨器も残しました。',
      'Мастера Иньсюй вырезали на полированной кости не только письмена, но и ювелирные узоры драконов.'
    ),
    featureTitle: t7(
      '毫芒奇技 · 殷墟小屯出土夔龙纹雕花骨器',
      'Micro-Craft · Carved Kui-Dragon Bone From Xiaotun',
      'Chef-d’Œuvre · Os Sculpté aux Dragons de Xiaotun',
      'Feinstarbeit · Drachenverzierte Knochenschnitzerei aus Xiaotun',
      'Microartesanía · Hueso Tallado con Dragones de Xiaotun',
      '微細彫刻の極み・小屯出土「夔龍紋雕花骨」',
      'Ювелирная резьба · Костяная пластина с драконами из Сяотунь'
    ),
    featureStory: t7(
      '这件出土于安阳小屯的雕花骨器，以极细青铜刻刀或玉刀雕出层层嵌套的夔龙、饕餮与回纹，有的还镶嵌绿松石，眼目处尤其传神生动。',
      'Excavated at Xiaotun, this intricately carved bone artifact layers dragon and taotie motifs with hypnotic eyes cut down to a fraction of a millimeter.',
      'Découvert à Xiaotun, cet os sculpté superpose dragons et masques taotie aux yeux d’une finesse stupéfiante.',
      'Dieses in Xiaotun geborgene Schnitzwerk schichtet Drachen- und Taotie-Augen mit mikroskopischer Präzision.',
      'Hallado en Xiaotun, este hueso tallado superpone dragones y ojos taotie con precisión milimétrica.',
      '小屯出土のこの雕花骨器は、極小のノミで夔龍と饕餮の瞳まで見事に彫り出し、商代眼力の高さを物語ります。',
      'Найденная в Сяотунь резная кость поражает филигранными глазами драконов и масок таоте.'
    ),
  },
  {
    char: '疾',
    pit: 'Pit YH127 · Medical Archive',
    era: 'Wu Ding Period · c. 1250 BCE',
    category: 'story',
    monthThemeId: 10,
    isFlagship: true,
    featureImage: './assets/anyang/yinxu-divination-bones.jpg',
    featureCredit: 'Oracle Medical Records, Anyang (Wikimedia Commons)',
    inscriptionQuote: '甲子卜，殼貞：王疾齒？惟有祟？',
    title: t7(
      '疾 · 卧床发汗与中华最早医学病历',
      'Ji · Resting on a Bed & China’s Earliest Medical Log',
      'Ji · Alité sous la Sueur & Premiers Dossiers Médicaux',
      'Ji · Ruhen auf dem Lager & älteste Krankenakte',
      'Ji · Reposo en Lecho y Primer Registro Médico',
      '疾・寝台に横たわる人と中華最古の医療記録',
      'Цзи · Отдых на ложе и древнейшая история болезни'
    ),
    reflection: t7(
      '卧榻之上人形微汗休息。感到疲倦或不适时好好停下来歇息，本就是身体最聪明的愈合。',
      'A figure resting on a bed frame—pausing to rest when tired is the body’s oldest wisdom.',
      'Une silhouette allongée sur un lit : s’arrêter pour guérir est la plus ancienne sagesse du corps.',
      'Eine ruhende Gestalt auf dem Lager — Innehalten zur rechten Zeit ist die älteste Heilkunst.',
      'Una figura reposa sobre el lecho: detenerse a descansar a tiempo es la sabiduría más antigua.',
      '寝台に体を預けて汗を流し休む姿。疲れた時に立ち止まって養生することこそ、古今変わらぬ回復の知恵です。',
      'Человек отдыхает на ложе — умение вовремя остановиться и поберечь себя является древнейшей мудростью.'
    ),
    artifactNote: t7(
      '甲骨文「疾」象人卧于床榻之上（另有作矢中人腋下），YH127 出土了「疾目」「疾齿」「疾耳」「疾腹」等 30 余种最早临床病名。',
      'Depicting a person resting upon a bed frame, 疾 introduces China’s oldest clinical logs—from toothaches to eye strain at Yinxu.',
      'Montrant une personne allongée sur un lit, 疾 ouvre les plus anciennes notes cliniques chinoises, du mal de dents aux maux d’yeux.',
      'Ein Kranker auf dem Bettgestell (疾) leitet Chinas älteste medizinische Aufzeichnungen über Zahn- und Augenleiden ein.',
      'Una persona sobre el lecho (疾) inaugura los registros clínicos más antiguos de China, desde dolor dental hasta fiebres.',
      '寝台に臥す人を描いた「疾」は、「疾歯（虫歯）」「疾目」など30種超の最古の病名記録に見えます。',
      'Знак человека на ложе открывает древнейшие медицинские хроники Иньсюй — от зубной боли до жара.'
    ),
    featureTitle: t7(
      '殷契徵医 · 三千两百年前的「王牙疼了」',
      'Yinxu Medicine · Even King Wu Ding Divined Over Toothaches',
      'Médecine Shang · Les Maux de Dents du Roi Wu Ding',
      'Heilkunde · Wenn dem Shang-König der Zahn schmerzte',
      'Medicina Shang · El Dolor de Muelas del Rey Wu Ding',
      '殷契徴医・三千二百年前の「王の歯痛」卜辞',
      'Медицина Шан · Зубная боль царя У Дина на кости'
    ),
    featureStory: t7(
      '安阳甲骨不仅记国家大事，还真实保存了商王「疾齿」（牙痛）、妇好「疾首」以及用枣汤、酒醪敷治的记录，构成《黄帝内经》以前千年的中华医药史活化石。',
      'Anyang shells reveal relatable human moments—King Wu Ding asking why his teeth hurt and seeking herbal wine poultices long before classic medical texts.',
      'Les carapaces d’Anyang gardent la trace touchante des maux de dents de Wu Ding, soignés par décoctions bien avant les traités classiques.',
      'Die Knochen von Anyang berichten menschlich nah von Wu Dings Zahnschmerzen und Heilmitteln Jahrtausende vor dem Neijing.',
      'Las piezas de Anyang conservan el lado más humano: dolores dentales del rey Wu Ding tratados milenios antes de los tratados clásicos.',
      '安陽甲骨には武丁の「歯痛」や婦好の体調を案じ、薬酒や湯で癒やした記録まで残り、中華医学の原点となっています。',
      'На костях Аньяна сохранились удивительно живые записи о зубной боли царя У Дина и первых целебных настоях.'
    ),
  },

  // Month 11 · Pit YH127 Skies, Winds & Royal Dreams (NO overlap with Dec!)
  {
    char: '月',
    pit: 'Pit YH127 · Xiaotun, Anyang',
    era: 'Wu Ding Period · c. 1250 BCE',
    category: 'story',
    monthThemeId: 11,
    isFlagship: true,
    featureImage: './assets/anyang/yh127-pit.jpg',
    featureCredit: 'Pit YH127 Excavation, Anyang (Wikimedia Commons)',
    inscriptionQuote: '癸未卜，爭貞：旬亡禍？王占曰：有祟……旬壬申夕，月有食。',
    title: t7(
      '月 · 弯弯新月与 YH127「月有食」月食档案',
      'Yue · Waxing Crescent & the YH127 Lunar Eclipse Log',
      'Yue · Croissant de Lune & Archives d’Éclipses de YH127',
      'Yue · Mondsichel & Mondfinsternis-Archiv YH127',
      'Yue · Luna Creciente y Eclipses de la Fosa YH127',
      '月・三日月の象形とYH127「月有食」の月食実録',
      'Юэ · Полумесяц и летопись лунных затмений ямы YH127'
    ),
    reflection: t7(
      '弧月如钩内含微点。阴晴圆缺从不停止旋转，哪怕短暂食影遮蔽，月光终会复圆。',
      'A crisp crescent etched cleanly—even total eclipses pass, returning full silver light to the night sky.',
      'Un fin croissant gravé : même les éclipses totales s’effacent pour rendre à la nuit sa clarté.',
      'Eine feine Mondsichel — selbst totale Finsternisse ziehen vorüber und geben das Silberlicht zurück.',
      'Una media luna nítida: hasta los eclipses totales pasan y devuelven su luz serena a la noche.',
      '細く鋭い三日月の姿。たとえ一時「月食」の影に覆われても、月の満ち欠けはやがて輝きを取り戻します。',
      'Изящный серп луны — даже полное затмение проходит, возвращая ночному небу чистый свет.'
    ),
    artifactNote: t7(
      '1936 年出土于安阳小屯 YH127 坑的「宾组」月食卜辞，成为天文学史学家校准商王武丁绝对年代的黄金坐标。',
      'Bin-group lunar eclipse inscriptions from YH127 enabled modern astronomers to pinpoint King Wu Ding’s exact chronology.',
      'Les éclipses lunaires consignées dans la fosse YH127 ont permis aux astronomes de dater avec précision le règne de Wu Ding.',
      'Mondfinsternis-Einträge aus Grube YH127 halfen modernen Astronomen, die genaue Regierungszeit Wu Dings zu bestimmen.',
      'Las anotaciones de eclipses lunares en YH127 permitieron a los astrónomos datar con exactitud el reinado de Wu Ding.',
      'YH127坑出土の賓組「壬申夕、月有食」の刻辞は、天文学計算により武丁期の絶対年代を定める決定打となりました。',
      'Записи о лунных затмениях из ямы YH127 позволили современным астрономам точно датировать правление У Дина.'
    ),
    featureTitle: t7(
      '镇馆奇观 · 17,096片甲骨的 YH127 地下档案库',
      'Archaeological Wonder · Pit YH127 (17,096 Inscribed Shells)',
      'Prodige Archéologique · La Fosse YH127 (17 096 Pièces)',
      'Archäologisches Wunder · Grube YH127 (17.096 Stücke)',
      'Prodigio Arqueológico · La Fosa YH127 (17.096 Piezas)',
      '考古の奇跡・一万七千片が眠っていたYH127地下書庫',
      'Чудо археологии · Подземный архив ямы YH127 (17 096 пластин)'
    ),
    featureStory: t7(
      '1936 年夏，考古队在安阳小屯挖到一座直径仅 1.8 米的圆形灰坑 YH127，里面层层叠叠压着 17,096 片甲骨（其中整版大龟达三百余枚），后来为避战火整箱吊运保存，成为中华甲骨学最宝贵的皇家档案室。',
      'Only 1.8 meters wide yet packed with 17,096 shells—including 300 intact plastrons—Pit YH127 preserved a complete royal archive of late Shang astronomy and statecraft.',
      'Large d’à peine 1,8 mètre, la fosse YH127 recelait 17 096 fragments intacts d’astronomie et d’État Shang.',
      'Nur 1,8 Meter breit, barg Grube YH127 17.096 Panzer — ein komplettes Staats- und Himmelsarchiv der Shang.',
      'Con apenas 1,8 metros de diámetro, la fosa YH127 albergaba 17.096 piezas intactas de astronomía y archivo real.',
      '直径わずか1.8mの円坑から17,096点もの甲骨が重なり合って出土したYH127は、まさに商王朝のタイムカプセルでした。',
      'Яма шириной всего 1,8 м вместила 17 096 панцирей — подлинный государственный и астрономический архив Шан.'
    ),
  },
  {
    char: '風',
    pit: 'Pit YH127 · Royal Archive',
    era: 'Wu Ding Period · c. 1240 BCE',
    category: 'story',
    monthThemeId: 11,
    isFlagship: true,
    featureImage: './assets/anyang/yinxu-divination-bones.jpg',
    featureCredit: 'Yinxu Oracle Bone Inscriptions, Anyang (Wikimedia Commons)',
    inscriptionQuote: '東方曰析，風曰協；南方曰因，風曰微……',
    title: t7(
      '風 · 凤鸟振翼与商代「四方风名」',
      'Feng · Celestial Wings & the Four Shang Winds',
      'Feng · Ailes du Phénix & les Quatre Vents Shang',
      'Feng · Phönixschwingen & die Vier Winde',
      'Feng · Alas del Fénix y los Cuatro Vientos Shang',
      '風・神鳥の翼と世界最古の「四方風名」体系',
      'Фэн · Крылья феникса и имена четырёх ветров Шан'
    ),
    reflection: t7(
      '商人不写虚无的风，只画一只戴冠神鸟舒展长尾。好风借翼而起，随四时变换自有归向。',
      'Unable to draw invisible air, scribes drew a crested bird in flight—every season carries its own guiding breeze.',
      'Ne pouvant dessiner l’air invisible, les scribes traçaient un oiseau huppé — chaque saison porte son souffle.',
      'Da Luft unsichtbar ist, zeichneten Schreiber einen gekrönten Vogel — jede Jahreszeit bringt ihren eigenen Wind.',
      'Al ser invisible el viento, trazaron un ave coronada en vuelo: cada estación trae su propia brisa.',
      '目に見えない風を冠ある神鳥の羽ばたきで描いた字。四季の風はそれぞれ独自の名前と使命を帯びています。',
      'Невидимый ветер изображали венценосной птицей в полёте — каждый сезон несёт своё дыхание.'
    ),
    artifactNote: t7(
      '殷墟出土牛骨与大龟版记下了人类最早的「四方四风」完整命名体系（析协、因微、夷彝、宛伇），孕育后世二十四节气雏形。',
      'Anyang’s “Four Winds” inscription names all four cardinal spirits and winds—an early seed of the 24 Solar Terms.',
      'L’inscription des « Quatre Vents » d’Anyang nomme vents et esprits cardinaux, prémices des 24 périodes solaires.',
      'Anyangs „Vier-Winde-Knochen“ benennen alle Himmelsrichtungen und Jahreswinde — Vorläufer der 24 Sonnenzeiten.',
      'La inscripción de los «Cuatro Vientos» nombra los rumbos y brisas estacionales, germen de los 24 términos solares.',
      '殷墟の「四方風」刻辞は、東西南北の風神を体系化した世界最古の記録であり、二十四節気の源流とされます。',
      'Надпись «Четырёх ветров» из Аньяна даёт имена ветрам всех сторон света — предтече 24 сезонов.'
    ),
    featureTitle: t7(
      '风物气象 · 「东方曰析，风曰协」大字牛骨',
      'Meteorology · The Great “Four Cardinal Winds” Bone',
      'Météorologie · L’Os Monumental des Quatre Vents',
      'Wetterkunde · Der große Knochen der Vier Winde',
      'Meteorología · El Gran Hueso de los Cuatro Vientos',
      '気象の詩学・「東方曰析、風曰協」大字牛骨刻辞',
      'Метеорология Шан · Великая кость Четырёх ветров'
    ),
    featureStory: t7(
      '《合集》14294 大字牛胛骨刻辞字体雄浑饱满，清晰写明春东方风「协」、夏南方风「微」、秋西方风「彝」、冬北方风「伇」——将空间地理与草木生长周期完美耦合。',
      'Carved in bold monumental strokes (Heji 14294), this Anyang scapula pairs the four winds directly with spring growth, summer bloom, autumn harvest, and winter shelter.',
      'Gravée en grands traits monumentaux (Heji 14294), cette omoplate relie les quatre vents au cycle complet des saisons.',
      'In kräftigen Zügen eingegraben (Heji 14294), verbindet dieses Schulterblatt die vier Winde mit dem Jahreskreis der Natur.',
      'Tallada con trazos monumentales (Heji 14294), esta escápula enlaza los cuatro vientos con el ciclo anual completo.',
      '『合集14294』の雄大な刻辞は、四方の風名と草木の春生・夏長・秋収・冬蔵を結び付けた壮大な自然哲学です。',
      'Монументальная надпись (Хэцзи 14294) связывает четыре ветра с весенним ростом, летним жаром, жатвой и зимой.'
    ),
  },
  {
    char: '虹',
    pit: 'Pit YH127 · Royal Weather Archive',
    era: 'Wu Ding Period · c. 1250 BCE',
    category: 'story',
    monthThemeId: 11,
    isFlagship: true,
    featureImage: './assets/anyang/ox-oracle-bone.jpg',
    featureCredit: 'Shang Ox Bone Oracle Inscription (Wikimedia Commons)',
    inscriptionQuote: '王占曰：有祟。八日庚戌，有格云自東……有出虹自北，飲于河。',
    title: t7(
      '虹 · 双首饮河的商代彩虹奇观',
      'Hong · Two-Headed Sky Dragon Drinking From the River',
      'Hong · L’Arc-en-Ciel à Deux Têtes Buvant au Fleuve',
      'Hong · Der doppelköpfige Regenbogen am Fluss',
      'Hong · El Arcoíris Bicéfalo Bebiendo en el Río',
      '虹・双頭の龍が大河の水を飲む商代の虹',
      'Хун · Двуглавый радужный змей, пьющий воду из реки'
    ),
    reflection: t7(
      '穹拱之身两端各有龙首垂首饮水。古人用浪漫想象解释雨后七彩，奇崛又壮丽。',
      'An arched body with two dragon heads stooping toward the river—ancient awe painted rainbows alive.',
      'Un corps arqué doté de deux têtes penchées vers l’eau : l’émerveillement antique donnait vie à l’arc-en-ciel.',
      'Ein gewölbter Bogen mit zwei Köpfen über dem Fluss — altes Staunen machte den Regenbogen lebendig.',
      'Un arco curvado con dos cabezas inclinadas al agua: el asombro antiguo dio vida propia al arcoíris.',
      '橋のように反った胴体の両端に龍の頭を描いた「虹」。雨上がりの空への驚嘆が神話的な字を生みました。',
      'Изогнутая дуга с двумя головами, пьющими воду — древний трепет оживлял радугу в небе.'
    ),
    artifactNote: t7(
      '安阳出土「出虹自北饮于河」牛骨刻辞（《合集》10405反）是世界上最早对彩虹气象的细腻文学化记录之一。',
      'Heji 10405v preserves the vivid Shang report of dark eastern clouds followed by a northern rainbow “drinking from the Yellow River.”',
      'L’inscription Heji 10405v rapporte l’apparition d’un arc-en-ciel du nord « venant boire au Fleuve Jaune ».',
      'Heji 10405v schildert lebhaft dunkle Wolken im Osten und einen Regenbogen aus Norden, der „aus dem Fluss trinkt“.',
      'Heji 10405v describe con viveza nubes del este y un arcoíris del norte que «bebe agua del Río Amarillo».',
      '『合集10405反』の「北より虹出でて河に飲む」は、虹を生き物として描いた世界最古級の気象観察記録です。',
      'Надпись Хэцзи 10405v живо передаёт, как «с севера вышла радуга и стала пить из Хуанхэ».'
    ),
    featureTitle: t7(
      '名片卜辞 · 「八日庚戌，有出虹自北，饮于河」',
      'Classic Bone · “A Rainbow Emerged From the North to Drink”',
      'Archive Célèbre · « Un Arc-en-Ciel Vint Boire au Fleuve »',
      'Berühmte Inschrift · „Ein Regenbogen trank aus dem Fluss“',
      'Inscripción Célebre · «Un Arcoíris Salió del Norte a Beber»',
      '有名卜辞・「八日庚戌、北より虹出でて河に飲む」',
      'Знаменитая кость · «Вышла радуга с севера и пила из реки»'
    ),
    featureStory: t7(
      '这版藏于中国国家博物馆的安阳殷墟卜骨，写尽暴风雨前乌云蔽日、入暮时北方彩虹垂入大河饮水的壮观景象。对商王而言，气象异象正是天地发出的即时电报。',
      'Preserved from Anyang, this ox bone captures darkening dusk clouds breaking as a northern rainbow arches down to drink—cosmic poetry carved on bone.',
      'Conservée d’Anyang, cette omoplate saisit l’instant où des nuages sombres s’ouvrent devant un arc-en-ciel buvant au fleuve.',
      'Dieses Schulterblatt aus Anyang fängt den Augenblick ein, in dem ein Regenbogen nach dunklen Gewitterwolken über dem Strom erscheint.',
      'Conservada de Anyang, esta escápula captura nubes oscuras al ocaso y el arcoíris descendiendo sobre el río.',
      '暗雲が東から迫り、夕暮れに北から現れた虹が川面へ降り立つ瞬間を描き切った、殷墟卜辞屈指の文学的場面です。',
      'На этом обломке из Аньяна запечатлён драматичный закат: тёмные тучи с востока и радуга, спускающаяся к реке.'
    ),
  },
  {
    char: '夢',
    pit: 'Pit YH127 · Anyang',
    era: 'Wu Ding Period · c. 1250 BCE',
    category: 'story',
    monthThemeId: 11,
    isFlagship: true,
    featureImage: './assets/anyang/oracle-plastron-museum.jpg',
    featureCredit: 'National Museum of Chinese Writing, Anyang (Wikimedia Commons)',
    inscriptionQuote: '甲戌卜，殻貞：王夢，唯禍？',
    title: t7(
      '夢 · 卧席上眉目微蹙入梦之形',
      'Meng · Sleeper With Furrowed Brow on a Woven Mat',
      'Meng · Dormeur aux Sourcils Froncés en Songe',
      'Meng · Träumender auf der Schlafmatte',
      'Meng · Durmiente con Ceño Fruncido en Sueños',
      '夢・寝台の上で眉をひそめて夢を見る人',
      'Мэн · Спящий на циновке во власти сновидения'
    ),
    reflection: t7(
      '人卧榻上手足安放而眉眼微动。夜深千梦皆是心弦投影，天亮醒来仍是清醒行路人。',
      'Resting on a mat while brows stir gently in dream—night echoes deep feelings so dawn finds you clearer.',
      'Allongé sur sa natte, sourcils frémissants en songe : la nuit reflète l’âme pour mieux éclairer le matin.',
      'Auf der Matte ruhend, während Träume durch die Brauen ziehen — die Nacht klärt, was am Tag reift.',
      'Sobre la estera, con la frente inquieta en sueños: la noche decanta emociones para aclarar el alba.',
      '寝台に横たわり、眠りの中で眉を動かす姿。夜の夢は心の奥の声を映し、朝には静かな整理を与えてくれます。',
      'На циновке спящий хмурит брови во сне — ночь отзывается на тревоги души, готовя ясность к рассвету.'
    ),
    artifactNote: t7(
      '甲骨文「夢」画出人在床席（爿）上抬眉睁目惊梦之姿——武丁时期 YH127 窖穴保存了大量商王亲自问梦的「占梦」刻辞。',
      'Drawing a figure upon a bed frame with animated brows, 夢 anchors King Wu Ding’s extensive YH127 dream-interpretation archive.',
      'Dessinant une silhouette alitée aux sourcils animés, 夢 ancre les nombreuses tablettes d’oniromancie de Wu Ding.',
      'Eine Gestalt auf dem Bett mit bewegten Brauen bildet 夢 — zentral für Wu Dings reiches Traumarchiv aus YH127.',
      'Mostrando una figura en el lecho con cejas vivas, 夢 protagoniza los numerosos registros oníricos de Wu Ding.',
      '寝台に臥す人の大きな眉と目を描いた「夢」。武丁期のYH127坑には王自身の夢占い記録が多数残ります。',
      'Фигура на ложе с поднятыми бровями стала знаком «Мэн» — основой сонников царя У Дина.'
    ),
    featureTitle: t7(
      '殷墟心灵史 · 商王武丁为什么天天占梦？',
      'Royal Psychology · King Wu Ding’s Dream Archive',
      'Psychologie Antique · Le Journal de Rêves du Roi Wu Ding',
      'Seelengeschichte · Warum König Wu Ding Träume befragte',
      'Psicología Antigua · El Archivo de Sueños de Wu Ding',
      '殷墟の精神史・なぜ商王武丁は毎朝「夢」を占ったのか',
      'Психология древности · Зачем царь У Дин гадал о снах'
    ),
    featureStory: t7(
      '在殷墟占梦卜辞中，商王梦见先公先王、梦见猛虎白鹿或异邦来朝，都要一早烧灼龟甲求问「王梦唯吉？不唯祸？」——比西方系统解梦书早了一千余年。',
      'Over a millennium before classical dream treatises, King Wu Ding turned to tortoise shells at dawn whenever vivid dreams of ancestors or omens lingered.',
      'Plus d’un millénaire avant les traités classiques, Wu Ding interrogeait les carapaces dès l’aube sur ses songes nocturnes.',
      'Über ein Jahrtausend vor klassischen Traumdeutungen ließ Wu Ding bei Tagesanbruch Orakel über nächtliche Gesichte schlagen.',
      'Más de mil años antes de los tratados clásicos, Wu Ding consultaba el caparazón al alba sobre sus sueños nocturnos.',
      '夢の中で先祖や吉兆の獣を見た武丁は、夜明けとともに貞人を呼び亀甲に吉凶を問うたのです。',
      'Более чем за тысячу лет до античных сонников У Дин на рассвете проверял сны с помощью гадательного панциря.'
    ),
  },

  // Month 12 · Tomb M5 of Fu Hao & Royal Treasures (ZERO overlap with Nov!)
  {
    char: '婦',
    pit: 'Tomb M5 of Fu Hao · Anyang',
    era: 'Wu Ding Period · c. 1200 BCE',
    category: 'relic',
    monthThemeId: 12,
    isFlagship: true,
    featureImage: './assets/anyang/fuhao-tomb-statue.jpg',
    featureCredit: 'Tomb M5 of Fu Hao & Statue, Anyang (Wikimedia Commons)',
    inscriptionQuote: '辛未卜，呼婦好伐夷？王占曰：吉。',
    title: t7(
      '婦 · 女子持帚主内，亦能统兵万里',
      'Fu · Queen-General Fu Hao & Tomb M5',
      'Fu · La Reine-Générale Fu Hao & la Tombe M5',
      'Fu · Königin-Generalin Fu Hao & Grab M5',
      'Fu · La Reina y Generala Fu Hao y su Tumba M5',
      '婦・箒を持つ女性と無傷の王墓「婦好墓M5」',
      'Фу · Царица-полководец Фу Хао и гробница M5'
    ),
    reflection: t7(
      '左女右帚，既能持守室家洁净秩序，亦如妇好一般披甲领军。温柔与刚毅从不互斥。',
      'A kneeling figure holding a broom of stewardship—warmth at home and iron courage never contradict.',
      'Une silhouette féminine tenant le balai de la maison : douceur domestique et courage indomptable vont de pair.',
      'Eine kniende Gestalt mit Reisigbesen — häusliche Fürsorge und Feldherrnmut schließen sich niemals aus.',
      'Una mujer arrodillada sosteniendo la escoba del hogar: ternura y temple guerrero nunca se excluyen.',
      '箒を持つ女性の象形。家庭の清浄を守る温かさと、軍を率いた婦好の凛々しさはひとつに重なります。',
      'Женщина с метелкой порядка — забота о доме и воинская доблесть никогда не противоречат друг другу.'
    ),
    artifactNote: t7(
      '「婦好」是甲骨文出现最频繁的王后与女将军名字；1976 年郑振香先生发掘的殷墟 M5 墓，是唯一未遭盗掘的商代王室大墓。',
      'Unearthed intact in 1976 by archaeologist Zheng Zhenxiang, Tomb M5 yielded 1,928 exquisite funerary treasures for Queen Fu Hao.',
      'Découverte intacte en 1976 par Zheng Zhenxiang, la tombe M5 livra 1 928 trésors funéraires ayant appartenu à Fu Hao.',
      '1976 von Zheng Zhenxiang unberührt entdeckt, barg Grab M5 1.928 Beigaben für Königin-Generalin Fu Hao.',
      'Descubierta intacta en 1976 por Zheng Zhenxiang, la tumba M5 conservó 1.928 tesoros de la reina Fu Hao.',
      '1976年に鄭振香先生が発掘した婦好墓M5は、商代王室で唯一盗掘を免れ、1,928点もの副葬品を今日に伝えました。',
      'Открытая в 1976 году Чжэн Чжэньсян нетронутая гробница M5 сохранила 1 928 сокровищ царицы Фу Хао.'
    ),
    featureTitle: t7(
      '考古巅峰 · 1976年安阳妇好墓的千件奇珍',
      'Crown Jewel · Unlooted Royal Tomb M5 of Fu Hao',
      'Joyau de Yinxu · La Tombe Intacte de Fu Hao (1976)',
      'Kronjuwel · Das unberührte Königsgrab der Fu Hao',
      'Joya Suprema · La Tumba Intacta M5 de Fu Hao',
      '殷墟の至宝・1976年発掘の「婦好墓」千点の副葬品',
      'Венец раскопок · Нетронутая гробница Фу Хао (1976)'
    ),
    featureStory: t7(
      '妇好墓随葬青铜器 468 件（含双铜鸮尊、司母辛方鼎、百斤大铜钺）、玉器 755 件、象牙雕杯与海贝近七千枚。墓中器铭「婦好」二字，让三千年前这位奇女子跃然史册。',
      'Inside Tomb M5 lay 468 bronzes, 755 jades, carved ivory, and nearly 7,000 cowrie shells—each bearing her name “Fu Hao,” matching royal oracle bones word for word.',
      'À l’intérieur reposaient 468 bronzes, 755 jades et près de 7 000 cauris inscrits à son nom « Fu Hao », concordant mot pour mot avec les os.',
      'Im Grab lagen 468 Bronzen, 755 Jaden und fast 7.000 Kaurischnecken mit der Inschrift „Fu Hao“ — exakt übereinstimmend mit den Orakelknochen.',
      'En su interior yacían 468 bronces, 755 jades y casi 7.000 conchas cauri marcadas con «Fu Hao», concordando letra a letra con los oráculos.',
      '墓内からは468点の青銅器、755点の玉器、約7千枚の宝貝が出土し、器銘「婦好」が甲骨の記述と完全に一致しました。',
      'Внутри покоились 468 бронзовых изделий, 755 нефритов и почти 7 000 раковин каури с надписью «Фу Хао».'
    ),
  },
  {
    char: '戈',
    pit: 'Tomb M5 of Fu Hao · Anyang',
    era: 'Wu Ding Period · c. 1200 BCE',
    category: 'relic',
    monthThemeId: 12,
    isFlagship: true,
    featureImage: './assets/anyang/fuhao-turquoise-ge.jpg',
    featureCredit: 'Bronze Ge Inlaid with Turquoise From Fu Hao Tomb, NMC (Wikimedia Commons)',
    inscriptionQuote: '辛巳卜，執戈以征？',
    title: t7(
      '戈 · 嵌绿松石铜戈与仪仗锋芒',
      'Ge · Turquoise-Inlaid Bronze Halberd of Tomb M5',
      'Ge · Hallebarde de Bronze Incrustée de Turquoise',
      'Ge · Türkis-eingelegte Bronzehellebarde aus Grab M5',
      'Ge · Alabarda de Bronce con Turquesa de la Tumba M5',
      '戈・トルコ石象嵌青銅戈と商代儀仗の輝き',
      'Гэ · Бронзовый клевец с бирюзовой инкрустацией'
    ),
    reflection: t7(
      '长柲横援直锋。「止戈为武」，真正的锋芒从不轻易出鞘，只为守住珍视的和平。',
      'Long shaft meeting a horizontal blade—true mastery holds sharp power in peaceful restraint.',
      'Longue hampe et lame transversale : la vraie force garde son tranchant au service de la paix.',
      'Langer Schaft und Querklinge — wahre Stärke wahrt Schärfe im Dienst des Friedens.',
      'Asta larga y hoja transversal: la verdadera fuerza resguarda su filo al servicio de la paz.',
      '長い柄に横刃を着けた古代の武器「戈」。「戈を止むるを武と為す」の通り、平和を守るための威儀です。',
      'Длинное древко с поперечным клинком — истинная мощь хранит остроту ради защиты мира.'
    ),
    artifactNote: t7(
      '「戈」是商代最核心的青铜兵器与礼器；妇好墓出土的玉援铜戈在青铜内身嵌满绿松石兽面纹，华美绝伦。',
      'Combining a luminous jade blade with a turquoise-inlaid bronze tang, Tomb M5’s ceremonial Ge blurs weapon and jewelry.',
      'Unissant lame de jade et soie de bronze incrustée de turquoise, ce Ge de la tombe M5 allie arme et joyau.',
      'Eine leuchtende Jade-Klinge in türkisverziertem Bronzeschaft macht diese Prunkwaffe aus Grab M5 zum Juwel.',
      'Uniendo hoja de jade y espiga de bronce con turquesa, este Ge ceremonial funde arma y joya real.',
      '婦好墓出土の玉援銅戈は、透き通る玉の刃とトルコ石を嵌め込んだ青銅の茎が織りなす至高の儀仗器です。',
      'Парадный клевец из гробницы Фу Хао соединяет нефритовое лезвие с бронзой и тонкой бирюзовой инкрустацией.'
    ),
    featureTitle: t7(
      '馆藏瑰宝 · 妇好墓嵌绿松石铜戈与青铜大钺',
      'Museum Masterwork · Turquoise-Inlaid Ge Halberd',
      'Chef-d’Œuvre · La Hallebarde Incrustée de Turquoise',
      'Museumsschatz · Türkis-eingelegte Prunkhellebarde',
      'Obra Maestra · Alabarda Real con Turquesa',
      '国宝・婦好墓出土「嵌緑松石銅戈」の威容',
      'Шедевр музея · Парадный клевец с бирюзой из гробницы Фу Хао'
    ),
    featureStory: t7(
      '妇好既是温柔的王后，也是获商王授予重型青铜大钺（军权象征）的传奇统帅。这柄绿松石镶嵌铜戈工艺繁复，只在皇家阅兵与祭礼时映照日光。',
      'Awarded heavy bronze battle-axes as commander-in-chief, Fu Hao carried turquoise-inlaid jade halberds purely for royal ceremonies and triumph.',
      'Investie des grandes haches de commandement, Fu Hao arborait cette hallebarde sertie de turquoise lors des triomphes.',
      'Als Heerführerin mit schweren Prunkäxten ausgezeichnet, führte Fu Hao diese Türkis-Hellebarde bei Triumphfeiern.',
      'Investida como generala con grandes hachas de mando, Fu Hao lucía esta alabarda con turquesa en ceremonias reales.',
      '軍権の象徴である大銅鉞を授かった女将軍・婦好の墓には、凱旋や大礼を飾った宝石のような銅戈が納められました。',
      'Фу Хао была удостоена царских боевых секир, а её бирюзовый клевец блистал на парадных смотрах и триумфах.'
    ),
  },
  {
    char: '監',
    pit: 'Tomb M5 of Fu Hao · Anyang',
    era: 'Wu Ding Period · c. 1200 BCE',
    category: 'relic',
    monthThemeId: 12,
    isFlagship: true,
    featureImage: './assets/anyang/fuhao-bronze-mirror.jpg',
    featureCredit: 'Shang Bronze Mirror From Fu Hao Tomb, NMC (Wikimedia Commons)',
    inscriptionQuote: '丁卯卜，王監（照水自省，明察得失）？',
    title: t7(
      '監 · 俯身照鉴水面与商代叶脉纹铜镜',
      'Jian · Looking Into Still Water & Fu Hao’s Bronze Mirror',
      'Jian · Se Mirer dans l’Eau Calme & le Miroir de Fu Hao',
      'Jian · Spiegelung im Wassergefäß & Bronzespiegel',
      'Jian · Reflejo en Agua Serena y el Espejo de Bronce',
      '監・水盤を覗き込む姿と婦好墓出土の銅鏡',
      'Цзянь · Взгляд в чашу с водой и бронзовое зеркало'
    ),
    reflection: t7(
      '一人俯首凝视盛水「皿」盆中的倒影。「以铜为鉴」，时常照见本心方能长明。',
      'A figure leaning over a water basin to meet their own eyes—self-reflection keeps judgment bright.',
      'Une silhouette penchée sur un bassin d’eau pour rencontrer son propre regard : l’examen de soi éclaire le cœur.',
      'Eine Gestalt beugt sich über ein Wasserbecken — ruhige Selbstbesinnung hält den Blick klar.',
      'Una figura inclinada sobre una jofaina de agua contempla su reflejo: mirarse por dentro aclara el rumbo.',
      '水を張った器を覗き込み、自分の姿を映す象形。静かに自らを見つめ直すことで心は澄み渡ります。',
      'Человек склонился над чашей с водой, глядя на своё отражение — самопознание хранит ясность ума.'
    ),
    artifactNote: t7(
      '「監」是古代最早的「镜（鑑）」字——先民注水大盆照容，而在安阳妇好墓中则一口气出土了四面精美的商代青铜镜！',
      'Literally picturing someone gazing into a water basin (皿), 監 meant “mirror”—complemented by 4 cast bronze mirrors in Fu Hao’s tomb.',
      'Figurée par un regard penché sur un bassin d’eau, 監 signifiait « miroir », rejoint par quatre miroirs de bronze dans la tombe M5.',
      'Wer in ein Wasserbecken (皿) blickt, bildet 監 („Spiegel“) — dazu fanden sich vier echte Bronzespiegel im Grab der Fu Hao.',
      'Quien se inclina sobre una vasija de agua forma 監 («espejo»); la tumba M5 conservó además cuatro espejos de bronce.',
      '青銅鏡以前、人々は水盆に顔を映して身を整えました。婦好墓からは中国最古級となる4面の青銅鏡も出土しています。',
      'Изначально «Цзянь» — взгляд в чашу с водой (зеркало); при этом в гробнице Фу Хао найдены и четыре бронзовых зеркала.'
    ),
    featureTitle: t7(
      '考古名珍 · 妇好墓四面商代青铜镜打破断代史',
      'History Shifted · Bronze Mirrors From Tomb M5',
      'Révélation · Les Miroirs en Bronze de la Tombe M5',
      'Meilenstein · Bronzespiegel der Shang aus Grab M5',
      'Hito · Los Espejos de Bronce de la Tumba M5',
      '歴史を塗り替えた遺物・婦好墓出土の商代青銅鏡',
      'Исторический прорыв · Бронзовые зеркала из гробницы M5'
    ),
    featureStory: t7(
      '在 1976 年妇好墓出土之前，学界普遍认为中国直到春秋战国才出现青铜镜。妇好墓四面背饰叶脉纹与弦纹的高锡青铜镜一经问世，直接将中国铜镜史整整提前八百余年！',
      'Before 1976, scholars thought bronze mirrors began centuries later. Four high-tin mirrors from Fu Hao’s tomb pushed China’s mirror history back over 800 years.',
      'Avant 1976, on croyait le miroir de bronze bien plus tardif ; les quatre miroirs de Fu Hao reculèrent cette histoire de 800 ans.',
      'Vor 1976 hielt man Bronzespiegel für viel jünger — vier Exemplare aus Fu Haos Grab verlegten ihre Geschichte um über 800 Jahre zurück.',
      'Antes de 1976 se creía que los espejos de bronce eran muy posteriores; estos cuatro ejemplares retrotrajeron su historia 800 años.',
      '1976年の婦好墓発掘まで銅鏡は春秋戦国以降の発明とされていましたが、この4面の出土で歴史が800年以上遡りました。',
      'До 1976 года считалось, что бронзовые зеркала появились много позже — четыре зеркала Фу Хао углубили их историю на 800 лет.'
    ),
  },
  {
    char: '磬',
    pit: 'Wuguan & Tomb M5 · Anyang',
    era: 'Late Shang · c. 1200 BCE',
    category: 'relic',
    monthThemeId: 12,
    isFlagship: true,
    featureImage: './assets/anyang/shang-tiger-qing.jpg',
    featureCredit: 'Shang Stone Qing with Tiger Design, NMC / Yinxu (Wikimedia Commons)',
    inscriptionQuote: '丁巳卜，奏磬于祖乙？',
    title: t7(
      '磬 · 悬石击敲与商代虎纹大石磬',
      'Qing · Suspended Chime Stone & the Tiger Qing',
      'Qing · Pierre Sonore Suspendue & Tigre Sculpté',
      'Qing · Hängender Klangstein mit Tigerrelief',
      'Qing · Piedra Sonora Colgante del Tigre Shang',
      '磬・吊るした石を槌で叩く「虎紋大石磬」',
      'Цин · Подвесной звучащий камень с тигром'
    ),
    reflection: t7(
      '左侧如悬垂三角形石磬，右手执槌轻叩，声响清越穿透云霄。凡石中藏声者，经敲打方显真音。',
      'A suspended triangle of limestone struck by a mallet—resonant stone holds music waiting for one steady tap.',
      'Un triangle de pierre suspendu frappé au maillet : même la pierre recèle une musique claire sous un geste juste.',
      'Ein hängender Klangstein unter dem Schlägel — selbst stummer Stein birgt klaren Ton bis zum rechten Anschlag.',
      'Una piedra triangular suspendida bajo el mazo: incluso la roca guarda música clara a la espera del toque justo.',
      '吊るした石板を右手の槌で打つ象形。固い石の中にも、打ち鳴らすことで澄んだ響きが宿っています。',
      'Подвешенный камень под ударом молоточка — даже твёрдый камень хранит чистый звук для верного прикосновения.'
    ),
    artifactNote: t7(
      '安阳武官村大墓出土的商代「虎纹特磬」长达 84 厘米，以整块灰色石灰岩精雕猛虎伏卧之态，至今仍能敲出清越金石乐音。',
      'Carved from 84 cm limestone at Wuguan Village, Anyang’s Tiger Qing still rings with crystal-clear pentatonic resonance today.',
      'Taillé dans un bloc de 84 cm à Wuguan, le grand Qing au Tigre d’Anyang résonne encore aujourd’hui d’un timbre cristallin.',
      'Der 84 cm große Tiger-Klangstein aus Wuguan bei Anyang erklingt noch heute mit kristallklarem Ton.',
      'Tallado en caliza de 84 cm en Wuguan, el Gran Qing del Tigre aún resuena hoy con timbre cristalino.',
      '安陽武官村出土の「虎紋大石磬」は全長84cmの石灰岩に猛虎を刻み、今なお澄み切った五音の響きを奏でます。',
      'Высеченный в Угуань 84-сантиметровый «камень с тигром» до сих пор издаёт кристально чистый музыкальный звон.'
    ),
    featureTitle: t7(
      '金石雅音 · 安阳武官村出土商代「虎纹大石磬」',
      'Stone Music · The 3,200-Year-Old Tiger Qing of Anyang',
      'Musique de Pierre · Le Grand Qing au Tigre d’Anyang',
      'Klangkunst · Der 3.200 Jahre alte Tiger-Klangstein',
      'Música Lítica · El Gran Qing del Tigre de Anyang',
      '金石の響き・安陽武官村出土「虎紋石磬」の音響奇跡',
      'Музыка камня · 3200-летний звучащий камень с тигром из Аньяна'
    ),
    featureStory: t7(
      '古人说「金石之声」里的「石」，指的就是石磬。这面安阳殷墟虎纹特磬将猛虎蓄势扑跃的剪影与五音共鸣融为一体，每逢宗庙大典轻敲，声闻数里、震慑人心。',
      'Ancient texts pair “bronze and stone” (金石) to praise ritual resonance—led by this crouched-tiger stone chime unearthed in Anyang.',
      'Les classiques unissent « bronze et pierre » (金石) pour louer l’harmonie rituelle incarnée par ce tigre sculpté d’Anyang.',
      'Das Paar „Bronze und Stein“ (金石) preist genau jene sakrale Resonanz, die dieser Tiger-Klangstein aus Anyang verkörpert.',
      'Los clásicos unen «bronce y piedra» (金石) para elogiar la resonancia sagrada que encarna este tigre esculpido.',
      '「金石の響き」の「石」を象徴する安陽の虎紋大石磬。宗廟の礼においてその清冽な音は人々の心を震わせました。',
      'Выражение «звук металла и камня» (金石) обязано своим рождением именно таким ритуальным камням из Аньяна.'
    ),
  },
];
