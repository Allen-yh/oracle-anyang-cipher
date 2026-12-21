import { LangCode, MonthlyHallTheme } from '../types/oracle';

export const EXHIBITION_EPOCH = {
  year: 2026,
  month0: 0, // January (0-indexed)
  day: 1,
} as const;

export const EXHIBITION_EPOCH_KEY = '2026-01-01';

const m = (
  zh: string,
  en: string,
  fr: string,
  de: string,
  es: string,
  ja: string,
  ru: string
): Record<LangCode, string> => ({ zh, en, fr, de, es, ja, ru });

export const MONTHLY_THEMES: Record<number, MonthlyHallTheme> = {
  1: {
    month: 1,
    hallCode: 'HALL I',
    siteKey: 'xiaotun',
    heroImage: './assets/anyang/xiaotun-palace-earth.jpg',
    title: m(
      '宗庙礼始 · 岁首祭典厅',
      'Hall I · Royal Altar & Ancestral Rites',
      'Salle I · Autel Royal & Rites Ancestraux',
      'Saal I · Königsaltar & Ahnenriten',
      'Sala I · Altar Real y Ritos Ancestrales',
      '第一室・宗廟祭祀と歳首の礼',
      'Зал I · Царский алтарь и обряды предков'
    ),
    subtitle: m(
      '小屯宫殿宗庙基址 · 敬天法祖之源',
      'Xiaotun Palace-Temple Foundations · Opening the Shang Year',
      'Fondations palatiales de Xiaotun · Ouverture de l’année Shang',
      'Palastfundamente von Xiaotun · Beginn des Shang-Jahres',
      'Cimientos palaciegos de Xiaotun · Inicio del año Shang',
      '小屯宮殿宗廟基壇・商代一年の始まり',
      'Фундаменты дворцов Сяотунь · Начало года Шан'
    ),
    curatorialNote: m(
      '岁首正月，商王立于小屯夯土宗庙基址行岁祭之礼。本展厅聚焦祭祀、宗祖、祈福与王都礼制甲骨。',
      'At the opening of the year, Shang kings held ancestral ceremonies on Xiaotun’s tamped-earth temple terraces.',
      'Au seuil de l’année, les rois Shang célébraient les ancêtres sur les terrasses rituelles de Xiaotun.',
      'Zu Jahresbeginn vollzogen die Shang-Könige Ahnenopfer auf den Stampflehmterrassen von Xiaotun.',
      'Al inicio del año, los reyes Shang oficiaban ritos ancestrales sobre las terrazas de tierra apisonada de Xiaotun.',
      '歳首の正月、商王は小屯の版築宗廟基壇にて祖霊を祀りました。祭祀と祈福の甲骨字を集めた展示室です。',
      'В начале года цари Шан совершали обряды предкам на утрамбованных террасах храмов Сяотунь.'
    ),
    preferredChars: ['元', '祭', '祖', '福', '吉', '示', '祥', '祉', '祀', '祝', '祈', '商', '帝', '宗', '礼', '祏', '祐', '祠', '神', '秉', '牢', '中'],
  },
  2: {
    month: 2,
    hallCode: 'HALL II',
    siteKey: 'yh127',
    heroImage: './assets/anyang/oracle-plastron-museum.jpg',
    title: m(
      '洹水春醒 · 龟甲初占厅',
      'Hall II · Vernal Awakening & First Shells',
      'Salle II · Éveil Printanier & Premières Carapaces',
      'Saal II · Frühlingserwachen & Erste Orakelpanzer',
      'Sala II · Despertar Primaveral y Primeros Caparazones',
      '第二室・洹水の春醒と亀甲の初占',
      'Зал II · Весеннее пробуждение и первые гадания'
    ),
    subtitle: m(
      '小屯 YH127 甲骨窖穴 · 破土萌生与钻凿问兆',
      'Pit YH127 · Sprouting Earth & Fresh Divination Cracks',
      'Fosse YH127 · Premiers germes & entailles oraculaires',
      'Grube YH127 · Erwachende Erde & erste Risse',
      'Fosa YH127 · Brotes de primavera y primeras grietas',
      '小屯YH127甲骨坑・芽吹きと卜兆の始まり',
      'Яма YH127 · Первые ростки и трещины на панцире'
    ),
    curatorialNote: m(
      '二月草木初萌，贞人洁净龟腹甲，以火灼裂定全年新局。展厅收录「卜」「占」「生」等春生卜辞。',
      'As sprouts pierced the loess soil, diviners cleansed turtle plastrons to chart the turning spring.',
      'Quand les jeunes pousses perçaient le lœss, les devins purifiaient les plastrons pour interroger le printemps.',
      'Wenn die ersten Triebe aus dem Löss brachen, reinigten Wahrsager die Bauchpanzer für das Frühjahr.',
      'Cuando brotaban las hierbas del loes, los adivinos purificaban los caparazones para augurar la primavera.',
      '草木が芽吹く二月、占人たちは亀甲を清めて春の行方を占いました。',
      'Когда первые ростки пробивали лёсс, предсказатели очищали панцири для весенних гаданий.'
    ),
    preferredChars: ['卜', '生', '龜', '安', '占', '春', '萌', '屯', '屮', '草', '林', '木', '兆', '貞', '宁', '氣', '若', '兹', '啓', '和', '新'],
  },
  3: {
    month: 3,
    hallCode: 'HALL III',
    siteKey: 'xiaotun',
    heroImage: './assets/anyang/yinxu-divination-bones.jpg',
    title: m(
      '王田藉礼 · 稼穑祈年厅',
      'Hall III · Royal Plowing & Millet Harvest',
      'Salle III · Labour Royal & Prières des Moissons',
      'Saal III · Königspflügen & Hirsegebete',
      'Sala III · Arado Real y Plegarias de Cosecha',
      '第三室・王田の藉礼と受年祈願',
      'Зал III · Царская пахота и молитвы об урожае'
    ),
    subtitle: m(
      '中原沃土 · 殷商农事受年刻辞专档',
      'Anyang Loess Terraces · Agricultural & Harvest Records',
      'Terres fertiles d’Anyang · Archives agricoles Shang',
      'Lössfelder von Anyang · Agrar-Orakel der Shang',
      'Tierras fértiles de Anyang · Registros agrícolas Shang',
      '安陽の沃野・商代農事「受年」卜辞特集',
      'Плодородные земли Аньяна · Земледельческие оракулы'
    ),
    curatorialNote: m(
      '「受年」乃商代最重要国事占卜之一。此厅汇集「禾」「年」「田」「牛」等农耕与牲祭字例。',
      'Praying for abundant millet (“受年”) anchored Shang survival. Explore glyphs of grain, fields, and oxen.',
      'Implorer la récolte (« 受年 ») guidait la vie du royaume. Découvrez les signes du grain, des champs et du bétail.',
      'Die Bitte um reiche Ernte („受年“) prägte den Frühling. Entdecken Sie Zeichen für Hirse, Felder und Rinder.',
      'Rogar por la cosecha («受年») sostenía al reino. Explora grafías de mijo, campos y bueyes.',
      '「受年（豊作）」は商代国家の最重要祈願でした。禾・年・田・牛など農耕の甲骨を集めています。',
      'Молитвы о богатом урожае проса («受年») были опорой державы Шан.'
    ),
    preferredChars: ['年', '禾', '牛', '田', '土', '受', '黍', '麥', '米', '羊', '牡', '牝', '物', '牧', '農', '耕', '井', '疆', '圃', '苗'],
  },
  4: {
    month: 4,
    hallCode: 'HALL IV',
    siteKey: 'xiaotun',
    heroImage: './assets/anyang/yinxu-chariot.jpg',
    title: m(
      '涉洹行旅 · 古道舟车厅',
      'Hall IV · Boats on the Huan & Open Roads',
      'Salle IV · Barques sur la Huan & Routes Royales',
      'Saal IV · Boote auf dem Huan & Alte Wege',
      'Sala IV · Barcas en el Huan y Caminos Reales',
      '第四室・洹水の舟楫と古道行旅',
      'Зал IV · Ладьи на Хуаньхэ и древние дороги'
    ),
    subtitle: m(
      '洹水三面环抱 · 殷都交通、行旅与足迹文字',
      'The Huan River Bend · Footprints, Boats & Expeditions',
      'Méandre de la Huan · Pas, barques et expéditions',
      'Flussschleife des Huan · Schritte, Boote und Reisen',
      'Meandro del río Huan · Pasos, barcas y rutas',
      '洹水の湾曲部・歩みと舟、古道を行く文字',
      'Излучина Хуаньхэ · Тропы, ладьи и странствия'
    ),
    curatorialNote: m(
      '三千年前商王出行每问「涉洹亡灾」。从「步」「行」到「舟」，看古人把行走的节奏刻成字。',
      'Before crossing the Huan River or marching down Xiaotun lanes, scribes carved footsteps and boats on bone.',
      'Avant de traverser la Huan ou de partir en tournée, les scribes gravaient pas et barques sur l’os.',
      'Vor jeder Überquerung des Huan ritzten Schreiber Fußspuren und Boote als Wegweiser ein.',
      'Antes de cruzar el río Huan, los escribas tallaban huellas y barcas para augurar un viaje seguro.',
      '「洹を渉るに災い無きか」と問うた旅の卜辞から、歩・舟・行の躍動を辿ります。',
      'Перед переправой через Хуаньхэ писцы вырезали знаки шагов и ладей.'
    ),
    preferredChars: ['步', '舟', '水', '行', '涉', '往', '來', '出', '入', '道', '途', '遠', '止', '登', '進', '延', '通', '逐', '遣', '正', '方'],
  },
  5: {
    month: 5,
    hallCode: 'HALL V',
    siteKey: 'xiaotun',
    heroImage: './assets/anyang/houmuwu-ding.jpg',
    title: m(
      '苗圃铸铜 · 烈火陶范厅',
      'Hall V · Miaopu Foundries & Molten Bronze',
      'Salle V · Fonderies de Miaopu & Bronze en Fusion',
      'Saal V · Bronzegießereien von Miaopu & Glut',
      'Sala V · Fundiciones de Miaopu y Bronce Fundido',
      '第五室・苗圃の鋳銅工房と千度の炉火',
      'Зал V · Мастерские Мяопу и литьё бронзы'
    ),
    subtitle: m(
      '安阳苗圃北地铸铜作坊 · 1100°C 熔炉与百工巧艺',
      'Miaopu North Foundry · Piece-Mold Mastery & Artisans',
      'Fonderie de Miaopu Nord · Moules d’argile et artisans',
      'Gießerei Miaopu Nord · Lehmformen und Handwerkskunst',
      'Fundición de Miaopu Norte · Moldes de arcilla y oficios',
      '安陽苗圃北地鋳銅遺跡・塊笵法と匠の技',
      'Литейные печи Мяопу · Мастерство бронзового века'
    ),
    curatorialNote: m(
      '殷墟苗圃北地出土大量陶范与铜渣，熔炉突破千度。此厅聚焦青铜重器、火候淬炼与商代工官。',
      'Vast clay piece-mold workshops south of Xiaotun forged monumental vessels over 1,100°C hearths.',
      'Les ateliers au sud de Xiaotun façonnaient des bronzes monumentaux à plus de 1 100 °C.',
      'Die Werkstätten von Miaopu schmolzen Bronze bei über 1.100 °C für kolossale Ritualgefäße.',
      'Los talleres al sur de Xiaotun fundían bronces monumentales en hornos que superaban los 1100 °C.',
      '千度を超える炉で巨大青銅器を鋳造した苗圃北地工房の記憶を辿る展示室です。',
      'Мастерские южнее Сяотунь плавили бронзу при 1100°C для монументальных сосудов.'
    ),
    preferredChars: ['火', '戊', '鼎', '工', '鑄', '斤', '斧', '器', '用', '作', '成', '皿', '鬲', '鬳', '豆', '金', '刀', '石', '炎', '炙'],
  },
  6: {
    month: 6,
    hallCode: 'HALL VI',
    siteKey: 'yh127',
    heroImage: './assets/anyang/yinxu-new-museum.jpg',
    title: m(
      '夏至天威 · 殷墟大观厅',
      'Hall VI · Summer Zenith & Grand Yinxu',
      'Salle VI · Zénith d’Été & Grand Yinxu',
      'Saal VI · Sommersonnenwende & Großes Yinxu',
      'Sala VI · Solsticio de Verano y Gran Yinxu',
      '第六室・夏至の雷霆と大邑商の景観',
      'Зал VI · Летний зенит и величие Иньсюй'
    ),
    subtitle: m(
      '殷墟博物馆新馆 · 大邑商天穹、雷电与江河',
      'Yinxu Museum New Hall · Heaven, Thunder & Great Rivers',
      'Nouveau Musée de Yinxu · Ciel, tonnerre et fleuves',
      'Neues Yinxu-Museum · Himmel, Donner und Ströme',
      'Nuevo Museo de Yinxu · Cielo, trueno y grandes ríos',
      '殷墟博物館新館・蒼穹、雷電、大河の文字',
      'Новый музей Иньсюй · Небо, гром и великие реки'
    ),
    curatorialNote: m(
      '盛夏骄阳、雷鸣闪电与洹水涨落，塑造了商人的「大邑商」空间意识。走入安阳洹畔新馆之宏阔视角。',
      'High summer sun, rolling thunder, and broad rivers frame the cosmic scale of Late Shang civilization.',
      'Soleil estival, roulements de tonnerre et grands fleuves révèlent la vision cosmique des Shang.',
      'Hochsommersonne, Donnergrollen und breite Ströme spiegeln das Weltbild der späten Shang.',
      'El sol estival, el trueno y los ríos caudalosos revelan la escala cósmica de la dinastía Shang.',
      '盛夏の陽と雷電、大河が育んだ「大邑商」の壮大な宇宙観を映し出します。',
      'Летнее солнце, раскаты грома и великие воды отражают масштаб поздней Шан.'
    ),
    preferredChars: ['天', '雷', '明', '易', '大', '光', '川', '河', '泉', '雲', '電', '炎', '暑', '日', '邑', '京', '邦', '東', '南', '西', '北'],
  },
  7: {
    month: 7,
    hallCode: 'HALL VII',
    siteKey: 'huayuanzhuang',
    heroImage: './assets/anyang/shang-bronze-jue.jpg',
    title: m(
      '花东王子 · 商代烟火厅',
      'Hall VII · Prince Zi’s Huayuanzhuang Diary',
      'Salle VII · Le Journal du Prince Zi à Huayuanzhuang',
      'Saal VII · Prinz Zis Tagebuch aus Huayuanzhuang',
      'Sala VII · El Diario del Príncipe Zi en Huayuanzhuang',
      '第七室・花園荘東地「子」と商代の暮らし',
      'Зал VII · Дневник княжича Цзы из Хуаюаньчжуан'
    ),
    subtitle: m(
      '花园庄东地 H3 窖穴 · 宴饮、挚友、家室与礼乐欢愉',
      'Huayuanzhuang East H3 · Friendship, Ale, Music & Hearth',
      'Fosse H3 Est · Amitié, banquets, musique et foyer',
      'Grube H3 Ost · Freundschaft, Festmahl, Musik und Heim',
      'Fosa H3 Este · Amistad, banquetes, música y hogar',
      '花園荘東地H3坑・友情、酒宴、家族の温もり',
      'Яма H3 Хуаюаньчжуан · Дружба, пиры, музыка и очаг'
    ),
    curatorialNote: m(
      '不同于王室国占，花东 H3 五百余片甲骨写满商代青年王子邀友游猎、举爵祝酒、问安家人的鲜活日常。',
      'Unlike solemn state records, Pit H3 captures a Shang prince inviting friends for banquets, music, and warm companionship.',
      'Loin des seuls décrets royaux, la fosse H3 révèle un prince Shang conviant ses amis aux banquets et à la musique.',
      'Anders als Staatsorakel bewahrt Grube H3 lebendige Notizen eines Prinzen über Freunde, Festmahl und Musik.',
      'A diferencia de los oráculos reales, la fosa H3 guarda la vida cálida de un príncipe entre amigos y música.',
      '王室の公的卜辞とは異なり、花東H3坑には友を招き酒と音楽を楽しむ貴族青年の素顔が刻まれています。',
      'В отличие от царских хроник, яма H3 хранит тёплые заметки княжича о друзьях, пирах и музыке.'
    ),
    preferredChars: ['子', '友', '爵', '家', '樂', '賓', '喜', '舞', '饗', '食', '酉', '鬯', '父', '母', '兄', '弟', '宁', '和', '永', '休'],
  },
  8: {
    month: 8,
    hallCode: 'HALL VIII',
    siteKey: 'xiaotun',
    heroImage: './assets/anyang/yinxu-chariot-pit.jpg',
    title: m(
      '太行田猎 · 百兽精魂厅',
      'Hall VIII · Royal Hunts & Wild Spirits',
      'Salle VIII · Chasses Royales & Faune du Taihang',
      'Saal VIII · Königliche Jagden & Wildtiere',
      'Sala VIII · Cacerías Reales y Fauna de Anyang',
      '第八室・太行の田猟と殷墟の百獣',
      'Зал VIII · Царская охота и звери Аньяна'
    ),
    subtitle: m(
      '小屯车马坑与田猎卜辞 · 战车、野象、奔马与弓矢',
      'Chariot Pits & Hunting Tallies · Steeds, Stags & Elephants',
      'Fosses à chars · Chevaux, cerfs et éléphants sauvages',
      'Wagengruben · Streitwagen, Hirsche und wilde Elefanten',
      'Fosas de carros · Corceles, ciervos y elefantes',
      '小屯車馬坑と田猟卜辞・馬、車、鹿、象の躍動',
      'Колесничные ямы · Кони, олени и дикие слоны'
    ),
    curatorialNote: m(
      '三千年前太行山麓水草丰美，野象、水牛与群鹿出没。此厅展示殷墟车马坑战车与田猎动物甲骨。',
      'When wild elephants and vast herds of deer roamed Anyang, royal chariots thundered along the Taihang foothills.',
      'Quand éléphants et troupeaux de cerfs peuplaient Anyang, les chars royaux sillonnaient les plaines du Taihang.',
      'Als wilde Elefanten und Hirsche durch Anyang zogen, rollten Streitwagen über die Ebenen am Taihang.',
      'Cuando elefantes y manadas de ciervos poblaban Anyang, los carros reales recorrían la llanura.',
      '野生の象や鹿が駆け巡った太行山麓で、戦車と良馬が駆けた商代田猟の記録です。',
      'Когда по долинам Аньяна бродили слоны и олени, царские колесницы мчались у предгорий Тайхана.'
    ),
    preferredChars: ['馬', '車', '鹿', '象', '射', '犬', '弓', '矢', '逐', '獲', '狩', '羅', '网', '獸', '彘', '狐', '兔', '雉', '隻'],
  },
  9: {
    month: 9,
    hallCode: 'HALL IX',
    siteKey: 'xiaotun',
    heroImage: './assets/anyang/writing-museum.jpg',
    title: m(
      '秋成纳廪 · 册典文脉厅',
      'Hall IX · Autumn Harvest & Bamboo Books',
      'Salle IX · Moissons d’Automne & Livres de Bambou',
      'Saal IX · Herbsternte & Bambusrollen',
      'Sala IX · Cosecha de Otoño y Libros de Bambú',
      '第九室・秋の実りと竹簡冊典の文脈',
      'Зал IX · Осенний урожай и бамбуковые свитки'
    ),
    subtitle: m(
      '安阳中国文字博物馆与文峰塔 · 丰年归仓、竹册成典',
      'Writing Museum & Wenfeng Skyline · Literacy & Abundance',
      'Musée de l’Écriture & Pagode Wenfeng · Livres et abondance',
      'Schriftmuseum & Wenfeng-Pagode · Schrift und Ernte',
      'Museo de la Escritura y Pagoda Wenfeng · Códices y plenitud',
      '中国文字博物館と文峰塔・穀倉と竹冊の遺産',
      'Музей письменности · Бамбуковые книги и изобилие'
    ),
    curatorialNote: m(
      '秋谷既登，「唯殷先人，有册有典」。在文字博物馆与文峰塔的映照下，重温最早的编简、言辞与渔获。',
      'As grain filled royal storehouses, Shang scribes brushed records onto bound bamboo slips (“册”).',
      'Tandis que les greniers s’emplissaient, les scribes compilaient déjà des rouleaux de bambou reliés (« 册 »).',
      'Während die Kornspeicher sich füllten, banden Schreiber bereits erste Bambusbücher („册“).',
      'Con la cosecha en graneros, los escribas ataban tablillas de bambú («册») para preservar la memoria.',
      '実りの秋、「唯殷先人、有冊有典」と謳われた竹簡書物と文字の系譜を辿ります。',
      'Осенью наполнялись закрома, а писцы скрепляли бамбуковые дощечки («册») для летописей.'
    ),
    preferredChars: ['秋', '册', '高', '文', '魚', '言', '音', '名', '字', '典', '竹', '絲', '帛', '倉', '豐', '入', '得', '漁', '多', '滿'],
  },
  10: {
    month: 10,
    hallCode: 'HALL X',
    siteKey: 'xiaotun',
    heroImage: './assets/anyang/yinxu-1928-dig.jpg',
    title: m(
      '1928初掘 · 身体与造字厅',
      'Hall X · 1928 Dig & Human Script Roots',
      'Salle X · Fouilles de 1928 & Corps Humain',
      'Saal X · Grabung 1928 & Menschliche Ursprünge',
      'Sala X · Excavación de 1928 y Cuerpo Humano',
      '第十室・1928年殷墟初掘と人体造字',
      'Зал X · Раскопки 1928 года и образы человека'
    ),
    subtitle: m(
      '1928年10月殷墟首次科学试掘 · 史官、人体象形与医史卜辞',
      'Oct 1928 First Excavation · Scribes, Eyes, Heart & Medicine',
      'Octobre 1928 · Premiers fouilleurs, cœur et médecine Shang',
      'Oktober 1928 · Erste Ausgrabung, Anatomie & Heilkunde',
      'Octubre de 1928 · Primera excavación, cuerpo y medicina',
      '1928年10月最初の試掘・史官と人体の象形',
      'Октябрь 1928 · Первые раскопки, сердце и медицина Шан'
    ),
    curatorialNote: m(
      '1928年10月董作宾在安阳小屯挥下中国现代考古第一铲。此厅致敬商代太史与极尽生动的人体医史甲骨。',
      'In October 1928, Dong Zuobin led the first scientific dig at Yinxu—revealing scribes, anatomical glyphs, and medical bones.',
      'En octobre 1928, Dong Zuobin ouvrait la première fouille scientifique de Yinxu, révélant scribes et médecine Shang.',
      'Im Oktober 1928 begann die moderne Archäologie in Yinxu — mit Zeichen für Schreiber, Herz und Heilkunst.',
      'En octubre de 1928 comenzó la arqueología científica en Yinxu, revelando escribas, anatomía y medicina.',
      '1928年10月、董作賓による殷墟初の科学発掘を紀念し、太史と人体・医療の甲骨文字を集めました。',
      'В октябре 1928 года Дун Цзобинь начал научные раскопки Иньсюй, открыв древнейшие знаки тела и медицины.'
    ),
    preferredChars: ['史', '心', '目', '疾', '耳', '口', '足', '首', '眉', '人', '女', '臣', '左', '右', '見', '聽', '齒', '身', '立', '老'],
  },
  11: {
    month: 11,
    hallCode: 'HALL XI',
    siteKey: 'yh127',
    heroImage: './assets/anyang/yh127-pit.jpg',
    title: m(
      'YH127 秘藏 · 天象风候与王梦厅',
      'Hall XI · Pit YH127 Skies, Winds & Royal Dreams',
      'Salle XI · Fosse YH127 : Astres, Vents & Songes Royaux',
      'Saal XI · Grube YH127: Himmel, Winde & Königsträume',
      'Sala XI · Fosa YH127: Astros, Vientos y Sueños Reales',
      '第十一室・YH127秘蔵：天象、四方風、武丁の夢',
      'Зал XI · Тайник YH127: светила, ветры и сны царя'
    ),
    subtitle: m(
      '17,096片甲骨地下档案馆 · 日月蚀、新大星、四方风与梦境占辞',
      'The 17,096-Shell Royal Archive · Eclipses, Novae, Four Winds & Dreams',
      'Archives des 17 096 écailles · Éclipses, vents cardinaux et songes',
      '17.096-Panzer-Archiv · Finsternisse, vier Winde & Träume',
      'Archivo de 17 096 piezas · Eclipses, cuatro vientos y sueños',
      '17,096片の地下書庫・日月食、四方風、王夢の卜辞',
      'Подземный архив 17 096 пластин · Затмения, ветры и сны'
    ),
    curatorialNote: m(
      '1936年发现的 YH127 窖穴犹如商王地下气象台与心理档案：收录世界最早新星、月食、虹霓、四方风名及武丁释梦。',
      'Pit YH127 (1936) serves as a Shang observatory and dream log—preserving eclipses, rainbows, cardinal winds, and night omens.',
      'La fosse YH127 (1936) réunit observatoire céleste et journal de rêves : éclipses, arcs-en-ciel et vents des quatre orients.',
      'Grube YH127 (1936) ist Sternwarte und Traumarchiv zugleich: Mondfinsternisse, Regenbögen und die vier Winde.',
      'La fosa YH127 (1936) conserva eclipses, arcoíris, los cuatro vientos y sueños nocturnos del rey Wu Ding.',
      '1936年発掘のYH127坑は商王朝の天文台であり夢日記でもありました。月食・虹・四方風の貴重刻辞を収蔵します。',
      'Яма YH127 (1936) хранит древнейшие записи затмений, радуги, четырёх ветров и царских снов.'
    ),
    preferredChars: [
      '旦', '雨', '星', '月', '風', '虹', '夢', '宿', '冬', '冰',
      '雲', '問', '貞', '亡', '禍', '寧', '休', '訊', '困', '辰',
      '昏', '夙', '晨', '望', '晦', '陰', '陽', '旬', '時', '氣', '云',
    ],
  },
  12: {
    month: 12,
    hallCode: 'HALL XII',
    siteKey: 'fuhao',
    heroImage: './assets/anyang/fuhao-owl-zun.jpg',
    title: m(
      '妇好重器 · 玉龙青铜与王室奇珍厅',
      'Hall XII · Tomb M5 of Fu Hao & Royal Treasures',
      'Salle XII · Tombe M5 de Fu Hao & Trésors Royaux',
      'Saal XII · Grab M5 der Fu Hao & Königsschätze',
      'Sala XII · Tumba M5 de Fu Hao y Tesoros Reales',
      '第十二室・婦好墓M5と安陽鎮館の玉龍・青銅重器',
      'Зал XII · Гробница Фу Хао M5 и сокровища Шан'
    ),
    subtitle: m(
      '唯一未盗掘商代王室大墓 · 鸮尊、玉凤、虎纹石磬与归途吉兆',
      'Unlooted Royal Tomb M5 · Bronze Owl, Jade Dragon, Tiger Chimes & Return',
      'Tombe intacte M5 · Chouette de bronze, dragon de jade et retour',
      'Unberührtes Königsgrab M5 · Bronzeeule, Jadedrache & Heimkehr',
      'Tumba intacta M5 · Búho de bronce, dragón de jade y regreso',
      '唯一未盗掘の商代王墓M5・梟尊・玉龍・虎紋石磬',
      'Нетронутая гробница M5 · Бронзовая сова, нефритовый дракон и щиты'
    ),
    curatorialNote: m(
      '岁末收官，步入 1976 年震撼考古界的安阳妇好墓 M5：四百余件青铜与七百余件昆仑美玉，映照王后与大将的传奇一生。',
      'Closing the year inside Tomb M5 of Queen-General Fu Hao—over 460 bronzes and 755 Khotan jades of unmatched royal splendor.',
      'Pour clore l’année, entrez dans la tombe intacte de Fu Hao : plus de 460 bronzes et 755 jades de Khotan.',
      'Zum Jahresabschluss öffnet sich Grab M5 der Königin-Generalin Fu Hao mit über 460 Bronzen und 755 Jaden.',
      'Para cerrar el año, entra en la tumba intacta M5 de Fu Hao: más de 460 bronces y 755 jades imperiales.',
      '年の瀬を飾る展示室は、1976年発見の婦好墓M5。青銅梟尊や和田玉龍など王室至宝が並びます。',
      'Завершает год зал гробницы царицы-полководца Фу Хао: более 460 бронз и 755 нефритов Хотана.'
    ),
    preferredChars: [
      '婦', '鳥', '鳳', '龍', '玉', '虎', '戈', '監', '磬', '歸',
      '王', '好', '貝', '尊', '美', '嘉', '君', '尹', '官', '臣',
      '保', '興', '成', '利', '獲', '伐', '旅', '鼓', '龢', '酒',
      '室', '禮', '守', '衛', '執', '享',
    ],
  },
};

export function getMonthlyTheme(month1To12: number): MonthlyHallTheme {
  return MONTHLY_THEMES[month1To12] ?? MONTHLY_THEMES[12];
}
