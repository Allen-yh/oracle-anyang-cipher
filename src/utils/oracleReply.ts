import { LangCode } from '../types/oracle';

export type OracleReplyCategory =
  | 'workplace_scold'
  | 'anger_unfair'
  | 'comfort_sad'
  | 'heartbreak_miss'
  | 'insomnia_night'
  | 'illness_care'
  | 'fatigue_rest'
  | 'confused_crossroads'
  | 'weather_rain'
  | 'study_exam'
  | 'wealth_career'
  | 'love_sweet'
  | 'joy_encourage'
  | 'companionship'
  | 'travel_journey'
  | 'feast_cozy'
  | 'new_beginning'
  | 'nature_wonder'
  | 'calm_mindful';

export interface OracleReplyPayload {
  category: OracleReplyCategory;
  chars: string[];
  reasonKeywords: string[];
  negatedPositive: boolean;
  heading: Record<LangCode, string>;
  classicalSeal: string;
  replyText: Record<LangCode, string>;
  contextNote: Record<LangCode, string>;
}

const CONTRAST_SPLIT =
  /(?:但|但是|可是|不过|然而|却|结果|后来|幸好|还好|\bbut\b|\bhowever\b|\byet\b|\blater\b|\bfortunately\b|\bmais\b|\baber\b|\bpero\b|しかし|けれど|\bно\b|\bоднако\b|\bпотом\b|\bзатем\b|\bк счастью\b)/iu;

const NEGATED_POSITIVE_RE =
  /(?:(?:不|并不|不太|一点也不|没|没有|毫无|绝非|算不上|没觉得|并非)[\u4e00-\u9fff]{0,4}(?:开心|高兴|快乐|幸福|顺利|顺遂|顺|成功|满意|喜欢|舒服|好心情)|(?:\bnot\b|\bnever\b|\bno\b|\bhardly\b|\bbarely\b|\bdon['’]t\b|\bdidn['’]t\b|\bisn['’]t\b|\bwasn['’]t\b)\s+(?:\w+\s+){0,2}(?:happy|glad|joyful|excited|good|great|lucky|well|going well|smooth|enjoy)|(?:\bpas\b|\bjamais\b)\s+(?:\w+\s+){0,2}(?:heureux|content|joyeux|bien)|(?:\bnicht\b|\bnie\b|\bkein\w*\b)\s+(?:\w+\s+){0,2}(?:glücklich|froh|gut)|(?:\bno\b|\bnunca\b)\s+(?:\w+\s+){0,2}(?:feliz|contento|alegre|bien)|(?:嬉しく|楽しく|幸せじゃ)(?:ない|なかった|ありません)|\b(?:не|совсем не|ничуть не)\s+(?:\S+\s+){0,2}(?:рад\w*|счастлив\w*|весел\w*|хорошо|получилось|вышло))/iu;

const NEGATED_EXAM_OR_GOAL_RE =
  /(?:(?:挂科|没过|考砸|落榜|没考上|被拒|淘汰|失败|违约|搞砸)|(?:failed|didn['’]t pass|bombed|rejected|flunked)\s*(?:the|my|an)?\s*(?:exam|test|interview|quiz|course)?|(?:échoué|raté).{0,12}(?:examen|entretien)|(?:durchgefallen|verpatzt)|(?:suspendí|reprobé)|(?:落ちた|不合格|失敗した)|(?:провалил|не сдал|не прошёл|отказали).{0,14}(?:экзамен|тест|собеседовани))/iu;

const NEGATED_RAIN_RE =
  /(?:没(?:有)?下雨|雨停了|didn['’]t rain|no rain|stopped raining|ne pleuvait pas|regnete nicht|no llovió|降らなかった|дождя не было|дождь перестал|без дождя)/iu;

interface RuleDef {
  re: RegExp;
  weight: number;
}

const RULES: Record<Exclude<OracleReplyCategory, 'calm_mindful'>, RuleDef[]> = {
  workplace_scold: [
    {
      re: /(?:(?:领导|老板|上司|主管|主任|导师|经理|教授|甲方|客户|老师).{0,12}(?:骂|训|批|责怪|指责|凶|针对|为难|否定|甩锅)|(?:被骂|挨骂|又骂我|骂我|训斥|批评我|被批了|背锅|职场pua|pua我))/iu,
      weight: 7,
    },
    {
      re: /(?:(?:boss|manager|leader|supervisor|client|professor|teacher).{0,18}(?:scold|yell|shout|blam|criticiz|angry|mad|reprimand)|scolded me|yelled at me|patron.{0,12}grond|chef.{0,12}schimpf|jefe.{0,12}rega|上司.{0,8}叱|(?:начальник|руководитель|шеф).{0,18}(?:ругал|отругал|накричал|отчитал|раскритиковал)|(?:ругал|отругал|накричал|отчитал).{0,18}(?:начальник|руководитель|шеф))/iu,
      weight: 7,
    },
  ],
  anger_unfair: [
    {
      re: /(?:气死|好气|气炸|火大|暴躁|忍无可忍|吵架|大吵|闹翻|不公平|凭什么|无语死了|烦躁|恶心|讨厌死|furious|angry|pissed off|unfair|argued|fight with|rage|annoyed|en colère|wütend|furioso|怒|ムカつく|喧嘩|бесит|злюсь|несправедливо|поссорились)/iu,
      weight: 5,
    },
  ],
  heartbreak_miss: [
    {
      re: /(?:分手|失恋|离婚|散了|被甩|放不下|好想你|好想他|好想她|太想念|怀念|异地恋|断联|拉黑|心碎|broke up|breakup|heartbroken|dumped|ex-boyfriend|ex-girlfriend|miss you so|longing for|rupture|trennung|corazón roto|失恋|別れた|会いたい|расстались|разбито сердце|скучаю)/iu,
      weight: 7,
    },
  ],
  insomnia_night: [
    {
      re: /(?:失眠|睡不着|彻夜难眠|整夜没睡|熬到天亮|惊醒|做噩梦|噩梦|半夜醒|没睡好|can['’]t sleep|couldn['’]t sleep|insomnia|sleepless|nightmare|awake all night|insomnie|schlaflos|insomnio|眠れない|不眠|悪夢|бессонница|не могу уснуть|кошмар)/iu,
      weight: 7,
    },
  ],
  illness_care: [
    {
      re: /(?:生病|发烧|感冒|发炎|咳嗽|头疼|头痛|胃痛|肚子痛|牙疼|受伤|流血|住院|打针|吃药|不舒服|好难受啊|sick|fever|cold|flu|headache|stomachache|hospital|injured|pain|migraine|malade|fièvre|krank|kopfschmerz|enfermo|fiebre|風邪|熱が|頭痛|病院|体調不良|заболел|температура|простуда|болит голова)/iu,
      weight: 6,
    },
  ],
  fatigue_rest: [
    {
      re: /(?:好累|太累|累死|累坏|疲惫|精力耗尽|掏空|加班|通宵|熬夜|连轴转|好困|困死|倦怠|撑不住|不想动|exhausted|so tired|overtime|burnout|drained|sleepy|worn out|épuisé|fatigué|müde|erschöpft|cansado|agotado|疲れ|残業|眠い|устал|устала|выгорел|переработка|хочу спать)/iu,
      weight: 5,
    },
  ],
  comfort_sad: [
    {
      re: /(?:伤心|难过|委屈|悲伤|想哭|哭了|哭泣|崩溃|沮丧|抑郁|低落|焦虑|失落|孤独|孤单|寂寞|好难|绝望|无助|害怕|恐慌|emo|sad|cry|cried|tears|lonely|hurt|upset|depressed|anxious|helpless|down|triste|pleur|traurig|wein|llorar|悲し|泣|寂し|つら|不安|грустно|обидно|плакал|одиноко|тревожно|тоска)/iu,
      weight: 5,
    },
  ],
  confused_crossroads: [
    {
      re: /(?:迷茫|纠结|不知道怎么办|怎么选|该不该|选择困难|十字路口|辞职|换工作|转行|未来怎么办|毫无头绪|困惑|怀疑人生|lost|confused|unsure|crossroads|don['’]t know what to do|hesitat|dilemma|quit my job|perdu|ratlos|perdido|迷って|悩んで|どうしよう|растерян|не знаю что делать|сомневаюсь)/iu,
      weight: 5,
    },
  ],
  study_exam: [
    {
      re: /(?:考试|高考|考研|考公|面试|答辩|论文|写代码|上线|复习|刷题|背书|竞赛|上岸|通过了|拿了offer|offer|exam|test|interview|thesis|defense|studying|deadline|final|graded|examen|prüfung|klausur|prueba|試験|面接|論文|合格|экзамен|собеседование|диплом|дедлайн)/iu,
      weight: 4,
    },
  ],
  wealth_career: [
    {
      re: /(?:发工资|涨薪|加薪|年终奖|奖金|升职|签单|谈成|回款|赚了|中奖|红包|提成|暴富|\b(?:payday|salary|got a raise|raise at work|bonus|promoted|promotion|closed the deal|won the lottery)\b|salaire|gehalt|sueldo|給料|昇進|ボーナス|зарплата|премия|повысили)/iu,
      weight: 5,
    },
  ],
  love_sweet: [
    {
      re: /(?:恋爱|脱单|表白|纪念日|约会|牵手|心动|暗恋|喜欢他|喜欢她|很爱|好甜|婚礼|求婚|date night|anniversary|in love|crush|engaged|wedding|romantic|amoureux|verliebt|enamorado|恋|デート|記念日|大好き|влюбл|свидание|годовщина|свадьба)/iu,
      weight: 5,
    },
  ],
  weather_rain: [
    {
      re: /(?:下大雨|暴雨|淋雨|淋湿|没带伞|台风|刮大风|打雷|暴雪|沙尘暴|糟糕的天气|雨好大|大雨困|rainstorm|pouring rain|soaked|forgot my umbrella|typhoon|thunderstorm|orage|unwetter|tormenta|大雨|台風|傘がない|ливень|промок|гроза|метель)/iu,
      weight: 5,
    },
    {
      re: /(?:下雨了|下雨|雨天|\b(?:rained|raining|rainy|rain)\b|pluie|regen|lluvia|雨|дождь|дождя)/iu,
      weight: 2,
    },
  ],
  travel_journey: [
    {
      re: /(?:去旅行|去旅游|出差|出发|坐飞机|赶高铁|火车|自驾|度假|出国|搬家|登机|远方|travel|trip|flight|airport|train|vacation|journey|road trip|moving house|voyage|reise|viaje|旅行|出張|飛行機|新幹線|путешестви|поездка|поезд|самолёт|самолет|отпуск)/iu,
      weight: 4,
    },
  ],
  feast_cozy: [
    {
      re: /(?:火锅|烧烤|奶茶|喝茶|品茶|咖啡|美食|好吃|做饭|烘焙|大餐|微醺|喝酒|小酌|看书|追剧|电影|音乐|hotpot|tea|coffee|delicious|dinner|cooking|baking|wine|reading a book|movie|thé|kaffee|comida|お茶|コーヒー|美味しい|ご飯|本を読|чай|кофе|вкусн|ужин|книга)/iu,
      weight: 3,
    },
  ],
  new_beginning: [
    {
      re: /(?:生日|生日快乐|新年|元旦|跨年|春节|毕业|入职|新开始|重新开始|第一天|许愿|目标|birthday|new year|graduation|first day|fresh start|wish|anniversaire|geburtstag|cumpleaños|誕生日|新年|卒業|新生活|день рождения|новый год|выпускной|новое начало)/iu,
      weight: 5,
    },
  ],
  companionship: [
    {
      re: /(?:朋友|闺蜜|兄弟|发小|室友|伙伴|同事|家人|父母|妈妈|爸爸|爷爷|奶奶|聚会|聊天|团聚|陪伴|friend|bestie|colleague|family|parents|mom|dad|reunion|gathering|ami|freund|amigo|友達|家族|仲間|друг|друзья|семья|родител)/iu,
      weight: 3,
    },
  ],
  joy_encourage: [
    {
      re: /(?:开心|高兴|快乐|幸福|太棒了|真棒|真好|好爽|喜悦|欢喜|夸了|表扬|赞美|幸运|顺利|圆满|成功|哈哈|耶|happy|joy|glad|excited|great|amazing|wonderful|praised|celebrate|lucky|awesome|heureux|joie|glücklich|feliz|alegría|嬉しい|楽しい|最高|幸せ|радостно|счастлив|похвалили|отлично|здорово)/iu,
      weight: 5,
    },
  ],
  nature_wonder: [
    {
      re: /(?:月光|月色|月亮|星星|星空|日出|日落|夕阳|朝霞|山里|爬山|河边|河里|海边|海浪|森林|树林|樱花|落叶|微风|散步|小狗|狗|小猫|猫咪|猫|宠物|狗狗|小鸟|鸟|小鱼|鱼|\b(?:moonlight|moon|stars|sunrise|sunset|mountain|river|ocean|forest|walk|dog|puppy|cat|kitten|bird|fish)\b|lune|chien|montagne|mond|fluss|luna|perro|月|星|山|川|犬|猫|散歩|花|луна|луной|река|реке|гора|собака|кошка)/iu,
      weight: 3,
    },
  ],
};

interface TemplateDef {
  chars: string[];
  classicalSeal: string;
  heading: Record<LangCode, string>;
  replyText: Record<LangCode, string>;
}

const TEMPLATES: Record<OracleReplyCategory, TemplateDef> = {
  workplace_scold: {
    chars: ['亡', '禍', '安'],
    classicalSeal: '亡禍 · 安',
    heading: {
      zh: '殷契宽慰 · 噪雨过境，亡祸归安',
      en: 'Oracle Comfort · Storms Pass, No Lasting Harm',
      fr: 'Réconfort Oraculaire · Nulle Catastrophe Durable',
      de: 'Orakel-Trost · Sturm zieht vorbei, kein Unheil',
      es: 'Consuelo Oracular · La tormenta pasa, sin daño',
      ja: '殷契の慰め · 喧騒は過ぎ、災いなし',
      ru: 'Утешение оракула · Буря проходит, вреда нет',
    },
    replyText: {
      zh: '三千年前商王面对纷扰喧嚣，最常在龟甲刻下「亡禍」——意为“并无实质灾祸”。旁人的苛责只是一阵疾风过耳，定义不了你的价值。今天受的委屈先留在门外，吃顿热饭，好好睡一觉。',
      en: 'When facing harsh pressure, Shang diviners carved "亡禍" (No Calamity) to steady the heart. Another person’s outburst is passing noise, not a measure of your worth. Leave that weight outside tonight and rest.',
      fr: 'Face aux tensions, les devins gravaient « 亡禍 » (Nul Malheur) pour apaiser l’esprit. L’orage verbal d’autrui n’est qu’un vent passager : posez ce poids ce soir et reposez-vous.',
      de: 'Bei hartem Gegenwind ritzten Shang-Seher „亡禍“ (Kein Unheil), um Ruhe zu bewahren. Lauter Tadel von außen ist nur ein vorüberziehender Sturm — leg die Last für heute ab.',
      es: 'Ante la presión injusta, los adivinos grababan «亡禍» (Sin calamidad). El estallido ajeno es ruido pasajero, no tu valor real. Suelta esa carga esta noche y descansa.',
      ja: '激しいプレッシャーに直面した商代の人々は「亡禍（災いなし）」と刻み心を鎮めました。他人の叱責は一時的な通り雨にすぎません。今夜は荷を下ろしてゆっくり休んでください。',
      ru: 'Сталкиваясь с суровым давлением, прорицатели Шан вырезали «亡禍» («беды нет»), чтобы укрепить сердце. Чужая резкость — лишь шум ветра, она не определяет вашу ценность. Оставьте тяжесть за дверью и отдохните.',
    },
  },
  anger_unfair: {
    chars: ['止', '心', '安'],
    classicalSeal: '止心 · 安',
    heading: {
      zh: '殷契平息 · 止戈定心，不役于怒',
      en: 'Oracle Stillness · Halt the Storm, Guard Your Heart',
      fr: 'Apaisement Oraculaire · Calmer la Colère, Garder l’Esprit',
      de: 'Orakel-Ruhe · Dem Zorn Einhalt gebieten, Herz schützen',
      es: 'Calma Oracular · Detén la tormenta, protege tu centro',
      ja: '殷契の鎮め · 怒りを止め、心を安んずる',
      ru: 'Тишина оракула · Остановите бурю, берегите сердце',
    },
    replyText: {
      zh: '甲骨文的「止」是一只稳稳停驻的脚，把冲动停在迈出之前；「安」则是屋檐下的静坐。不公与冒犯确实令人火大，但别用别人的错误惩罚自己一整晚。深呼吸三次，让这口恶气随风散去。',
      en: 'In Oracle Bone Script, "止" depicts a foot halting firmly before a rash step, and "安" shelters stillness beneath a roof. Injustice stings, yet you do not owe it your whole evening—breathe and let the heat pass.',
      fr: 'En os oraculaire, « 止 » montre un pas qui s’arrête à temps, et « 安 » la paix sous un toit. L’injustice blesse, mais ne lui cédez pas votre nuit : respirez et laissez retomber la colère.',
      de: '„止“ zeigt einen Fuß, der innehält, und „安“ Stille unter einem Dach. Ungerechtigkeit ärgert — doch schenke ihr nicht deinen ganzen Abend. Atme tief durch.',
      es: '«止» representa un pie que se detiene con firmeza y «安» la paz bajo techo. La injusticia duele, pero no le regales toda tu noche; respira y suelta la rabia.',
      ja: '甲骨文字の「止」は踏みとどまる足、「安」は屋根の下の静けさです。理不尽さに腹が立つ夜こそ、他人のために自分の時間を削らないでください。深く息をして心を戻しましょう。',
      ru: 'В цзягувэнь знак «止» изображает ступню, остановившуюся перед резким шагом, а «安» — покой под крышей. Несправедливость задевает, но не отдавайте ей весь свой вечер — выдохните.',
    },
  },
  comfort_sad: {
    chars: ['心', '休', '寧'],
    classicalSeal: '心休 · 寧',
    heading: {
      zh: '殷契抱抱 · 倚树歇心，归于宁静',
      en: 'Oracle Embrace · Let Your Heart Rest by the Tree',
      fr: 'Étreinte Oraculaire · Laissez le Cœur se Reposer',
      de: 'Orakel-Zuflucht · Lass dein Herz unter dem Baum ruhen',
      es: 'Abrazo Oracular · Descansa el corazón bajo el árbol',
      ja: '殷契の寄り添い · 木陰で心を休め、安寧へ',
      ru: 'Объятие оракула · Отдых сердца под сенью дерева',
    },
    replyText: {
      zh: '甲骨文的「休」是一个人静静靠在大树下乘凉，「心」直接画出了跳动的心房。不必强迫自己立刻振作，哪怕此刻心里正在下雨，三千年来安阳的这片宁静（寧）始终接得住你的所有难过。',
      en: 'In Oracle Bone Script, "休" (Rest) draws a person leaning calmly against a sheltering tree beside a beating "心" (Heart). You never have to force a smile—pause, breathe, and let stillness hold you.',
      fr: 'En os oraculaire, « 休 » montre une silhouette appuyée paisiblement contre un arbre. Nul besoin de forcer un sourire ce soir : accordez-vous le droit de souffler.',
      de: '„休“ (Ruhe) zeigt einen Menschen, der sich still an einen schützenden Baum lehnt. Du musst dich jetzt zu keinem Lächeln zwingen — atme einfach durch und komm zur Ruhe.',
      es: 'En escritura oracular, «休» muestra a alguien apoyado en paz bajo un árbol. No te fuerces a sonreír hoy: date permiso de parar y respirar.',
      ja: '甲骨文字の「休」は人が大きな木に寄り添って休む姿です。今すぐ無理に元気になる必要はありません。静けさの中でそっと心を休ませてください。',
      ru: 'Знак «休» (отдых) рисует человека, спокойно прислонившегося к дереву, рядом с бьющимся сердцем «心». Не нужно заставлять себя улыбаться — позвольте тишине поддержать вас.',
    },
  },
  heartbreak_miss: {
    chars: ['見', '心', '歸'],
    classicalSeal: '見心 · 歸',
    heading: {
      zh: '殷契遥慰 · 照见真心，安然归己',
      en: 'Oracle Solace · Honor Your Heart, Return to Yourself',
      fr: 'Consolation Oraculaire · Honorez votre Cœur, Revenez à Vous',
      de: 'Orakel-Trost · Achte dein Herz, kehr sanft zu dir zurück',
      es: 'Consuelo Oracular · Honra tu corazón, vuelve a ti',
      ja: '殷契の慰め · 心の痛みを抱き、自分へ還る',
      ru: 'Утешение оракула · Берегите сердце и вернитесь к себе',
    },
    replyText: {
      zh: '甲骨文的「見」是睁大的眼睛凝望远方，「歸」则是跋涉之后安然回家。思念与失去之所以沉重，恰恰证明你认真交付过真心。今晚不必急着放下，先把自己稳稳迎回温柔的庇护里。',
      en: 'Oracle "見" draws a clear eye gazing far ahead, and "歸" means returning home after a long road. Missing or losing someone hurts only because you cared sincerely. Gently bring that tenderness back home to yourself tonight.',
      fr: '« 見 » figure un regard attentif au loin et « 歸 » le retour au foyer. L’absence ou la rupture fait mal parce que vous avez aimé sincèrement : ramenez ce soir votre tendresse vers vous-même.',
      de: '„見“ zeigt einen klaren Blick in die Ferne, „歸“ die Heimkehr. Sehnsucht oder Abschied schmerzt nur, weil du ehrlich gefühlt hast. Hol deine Wärme heute sanft zu dir heim.',
      es: '«見» dibuja una mirada atenta y «歸» el regreso al hogar. Extrañar o perder duele porque sentiste con verdad; hoy devuelve con suavidad ese cariño hacia ti.',
      ja: '甲骨文の「見」は遠くを見つめる瞳、「歸」は旅路の末に家へ還る姿です。切なさや喪失の痛みは真剣に想った証。今夜はまず、傷ついた心をご自身の元へ温かく迎え入れてください。',
      ru: 'Знак «見» изображает взгляд, устремлённый вдаль, а «歸» — возвращение домой. Тоска или разлука болят лишь потому, что вы любили искренне. Бережно верните это тепло себе сегодня вечером.',
    },
  },
  insomnia_night: {
    chars: ['宿', '夢', '安'],
    classicalSeal: '宿夢 · 安',
    heading: {
      zh: '殷契安眠 · 屋下安席，今夕佳梦',
      en: 'Oracle Lullaby · Quiet Shelter & Gentle Sleep',
      fr: 'Berceuse Oraculaire · Refuge Paisible & Doux Sommeil',
      de: 'Orakel-Schlummer · Stilles Dach, ruhiger Schlaf',
      es: 'Arrullo Oracular · Techo sereno y sueño reparador',
      ja: '殷契の安眠 · 屋根の下、静かな夢路へ',
      ru: 'Колыбельная оракула · Тихий кров и спокойный сон',
    },
    replyText: {
      zh: '甲骨文的「宿」画的是屋顶下一张铺好的草席与安卧之人，「夢」是夜晚床榻上的思绪微光。睡不着时越逼自己闭眼越清醒——把手机放远一点，任思绪从洹水旁轻轻流走，安睡自有它的时辰。',
      en: 'Shang "宿" draws a person resting on a woven mat under a quiet roof. Forcing sleep only sharpens thoughts; set the screen aside, soften your shoulders, and let the night carry your mind smoothly.',
      fr: '« 宿 » dessine une silhouette étendue sur une natte sous un toit paisible. Ne luttez pas contre l’insomnie : posez l’écran et laissez la nuit dénouer vos pensées.',
      de: '„宿“ zeigt einen Ruhenden auf seiner Matte unter schützendem Dach. Erzwinge den Schlaf nicht — leg das Handy weg und lass die Nacht deine Gedanken glätten.',
      es: '«宿» muestra a alguien descansando sobre una estera bajo techo seguro. No fuerces el sueño: aparta la pantalla y deja que la noche serene tus pensamientos.',
      ja: '甲骨文の「宿」は屋根の下で敷物に横たわる人の姿です。無理に眠ろうとするほど目は冴えてしまいます。画面を閉じ、川の流れに思いを預けるように目を閉じてみてください。',
      ru: 'Знак «宿» изображает человека на циновке под тихой крышей. Чем сильнее заставляешь себя уснуть, тем яснее мысли — отложите экран и позвольте ночи плавно унести тревоги.',
    },
  },
  illness_care: {
    chars: ['亡', '疾', '寧'],
    classicalSeal: '亡疾 · 寧',
    heading: {
      zh: '殷契祝愈 · 疾厄消散，身康体宁',
      en: 'Oracle Healing · May Ailment Fade & Body Heal',
      fr: 'Vœu Oraculaire · Que le Mal S’efface, Corps Apaisé',
      de: 'Orakel-Heilwunsch · Möge Beschwerde weichen, Ruhe kehren',
      es: 'Deseo Oracular · Que el malestar ceda y el cuerpo sane',
      ja: '殷契の平癒 · 病は退き、健やかな安寧へ',
      ru: 'Пожелание исцеления · Да уйдёт недуг и вернётся покой',
    },
    replyText: {
      zh: '商代甲骨中占比极高的卜辞正是「疾年 / 亡疾」——古人比谁都懂得身体的脆弱与珍贵。生病或不适时请别硬扛，多喝温水、安心服药休息，「寧」字本就是心在屋皿之安，愿你早日康复。',
      en: 'Countless Shang oracle bones ask "亡疾" (Free from illness)—ancient scribes knew how precious bodily ease is. Don’t tough it out today: sip warm water, take real medicine/rest, and let recovery work gently.',
      fr: 'D’innombrables os Shang demandent « 亡疾 » (Sans maladie). Ne forcez rien aujourd’hui : buvez chaud, reposez-vous vraiment et laissez votre corps récupérer.',
      de: 'Zahllose Orakelknochen erflehen „亡疾“ (Frei von Leiden). Zwing dich heute zu nichts — trink etwas Warmes, ruh dich aus und gib deinem Körper Zeit zur Heilung.',
      es: 'Muchos huesos Shang pedían «亡疾» (Libre de dolencia). No te exijas hoy: bebe algo tibio, descansa sin culpa y deja que tu cuerpo sane.',
      ja: '殷代の甲骨には「亡疾（病が癒えるか）」という祈りが数多く残っています。つらい時は無理をせず、温かい飲み物をとって横になり、心身の回復を最優先にしてください。',
      ru: 'Множество надписей Шан молят о «亡疾» («без недуга»). Не терпите через силу: выпейте тёплой воды, отдохните как следует и дайте телу спокойно восстановиться.',
    },
  },
  fatigue_rest: {
    chars: ['休', '永', '安'],
    classicalSeal: '休 · 永安',
    heading: {
      zh: '殷契叮嘱 · 暂歇锋芒，永保身安',
      en: 'Oracle Reminder · Pause Your Stride, Protect Peace',
      fr: 'Rappel Oraculaire · Posez les Armes, Gardez la Paix',
      de: 'Orakel-Rat · Kurz innehalten, Kraft bewahren',
      es: 'Recordatorio Oracular · Haz pausa y cuida tu calma',
      ja: '殷契のいたわり · 手を休め、長く健やかに',
      ru: 'Напутствие оракула · Приостановите шаг, сберегите силы',
    },
    replyText: {
      zh: '就连日夜操劳的商王，也总在傍晚于甲骨问一句「今夕安？」。未完的琐事留给明天，今晚唯一要紧的事是「休」——卸下一身风尘，让心力像洹水一样慢慢蓄满。',
      en: 'Even tireless Shang kings paused each evening to ask if night would bring peace ("安"). Leave unfinished chores for daylight—tonight is strictly for genuine rest ("休").',
      fr: 'Même les rois Shang interrompaient leur labeur pour demander la paix du soir (« 安 »). Laissez le reste à demain et offrez-vous un vrai repos.',
      de: 'Selbst rastlose Shang-Könige fragten abends nach einer ruhigen Nacht („安“). Lass offene Aufgaben für morgen liegen und gönn dir echten Schlaf.',
      es: 'Incluso los reyes Shang hacían pausa al anochecer para pedir paz («安»). Deja lo pendiente para mañana y descansa de verdad hoy.',
      ja: '多忙な商王でさえ毎晩「今夜は安らかに眠れるか」と占いました。残りの用事は明日に回し、今夜はしっかりと身体を休めてください。',
      ru: 'Даже неутомимые цари Шан каждый вечер спрашивали о покое ночи («安»). Оставьте незавершённые дела до утра — этот вечер предназначен только для настоящего отдыха («休»).',
    },
  },
  confused_crossroads: {
    chars: ['問', '貞', '明'],
    classicalSeal: '問貞 · 明',
    heading: {
      zh: '殷契照路 · 叩问内心，澄明自现',
      en: 'Oracle Clarity · Ask Calmly, Light Follows',
      fr: 'Clarté Oraculaire · Questionner Calme, Lueur Vient',
      de: 'Orakel-Klarheit · Ruhig fragen, Orientierung finden',
      es: 'Claridad Oracular · Pregunta en calma, la luz llega',
      ja: '殷契の道標 · 心に問い、澄んだ光を得る',
      ru: 'Ясность оракула · Задайте вопрос в тишине, и ответ прояснится',
    },
    replyText: {
      zh: '商代每次遇到重大抉择都要「貞問」——并非迷信神灵替自己拍板，而是借灼烧龟甲的那一刻安静下来听清内心真正的答案。「明」是日月交替照亮前路，不必一次看清十年，先走好眼前这一步。',
      en: 'Before big choices, Shang scribes performed "貞問"—not to surrender agency, but to quiet the noise until their own true intent grew clear ("明"). You needn’t map every year tonight; just choose the next honest step.',
      fr: 'Avant chaque grand choix, la divination « 貞問 » servait surtout à faire silence pour entendre sa propre vérité (« 明 »). Avancez d’un seul pas juste à la fois.',
      de: 'Vor großen Entscheidungen hielten die Shang „貞問“ — um im Innehalten Klarheit („明“) zu gewinnen. Du musst nicht alles sofort lösen; der nächste ehrliche Schritt genügt.',
      es: 'Antes de decidir, el rito «貞問» servía para acallar el ruido hasta ver claro («明»). No necesitas resolver toda tu vida hoy: basta el próximo paso honesto.',
      ja: '商代の「貞問」は迷いを鎮め、自分自身の本心を照らし出す（「明」）ための時間でした。先のすべてを見通そうと焦らず、まずは目の前の確かな一歩を選んでみてください。',
      ru: 'Перед важным выбором в Аньяне совершали «貞問» — чтобы заглушить суету и ясно увидеть собственную цель («明»). Не нужно просчитывать всю жизнь сразу; достаточно честного следующего шага.',
    },
  },
  weather_rain: {
    chars: ['風', '雨', '安'],
    classicalSeal: '風雨 · 安',
    heading: {
      zh: '殷契候晴 · 虽有风雨，行止皆安',
      en: 'Oracle Shelter · Through Wind & Rain, Safe Passage',
      fr: 'Abri Oraculaire · Sous Vent et Pluie, Paix Gardée',
      de: 'Orakel-Schutz · Trotz Wind und Regen sicher geborgen',
      es: 'Resguardo Oracular · Pese al viento y lluvia, salvo',
      ja: '殷契の雨宿り · 風雨の中でも歩みは安らか',
      ru: 'Укрытие оракула · Ветры и дожди не нарушат пути',
    },
    replyText: {
      zh: '安阳甲骨上最多见的日常占卜之一就是「今夕其雨？ / 翌日其晴？」。阴雨虽会打乱行程、淋湿鞋袜，却也能顺理成章地让人慢下来躲进温暖的屋檐。愿此刻的湿冷早早散去，归途风清路安。',
      en: 'One of the most frequent questions on Yinxu bones is "Will it clear tomorrow?" Wind and rain disrupt plans, yet they also invite you to slow down beneath a warm roof. Stay dry and warm—clear skies follow soon.',
      fr: '« Pleuvra-t-il ce soir ? » est l’une des questions les plus fréquentes à Yinxu. Quand l’averse contrarie vos pas, abritez-vous au chaud : l’éclaircie suit toujours.',
      de: '„Wird es bald aufklaren?“ gehörte zu den häufigsten Fragen in Yinxu. Wenn Regen Pläne stört, gönn dir ein warmes Dach — auch dieses Wetter zieht vorbei.',
      es: 'Una de las preguntas más comunes en Yinxu era «¿despejará mañana?». Si la lluvia frena el día, refúgiate en lo cálido; pronto volverá la calma.',
      ja: '殷墟の甲骨でも「今夜雨は降るか・明日は晴れるか」は最も多い日常の問いでした。雨足に予定を乱された日は、温かい軒先で一息ついてください。やがて空は開けます。',
      ru: 'Одним из самых частых вопросов на костях Иньсюй был: «Прояснится ли завтра?». Непогода меняет планы, но приглашает замедлиться под тёплой крышей — скоро небо прояснится.',
    },
  },
  study_exam: {
    chars: ['學', '成', '利'],
    classicalSeal: '學成 · 利',
    heading: {
      zh: '殷契勉学 · 笃学有成，所往皆利',
      en: 'Oracle Focus · Steady Study Bears Fruit',
      fr: 'Élan Oraculaire · L’Effort Patient Porte Ses Fruits',
      de: 'Orakel-Fleiß · Stetes Lernen trägt reife Früchte',
      es: 'Estímulo Oracular · Tu esfuerzo constante da fruto',
      ja: '殷契の励まし · 学びは実を結び、道は開く',
      ru: 'Наставление в учёбе · Упорный труд принесёт плод',
    },
    replyText: {
      zh: '甲骨文的「學」是在屋堂之中双手承接智识符号，「成」是器物锻造完成。你深夜翻过的每一页书、改过的每一版稿件都不会白费——沉住呼吸、自信赴约，王占曰：利攸往！',
      en: 'Oracle "學" depicts two hands receiving wisdom under a hall roof, and "成" marks a work brought to completion. Every page studied and draft refined adds strength—step in steady and confident!',
      fr: '« 學 » montre deux mains recevant le savoir et « 成 » l’œuvre achevée. Chaque heure d’étude compte déjà : avancez avec calme et confiance !',
      de: '„學“ zeigt zwei Hände, die Wissen empfangen, „成“ das vollendete Werk. Jede geübte Stunde trägt dich — geh ruhig und zuversichtlich hinein!',
      es: '«學» muestra dos manos acogiendo el saber y «成» la obra lograda. Cada hora dedicada suma fuerza: ¡entra con calma y confianza!',
      ja: '甲骨文の「學」は学舎で両手を使い知恵を授かる姿、「成」は形が整うこと。これまで積み上げた努力は裏切りません。落ち着いて実力を発揮できますように。',
      ru: 'Знак «學» изображает руки, принимающие знание под кровом зала, а «成» — завершённое дело. Ни одна прочитанная страница не пропадёт даром — идите уверенно и спокойно!',
    },
  },
  wealth_career: {
    chars: ['貝', '獲', '豐'],
    classicalSeal: '貝獲 · 豐',
    heading: {
      zh: '殷契纳珍 · 贝玉丰获，耕耘必酬',
      en: 'Oracle Harvest · Rich Reward & Abundant Gain',
      fr: 'Récolte Oraculaire · Abondance & Juste Récompense',
      de: 'Orakel-Ernte · Reicher Ertrag & verdiente Fülle',
      es: 'Cosecha Oracular · Abundancia y merecido fruto',
      ja: '殷契の豊穣 · 貝宝を得て、実り豊かに',
      ru: 'Урожай оракула · Достойная награда и достаток',
    },
    replyText: {
      zh: '商代以海贝为至宝，「貝」是贝壳货币，「豐」是器皿堆满丰收嘉禾，「獲」则是满载而归。这一笔收获是你过往耕耘与专业付出的真实回响，放心犒劳一下努力的自己！',
      en: 'In the Shang dynasty cowrie shells ("貝") stood for treasured wealth, while "豐" depicts a ritual vessel brimming with harvest. This win is the earned echo of your steady work—treat yourself warmly!',
      fr: 'Les cauris (« 貝 ») étaient trésor sous les Shang, et « 豐 » figure un vase débordant d’abondance. Cette réussite récompense vos efforts : célébrez-la !',
      de: 'Kaurimuscheln („貝“) galten bei den Shang als Schatz, „豐“ zeigt ein übervolles Erntegefäß. Dieser Erfolg ist der verdiente Lohn deines Einsatzes!',
      es: 'Bajo los Shang la concha («貝») simbolizaba riqueza y «豐» una copa colmada de cosecha. Este logro premia tu constancia: ¡celébralo!',
      ja: '商代では宝貝「貝」が富を、穀物が満ちた器「豐」が豊かさを表しました。この実りは日々の積み重ねに対する正当な報いです。自分をしっかり労ってください。',
      ru: 'В эпоху Шан драгоценностью служили раковины каури («貝»), а «豐» изображал сосуд, полный урожая. Этот успех — заслуженный отклик на ваш труд, порадуйте себя!',
    },
  },
  love_sweet: {
    chars: ['心', '美', '嘉'],
    classicalSeal: '心美 · 嘉',
    heading: {
      zh: '殷契呈祥 · 两心相美，嘉好永长',
      en: 'Oracle Romance · Warm Hearts & Radiant Joy',
      fr: 'Romance Oraculaire · Cœurs Accordés & Douce Grâce',
      de: 'Orakel-Liebe · Strahlendes Herz & schönes Glück',
      es: 'Romance Oracular · Corazones en sintonía y belleza',
      ja: '殷契の寿ぎ · 響き合う心、麗しき絆',
      ru: 'Благословение чувств · Созвучие сердец и тихая радость',
    },
    replyText: {
      zh: '甲骨文的「美」常连用为「嘉美」——商代人心目中真正的美好，既是眼里藏不住的光彩，也是两颗心靠近时的欢喜与坦诚。愿这份双向奔赴的甜意像金文刻辞一样长久熠熠。',
      en: 'In Shang inscriptions, "美" and "嘉" celebrate what shines with sincerity and warmth. That unmistakable spark of affection is one of life’s rarest treasures—cherish every tender moment.',
      fr: 'Dans les inscriptions Shang, « 美 » et « 嘉 » célèbrent ce qui rayonne de sincérité. Savourez pleinement cette tendresse lumineuse.',
      de: 'In Shang-Inschriften preisen „美“ und „嘉“ ehrliche Schönheit und Herzenswärme. Genieße jeden Funken dieser Zuneigung!',
      es: 'En las inscripciones Shang, «美» y «嘉» celebran lo que brilla con ternura sincera. Disfruta plenamente este hermoso encuentro.',
      ja: '甲骨文の「美」や「嘉」は澄んだ喜びと誠実な愛しさを讃える言葉です。心がふわりと温まるこの瞬間を、末永く大切になさってください。',
      ru: 'В надписях Шан знаки «美» и «嘉» воспевают искреннюю теплоту и красоту души. Берегите это редкое светлое чувство.',
    },
  },
  joy_encourage: {
    chars: ['大', '吉', '受', '福'],
    classicalSeal: '大吉 · 受福',
    heading: {
      zh: '殷契贺喜 · 王占曰大吉，双手受福',
      en: 'Oracle Applause · Great Good Fortune & Blessing Received',
      fr: 'Joie Oraculaire · Grand Augure & Bénédiction Reçue',
      de: 'Orakel-Beifall · Großes Glück & empfangener Segen',
      es: 'Celebración Oracular · Gran Fortuna y Bendición',
      ja: '殷契の祝詞 · 大吉、両手で福を受け取る',
      ru: 'Поздравление оракула · Великое благо и принятая удача',
    },
    replyText: {
      zh: '真替你开心！甲骨文「福」是双手捧着盛满美酒的酒尊敬献、「受」是欣然承接美意，「大吉」则是商王亲笔批下的最高赞许。愿你把这份好光景稳稳接住，继续闪闪发光！',
      en: 'What a bright moment! In Oracle Bone Script, "福" depicts offering a full vessel with both hands and "大吉" is the king’s highest seal of approval. Savor this joy and carry the momentum forward!',
      fr: 'Quelle belle énergie ! En écriture oraculaire, « 福 » figure deux mains offrant un vase d’abondance et « 大吉 » marque le plus haut sceau favorable. Savourez pleinement cet élan !',
      de: 'Was für ein schöner Lichtblick! „福“ zeigt ein Gefäß voller Fülle zwischen zwei Händen, und „大吉“ ist das höchste königliche Segenszeichen. Genieß diesen Rückenwind!',
      es: '¡Qué gran momento! «福» dibuja una vasija colmada entre dos manos y «大吉» es el sello real más auspicioso. ¡Disfruta esta alegría y sigue brillando!',
      ja: '素晴らしいですね！甲骨文の「福」は両手で豊かな酒器を捧げる姿、「大吉」は王が記した最高の吉兆です。この良き流れを存分に味わって前に進みましょう！',
      ru: 'Какой светлый момент! В цзягувэнь знак «福» изображает полную чашу в обеих руках, а «大吉» — высшее одобрение правителя. Сохраните этот радостный настрой!',
    },
  },
  companionship: {
    chars: ['友', '龢', '嘉'],
    classicalSeal: '友龢 · 嘉',
    heading: {
      zh: '殷契同声 · 两手并肩，和鸣嘉美',
      en: 'Oracle Kinship · Two Hands Side by Side in Harmony',
      fr: 'Fraternité Oraculaire · Deux Mains Côte à Côte',
      de: 'Orakel-Verbundenheit · Zwei Hände im Gleichklang',
      es: 'Vínculo Oracular · Dos Manos en Armonía',
      ja: '殷契の絆 · 肩を並べる両手と調和の響き',
      ru: 'Созвучие оракула · Две руки рядом и согласие сердец',
    },
    replyText: {
      zh: '甲骨文的「友」是两只朝同一方向伸出的右手，而「龢（和）」是众人一起吹响竹管排箫共鸣。世间珍贵的关系莫过于并肩相伴、彼此回应，祝你们常和常嘉。',
      en: 'In Shang script, "友" (Friend) is two right hands moving together, while "龢" (Harmony) draws panpipes chiming in unison. Cherish the people who walk alongside you in honest resonance.',
      fr: '« 友 » figure deux mains avançant d’un même pas, et « 龢 » la flûte de pan jouant à l’unisson. Chérissez ces liens sincères.',
      de: '„友“ zeigt zwei Hände im selben Takt, und „龢“ Panflöten im Zusammenklang. Pflege die Menschen, die ehrlich mit dir Schritt halten.',
      es: '«友» dibuja dos manos caminando juntas y «龢» flautas sonando al unísono. Cuida siempre esos lazos sinceros.',
      ja: '甲骨文の「友」は同じ方向へ差し出された二つの右手、「龢」は調和して奏でる笛を表します。そばで響き合う大切な絆をこれからも大切に。',
      ru: 'Знак «友» (друг) изображает две правые руки, движущиеся вместе, а «龢» — многоствольную флейту в созвучии. Берегите людей, идущих рядом с вами.',
    },
  },
  travel_journey: {
    chars: ['行', '旅', '吉'],
    classicalSeal: '行旅 · 吉',
    heading: {
      zh: '殷契祝行 · 步履从容，行旅大吉',
      en: 'Oracle Voyage · Clear Roads & Auspicious Journey',
      fr: 'Vœu Oraculaire · Route Dégagée & Heureux Voyage',
      de: 'Orakel-Reisesegen · Freie Wege & glückliche Fahrt',
      es: 'Buen Viaje Oracular · Camino despejado y propicio',
      ja: '殷契の旅立ち · 道は開かれ、旅路に幸あり',
      ru: 'Дорожный знак · Открытый перекрёсток и счастливый путь',
    },
    replyText: {
      zh: '甲骨文的「行」画出了四通八达的十字大道，「旅」则是一行人在旗帜下结伴远行。启程之前三千年古人会祝一句「行吉」——愿你一路风景明亮，平安抵达每一个想去的地方。',
      en: 'Shang "行" draws an open crossroads and "旅" shows travelers setting forth under a banner. Ancient scribes blessed departures with "行吉" (Auspicious Journey)—safe travels and bright horizons ahead!',
      fr: '« 行 » trace un grand carrefour ouvert et « 旅 » des voyageurs en route sous une bannière. Que chaque étape de votre voyage soit lumineuse et sûre !',
      de: '„行“ zeichnet eine weite Wegkreuzung, „旅“ Gefährten unterwegs. Mögen deine Wege offen, sicher und voller schöner Eindrücke sein!',
      es: '«行» traza un cruce abierto y «旅» viajeros en marcha bajo estandarte. ¡Buen camino y horizontes luminosos allá donde vayas!',
      ja: '甲骨文の「行」は四方へ広がる大路、「旅」は旗印のもと歩む人々の姿です。三千年前と同じく「行吉（良き旅路を）」と願います。道中どうぞお気をつけて！',
      ru: 'Знак «行» рисует открытый перекрёсток дорог, а «旅» — путников под знаменем. Древние писцы благословляли отъезд словами «行吉» («доброго пути») — светлой дороги!',
    },
  },
  feast_cozy: {
    chars: ['饮', '食', '樂'],
    classicalSeal: '饮食 · 樂',
    heading: {
      zh: '殷契清欢 · 一盏茶食，自在怡乐',
      en: 'Oracle Delight · Warm Cup, Good Meal & Simple Joy',
      fr: 'Douceur Oraculaire · Tasse Chaude & Joie Simple',
      de: 'Orakel-Genuss · Warme Schale, gutes Mahl & Freude',
      es: 'Deleite Oracular · Mesa cálida y alegría sencilla',
      ja: '殷契のひととき · 一杯の茶と食、穏やかな喜び',
      ru: 'Тёплая пауза · Чаша чая, вкусная трапеза и тихая радость',
    },
    replyText: {
      zh: '甲骨文的「饮」是人俯身就着酒器畅饮，「樂」则是一架奏响清音的丝弦琴瑟。把日子过进一顿热饭、一杯好茶或一页闲书里，就是最高级的踏实幸福。慢慢享用这份当下吧！',
      en: 'Oracle "饮" draws a figure savoring from a vessel, while "樂" portrays silk strings strung on wood—joy and music share one character. A warm drink, good food, or quiet page is timeless luxury.',
      fr: '« 饮 » montre quelqu’un savourant un breuvage et « 樂 » un luth en bois — plaisir et musique partagent le même signe. Savourez pleinement cet instant doux !',
      de: '„饮“ zeigt jemanden beim Genießen eines Tranks, „樂“ ein Saiteninstrument — Musik und Lebensfreude sind ein Zeichen. Genieße diese gemütliche Auszeit!',
      es: '«饮» muestra saborear una bebida y «樂» cuerdas musicales sobre madera: alegría y música comparten signo. ¡Disfruta este cálido respiro!',
      ja: '甲骨文の「饮」は杯を傾ける姿、「樂」は琴を奏でる様子から生まれました。温かい食事やお茶、一冊の本と過ごす穏やかな時間こそ、何よりの幸せですね。',
      ru: 'Знак «饮» изображает глоток из сосуда, а «樂» — шёлковые струны на дереве: музыка и радость в Китае пишутся одним знаком. Насладитесь этим тёплым мгновением!',
    },
  },
  new_beginning: {
    chars: ['新', '生', '興'],
    classicalSeal: '新生 · 興',
    heading: {
      zh: '殷契启新 · 欣欣向生，万象兴起',
      en: 'Oracle Dawn · Fresh Sprout & Rising Momentum',
      fr: 'Aurore Oraculaire · Jeune Pousse & Élan Neuf',
      de: 'Orakel-Aufbruch · Junger Trieb & neuer Schwung',
      es: 'Alba Oracular · Brote nuevo y gran impulso',
      ja: '殷契の門出 · 新たな芽吹きと興隆の兆し',
      ru: 'Новый рассвет · Свежий росток и восходящая сила',
    },
    replyText: {
      zh: '甲骨文的「生」是草木破土而出的一株新芽，「新」是雕琢更新，「興」则是众人齐力托起希冀。站在这个崭新的时间刻度上，过往皆为序章——祝你岁岁欢愉，新章兴盛！',
      en: 'Shang "生" draws a tender sprout breaking through soil, "新" marks renewal, and "興" lifts hopes skyward with shared strength. Standing at this fresh threshold, may your new chapter flourish brightly!',
      fr: '« 生 » montre une jeune pousse jaillissant du sol et « 興 » l’élan qui s’élève. À l’orée de ce nouveau chapitre, tous nos vœux de rayonnement !',
      de: '„生“ zeigt einen frischen Keim aus der Erde, „興“ gemeinsamen Aufbruch. Zu diesem neuen Abschnitt alles Gute und volles Gelingen!',
      es: '«生» dibuja un brote abriéndose paso y «興» impulso naciente. En este nuevo comienzo, ¡que todo florezca con fuerza!',
      ja: '甲骨文の「生」は大地から芽吹く若葉、「興」は希望を高く掲げる姿です。新しい節目にあたり、これからの一歩が豊かに実り、輝きに満ちますように。',
      ru: 'Знак «生» изображает росток, пробившийся сквозь землю, а «興» — общее движение вверх. Пусть ваша новая глава цветёт и крепнет!',
    },
  },
  nature_wonder: {
    chars: ['山', '川', '樂'],
    classicalSeal: '山川 · 樂',
    heading: {
      zh: '殷契赏景 · 见山见川，天地皆乐',
      en: 'Oracle Horizon · Mountains, Rivers & Living Wonder',
      fr: 'Horizon Oraculaire · Monts, Eaux & Émerveillement',
      de: 'Orakel-Weite · Berge, Flüsse & lebendiges Staunen',
      es: 'Horizonte Oracular · Montes, ríos y asombro vivo',
      ja: '殷契の風景 · 山川と生き物に触れる喜び',
      ru: 'Горизонт оракула · Горы, реки и живое очарование мира',
    },
    replyText: {
      zh: '商代文字本身就是古人仰望日月星辰、俯察山川草木虫鱼兽描摹出的诗。当你停下来看一眼月色、听一场微雨、逗一逗路边的小动物，其实正与三千年前的殷人共享着同一份天真感动。',
      en: 'Oracle Bone Script began as poetry drawn straight from moonbeams, rivers, mountains, and roaming creatures. Pausing to notice sky, water, or an animal means sharing the very same wonder that moved Shang scribes.',
      fr: 'L’écriture oraculaire naquit d’un regard émerveillé sur la lune, les rivières et les bêtes. Observer ce spectacle vivant vous relie directement aux scribes de Yinxu.',
      de: 'Die Orakelknochenschrift entstand aus dem Staunen über Mond, Flüsse, Berge und Tiere. Wer inne hält und die Natur wahrnimmt, teilt genau diesen Blick.',
      es: 'La escritura oracular nació contemplando la luna, los ríos y las criaturas. Detenerte a mirar la naturaleza te une al asombro de los escribas Shang.',
      ja: '甲骨文字そのものが、月や川、山や生き物を静かに見つめた古代人の詩から生まれました。自然や小さな命に心を留める瞬間、三千年前と変わらぬ感動が息づいています。',
      ru: 'Письмо цзягувэнь родилось как поэзия, срисованная с луны, рек, гор и живых существ. Замедляясь ради этого мига, вы делите то же восхищение миром, что и писцы Шан.',
    },
  },
  calm_mindful: {
    chars: ['日', '明', '保'],
    classicalSeal: '日明 · 保',
    heading: {
      zh: '殷契记事 · 日月清明，岁时相保',
      en: 'Oracle Chronicle · Clear Days & Quiet Safeguarding',
      fr: 'Chronique Oraculaire · Clarté du Jour & Paix Douce',
      de: 'Orakel-Chronik · Klare Tage & ruhiger Schutz',
      es: 'Crónica Oracular · Días claros y calma serena',
      ja: '殷契の日録 · 澄んだ月日と穏やかな守り',
      ru: 'Летопись дня · Ясный свет и бережная защита',
    },
    replyText: {
      zh: '每一段平凡却真实的日常都值得被刻在时光里。甲骨文的「明」把太阳和月亮放在一起，「保」像用双手温柔护住怀中珍宝——愿你今天的一切微光都被岁月妥帖安放。',
      en: 'Every ordinary yet genuine slice of your day deserves to be remembered. "明" unites Sun and Moon, and "保" cradles what matters safely in warm arms—may your quiet moments stay luminous.',
      fr: 'Chaque instant vrai mérite d’être gravé dans le temps. « 明 » réunit le Soleil et la Lune et « 保 » protège avec douceur ce qui compte.',
      de: 'Jeder ehrliche Alltagsmoment verdient Erinnerung. „明“ vereint Sonne und Mond, und „保“ behütet sanft, was dir wichtig ist.',
      es: 'Cada instante cotidiano auténtico merece quedar grabado. «明» une Sol y Luna y «保» resguarda con calidez lo que importa.',
      ja: '何気なくも確かな毎日の一コマこそ刻む価値があります。「明」は日と月を並べ、「保」は大切なものを両腕で守る姿。今日も穏やかな光が満ちますように。',
      ru: 'Каждое честное мгновение достойно памяти. Знак «明» соединяет солнце и луну, а «保» бережно укрывает дорогое сердцу — пусть ваш день остаётся светлым.',
    },
  },
};

const CONTEXT_TAG: Record<OracleReplyCategory, Record<LangCode, string>> = {
  workplace_scold: {
    zh: '自动识别语境：外部批评 / 职场压力 → 亡祸宽慰',
    en: 'Auto-detected context: Criticism / Stress → Comfort',
    fr: 'Contexte détecté : Critique / Pression → Réconfort',
    de: 'Erkannter Kontext: Kritik / Druck → Trost',
    es: 'Contexto detectado: Crítica / Presión → Consuelo',
    ja: '自動文脈判定：叱責・プレッシャー → 慰めと守り',
    ru: 'Контекст: критика или стресс → поддержка',
  },
  anger_unfair: {
    zh: '自动识别语境：愤怒争执 / 不平之气 → 止戈安神',
    en: 'Auto-detected context: Anger / Conflict → Calming',
    fr: 'Contexte détecté : Colère / Conflit → Apaisement',
    de: 'Erkannter Kontext: Ärger / Streit → Beruhigung',
    es: 'Contexto detectado: Enojo / Conflicto → Calma',
    ja: '自動文脈判定：怒り・衝突 → 心を鎮める',
    ru: 'Контекст: злость или спор → успокоение',
  },
  comfort_sad: {
    zh: '自动识别语境：低落委屈 / 失望受挫 → 温柔抚慰',
    en: 'Auto-detected context: Sorrow / Setback → Gentle Comfort',
    fr: 'Contexte détecté : Tristesse / Déception → Doux réconfort',
    de: 'Erkannter Kontext: Kummer / Enttäuschung → Sanfter Trost',
    es: 'Contexto detectado: Tristeza / Tropiezo → Consuelo suave',
    ja: '自動文脈判定：悲しみ・落ち込み → 温かい癒やし',
    ru: 'Контекст: грусть или разочарование → мягкое утешение',
  },
  heartbreak_miss: {
    zh: '自动识别语境：思念牵挂 / 别离失恋 → 柔声宽解',
    en: 'Auto-detected context: Heartbreak / Longing → Solace',
    fr: 'Contexte détecté : Rupture / Manque → Consolation',
    de: 'Erkannter Kontext: Trennung / Sehnsucht → Trost',
    es: 'Contexto detectado: Desamor / Añoranza → Consuelo',
    ja: '自動文脈判定：別れ・切ない恋しさ → 寄り添い',
    ru: 'Контекст: разлука или тоска → утешение',
  },
  insomnia_night: {
    zh: '自动识别语境：辗转失眠 / 深夜困扰 → 祝祷安眠',
    en: 'Auto-detected context: Insomnia / Sleepless Night → Lullaby',
    fr: 'Contexte détecté : Insomnie → Berceuse apaisante',
    de: 'Erkannter Kontext: Schlaflosigkeit → Ruhe-Impuls',
    es: 'Contexto detectado: Insomnio → Descanso',
    ja: '自動文脈判定：不眠・眠れない夜 → 安眠の祈り',
    ru: 'Контекст: бессонница → пожелание спокойного сна',
  },
  illness_care: {
    zh: '自动识别语境：身体不适 / 抱恙疲乏 → 祝愈保重',
    en: 'Auto-detected context: Illness / Pain → Healing Wish',
    fr: 'Contexte détecté : Maladie / Douleur → Vœu de guérison',
    de: 'Erkannter Kontext: Krankheit / Schmerz → Genesungswunsch',
    es: 'Contexto detectado: Malestar / Enfermedad → Alivio',
    ja: '自動文脈判定：体調不良・痛み → 平癒祈願',
    ru: 'Контекст: недомогание → пожелание здоровья',
  },
  fatigue_rest: {
    zh: '自动识别语境：劳累过荷 / 加班熬夜 → 劝勉歇息',
    en: 'Auto-detected context: Fatigue / Overtime → Rest Reminder',
    fr: 'Contexte détecté : Fatigue → Rappel de repos',
    de: 'Erkannter Kontext: Erschöpfung → Ruhe-Impuls',
    es: 'Contexto detectado: Cansancio → Invitación al descanso',
    ja: '自動文脈判定：疲労・無理 → 休息のすすめ',
    ru: 'Контекст: усталость и перегрузка → бережный отдых',
  },
  confused_crossroads: {
    zh: '自动识别语境：迷茫抉择 / 十字路口 → 贞问照路',
    en: 'Auto-detected context: Crossroads / Doubt → Clarity',
    fr: 'Contexte détecté : Doute / Choix → Clarté',
    de: 'Erkannter Kontext: Unsicherheit / Wahl → Klarheit',
    es: 'Contexto detectado: Duda / Encrucijada → Claridad',
    ja: '自動文脈判定：迷い・選択 → 心を照らす道標',
    ru: 'Контекст: сомнения и выбор → ясность пути',
  },
  weather_rain: {
    zh: '自动识别语境：风雨骤降 / 出行遇雨 → 候晴叮咛',
    en: 'Auto-detected context: Storm / Rainy Day → Warm Shelter',
    fr: 'Contexte détecté : Pluie / Orage → Abri chaleureux',
    de: 'Erkannter Kontext: Regen / Sturm → Schutz & Wärme',
    es: 'Contexto detectado: Lluvia / Tormenta → Resguardo',
    ja: '自動文脈判定：風雨・悪天候 → 温かな雨宿り',
    ru: 'Контекст: дождь или непогода → тёплое укрытие',
  },
  study_exam: {
    zh: '自动识别语境：备考面试 / 学业冲刺 → 笃学有成',
    en: 'Auto-detected context: Exam / Study Effort → Encouragement',
    fr: 'Contexte détecté : Examen / Étude → Encouragement',
    de: 'Erkannter Kontext: Prüfung / Lernen → Rückenwind',
    es: 'Contexto detectado: Examen / Estudio → Ánimo',
    ja: '自動文脈判定：試験・学びの挑戦 → 合格・成就祈願',
    ru: 'Контекст: экзамен или учёба → поддержка и успех',
  },
  wealth_career: {
    zh: '自动识别语境：薪酬入账 / 事业丰收 → 纳珍贺喜',
    en: 'Auto-detected context: Payday / Promotion → Celebration',
    fr: 'Contexte détecté : Réussite / Récolte → Célébration',
    de: 'Erkannter Kontext: Erfolg / Ertrag → Freude',
    es: 'Contexto detectado: Logro / Recompensa → Celebración',
    ja: '自動文脈判定：収入・昇進の収穫 → 豊穣の祝福',
    ru: 'Контекст: успех в делах и доход → поздравление',
  },
  love_sweet: {
    zh: '自动识别语境：心动热恋 / 甜蜜纪念 → 嘉美祝愿',
    en: 'Auto-detected context: Romance / Affection → Blessing',
    fr: 'Contexte détecté : Amour / Tendresse → Bénédiction',
    de: 'Erkannter Kontext: Liebe / Zuneigung → Segen',
    es: 'Contexto detectado: Amor / Romance → Bendición',
    ja: '自動文脈判定：恋のときめき・記念日 → 幸福の祝福',
    ru: 'Контекст: любовь и нежность → благословение',
  },
  joy_encourage: {
    zh: '自动识别语境：喜悦赞誉 / 好事发生 → 大吉祝贺',
    en: 'Auto-detected context: Joy / Celebration → Applause',
    fr: 'Contexte détecté : Joie / Réussite → Félicitations',
    de: 'Erkannter Kontext: Freude / Erfolg → Beifall',
    es: 'Contexto detectado: Alegría / Logro → Celebración',
    ja: '自動文脈判定：喜び・達成 → 大吉の祝福',
    ru: 'Контекст: радость и победа → поздравление',
  },
  companionship: {
    zh: '自动识别语境：亲友相伴 / 情谊连接 → 和鸣祝福',
    en: 'Auto-detected context: Kinship / Friendship → Harmony',
    fr: 'Contexte détecté : Amitié / Proches → Harmonie',
    de: 'Erkannter Kontext: Freundschaft / Familie → Harmonie',
    es: 'Contexto detectado: Amistad / Familia → Armonía',
    ja: '自動文脈判定：友人・家族との絆 → 調和の祈り',
    ru: 'Контекст: друзья и близкие → гармония',
  },
  travel_journey: {
    zh: '自动识别语境：出行远游 / 奔赴他乡 → 行旅大吉',
    en: 'Auto-detected context: Travel / Departure → Safe Journey',
    fr: 'Contexte détecté : Voyage / Départ → Bon voyage',
    de: 'Erkannter Kontext: Reise / Aufbruch → Gute Fahrt',
    es: 'Contexto detectado: Viaje / Salida → Buen camino',
    ja: '自動文脈判定：旅立ち・移動 → 道中安全の祝福',
    ru: 'Контекст: дорога и поездка → добрый путь',
  },
  feast_cozy: {
    zh: '自动识别语境：美食茗茶 / 悠然清欢 → 饮食怡乐',
    en: 'Auto-detected context: Good Food / Cozy Pause → Delight',
    fr: 'Contexte détecté : Douceur / Repas → Plaisir simple',
    de: 'Erkannter Kontext: Genuss / Auszeit → Freude',
    es: 'Contexto detectado: Mesa / Pausa cálida → Deleite',
    ja: '自動文脈判定：食事・お茶の安らぎ → 穏やかな喜び',
    ru: 'Контекст: вкусная еда и уют → радость мгновения',
  },
  new_beginning: {
    zh: '自动识别语境：生辰岁首 / 崭新启程 → 新生兴旺',
    en: 'Auto-detected context: Milestone / Fresh Start → Renewal',
    fr: 'Contexte détecté : Nouveau départ → Élan neuf',
    de: 'Erkannter Kontext: Neubeginn / Fest → Aufbruch',
    es: 'Contexto detectado: Nuevo comienzo → Impulso',
    ja: '自動文脈判定：誕生日・新たな始まり → 門出の祝詞',
    ru: 'Контекст: новый этап и обновление → рост',
  },
  nature_wonder: {
    zh: '自动识别语境：山川草木 / 月色生灵 → 自然共鸣',
    en: 'Auto-detected context: Nature / Creatures → Wonder',
    fr: 'Contexte détecté : Nature / Animaux → Émerveillement',
    de: 'Erkannter Kontext: Natur / Tiere → Staunen',
    es: 'Contexto detectado: Naturaleza / Fauna → Asombro',
    ja: '自動文脈判定：自然・生き物との調和 → 共鳴と癒やし',
    ru: 'Контекст: природа и живой мир → восхищение',
  },
  calm_mindful: {
    zh: '自动识别语境：日常风景 / 平静叙事 → 岁时相保',
    en: 'Auto-detected context: Mindful Day → Calm Reflection',
    fr: 'Contexte détecté : Récit paisible → Réflexion sereine',
    de: 'Erkannter Kontext: Ruhiger Alltag → Stille Begleitung',
    es: 'Contexto detectado: Relato cotidiano → Reflexión serena',
    ja: '自動文脈判定：日常の風景 → 静かな伴走',
    ru: 'Контекст: спокойный день → тихое размышление',
  },
};

export function analyzeAndBuildOracleReply(rawText: string, lang: LangCode): OracleReplyPayload {
  const clean = rawText.normalize('NFKC').trim();
  const segments = clean
    .split(CONTRAST_SPLIT)
    .map((s) => s.replace(/^[，。、,.!?！？\s]+|[，。、,.!?！？\s]+$/g, '').trim())
    .filter(Boolean);
  const finalClause = segments[segments.length - 1] || clean;

  const scores = new Map<OracleReplyCategory, number>();
  const evidence = new Map<OracleReplyCategory, string[]>();
  const addScore = (cat: OracleReplyCategory, pts: number, kw?: string) => {
    scores.set(cat, (scores.get(cat) ?? 0) + pts);
    if (kw) {
      const list = evidence.get(cat) ?? [];
      if (!list.includes(kw)) list.push(kw);
      evidence.set(cat, list);
    }
  };

  // 1. Negation guards check final clause first, then full entry
  const negPosMatch = finalClause.match(NEGATED_POSITIVE_RE) || clean.match(NEGATED_POSITIVE_RE);
  const negExamMatch = finalClause.match(NEGATED_EXAM_OR_GOAL_RE) || clean.match(NEGATED_EXAM_OR_GOAL_RE);
  const negatedPositive = Boolean(negPosMatch || negExamMatch);

  if (negPosMatch) {
    addScore('comfort_sad', 9, negPosMatch[0].trim());
  }
  if (negExamMatch) {
    addScore('comfort_sad', 9, negExamMatch[0].trim());
  }

  // 2. Score every preset context across full text (+weight) and final contrast clause (+weight + 2)
  (Object.keys(RULES) as Array<Exclude<OracleReplyCategory, 'calm_mindful'>>).forEach((cat) => {
    for (const rule of RULES[cat]) {
      const globalFlags = rule.re.flags.includes('g') ? rule.re.flags : rule.re.flags + 'g';
      const globalRe = new RegExp(rule.re.source, globalFlags);
      const fullMatches = Array.from(clean.matchAll(globalRe)).map((m) => m[0].trim()).filter(Boolean);
      const finalMatches = Array.from(finalClause.matchAll(globalRe)).map((m) => m[0].trim()).filter(Boolean);

      // Avoid treating negated joy / negated exam success / "didn't rain" as affirmative triggers
      if (cat === 'joy_encourage' && negPosMatch) continue;
      if (cat === 'study_exam' && negExamMatch) continue;
      if (cat === 'weather_rain') {
        const rainTarget = finalMatches.length > 0 ? finalClause : clean;
        if (NEGATED_RAIN_RE.test(rainTarget) && rainTarget.replace(NEGATED_RAIN_RE, '').search(rule.re) === -1) {
          continue;
        }
      }

      if (fullMatches.length > 0) {
        const distinct = Array.from(new Set(fullMatches));
        addScore(cat, rule.weight + Math.min(2, distinct.length - 1) * 2, distinct[0]);
      }
      if (finalMatches.length > 0) {
        addScore(cat, rule.weight + 2, finalMatches[0]);
      }
    }
  });

  // 3. Pick highest-scoring preset context (fall back to calm_mindful if none scored)
  let bestCategory: OracleReplyCategory = 'calm_mindful';
  let bestScore = 0;
  for (const [cat, score] of scores.entries()) {
    if (score > bestScore) {
      bestScore = score;
      bestCategory = cat;
    }
  }

  const tpl = TEMPLATES[bestCategory];
  return {
    category: bestCategory,
    chars: tpl.chars,
    reasonKeywords: evidence.get(bestCategory) ?? [],
    negatedPositive,
    heading: tpl.heading,
    classicalSeal: tpl.classicalSeal,
    replyText: tpl.replyText,
    contextNote: CONTEXT_TAG[bestCategory],
  };
}

export function getOracleReplyTemplate(category: OracleReplyCategory) {
  return TEMPLATES[category] ?? TEMPLATES.calm_mindful;
}
