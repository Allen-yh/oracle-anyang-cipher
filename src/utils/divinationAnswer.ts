import { LangCode, WeatherSnapshot } from '../types/oracle';

export type DivinationTopic =
  | 'rain'
  | 'travel'
  | 'exam_study'
  | 'job_interview'
  | 'business_deal'
  | 'love_confess'
  | 'marriage_family'
  | 'pregnancy_child'
  | 'health_sleep'
  | 'move_house'
  | 'decision_choice'
  | 'fortune';

export type OmenPolarity = 'auspicious' | 'balanced' | 'cautious';

const TOPIC_KEYWORDS: { topic: DivinationTopic; re: RegExp }[] = [
  {
    topic: 'rain',
    re: /(?:下雨|降雨|有雨|下雪|暴雪|天气|晴雨|带伞|雨具|台风|刮风|转晴|rain|raining|weather|storm|snow|umbrella|pluie|pleuvoir|météo|regen|regnen|wetter|lluvia|llover|clima|天気|雨が|雪が|雨は|дождь|дождя|погода|снег|гроза|зонт)/iu,
  },
  {
    topic: 'pregnancy_child',
    re: /(?:生子|生孩|怀孕|备孕|怀上|产检|宝宝|胎儿|儿女|子嗣|pregnan|conceive|baby|childbirth|fertility|grossesse|bébé|schwanger|embarazo|bebé|妊娠|出産|子ども|беремен|роды|малыш|ребен)/iu,
  },
  {
    topic: 'love_confess',
    re: /(?:表白|告白|暗恋|追求|脱单|复合|前任|约会|牵手|心动|喜欢他|喜欢她|crush|confess|ask out|get back|dating|date night|déclarer|geständnis|confesar|告白|デート|復縁|признаться|свидание|влюбл|бывш)/iu,
  },
  {
    topic: 'marriage_family',
    re: /(?:结婚|婚姻|婚礼|求婚|婆媳|家人|父母|伴侣|夫妻|家庭|和睦|离婚|marriage|wedding|spouse|husband|wife|family|parents|mariage|famille|ehe|familie|boda|familia|結婚|家族|夫婦|брак|свадьба|семья|родител|отношения)/iu,
  },
  {
    topic: 'exam_study',
    re: /(?:考试|高考|考研|考公|上岸|答辩|论文|录取|竞赛|成绩|挂科|留学|申请学校|exam|test|thesis|defense|admission|scholarship|grade|study|examen|prüfung|klausur|prueba|試験|合格|論文|экзамен|диплом|учеба|поступ)/iu,
  },
  {
    topic: 'job_interview',
    re: /(?:面试|求职|找工作|offer|简历|入职|转正|升职|加薪|涨薪|跳槽|辞职|裁员|工作|事业|interview|resume|job offer|promotion|salary|raise|quit|resign|career|entretien|travail|vorstellung|arbeit|entrevista|trabajo|面接|仕事|転職|就職|собеседование|работа|оффер|повышение|увол|карьер)/iu,
  },
  {
    topic: 'business_deal',
    re: /(?:合作|合伙|创业|项目|签约|合同|投资|理财|股票|开店|客户|谈成|赚钱|生意|成交|project|startup|invest|contract|partner|business|deal|client|money|wealth|projet|contrat|affaire|geschäft|vertrag|negocio|proyecto|起業|契約|投資|проект|бизнес|сделка|договор|инвестиц)/iu,
  },
  {
    topic: 'move_house',
    re: /(?:搬家|租房|买房|购房|装修|迁居|置业|move house|apartment|rent|mortgage|buy a house|déménager|umzug|wohnung|mudanza|casa|引っ越し|転居|переезд|квартира|ипотека|недвижим)/iu,
  },
  {
    topic: 'travel',
    re: /(?:出门|出行|出远门|远行|旅行|旅游|飞机|航班|高铁|火车|开车|自驾|出差|返程|签证|travel|trip|flight|airport|journey|drive|road trip|visa|voyage|vol|reise|flug|viaje|vuelo|旅行|飛行機|出張|поездка|путешествие|рейс|самолет|дорога|виза)/iu,
  },
  {
    topic: 'health_sleep',
    re: /(?:生病|发烧|感冒|头疼|手术|康复|治病|体检|失眠|睡不着|焦虑|压力|健康|身体|sick|fever|surgery|recover|health|sleep|insomnia|stress|anxious|santé|sommeil|gesundheit|schlaf|salud|sueño|体調|健康|眠れない|здоровье|сон|болезн|операци|стресс)/iu,
  },
  {
    topic: 'decision_choice',
    re: /(?:该不该|能不能|要不要|值不值得|可行吗|好不好|选哪个|决定|抉择|犹豫|should i|whether|worth it|decide|choice|dilemma|faut-il|décider|soll ich|entscheiden|debo|decidir|すべき|決断|стоит ли|нужно ли|выбор|решить)/iu,
  },
];

export function classifyQuestionTopic(question: string): DivinationTopic {
  const q = question.normalize('NFKC').trim();
  if (!q) return 'fortune';
  for (const rule of TOPIC_KEYWORDS) {
    if (rule.re.test(q)) return rule.topic;
  }
  return 'fortune';
}

export function snippetQuestion(question: string, maxLen = 28): string {
  const clean = question.trim().replace(/\s+/g, ' ');
  if (!clean) return '';
  return clean.length > maxLen ? `${clean.slice(0, maxLen)}…` : clean;
}

/**
 * Inspect classical Zhouyi verse/judgment cues rather than relying solely on static table polarity.
 */
export function assessClassicalPassagePolarity(classicalText: string, fallback: OmenPolarity): {
  polarity: OmenPolarity;
  cueZh: string;
} {
  const s = classicalText || '';
  if (!s) return { polarity: fallback, cueZh: fallback === 'auspicious' ? '顺吉' : fallback === 'cautious' ? '戒慎' : '中平' };

  const hasNegative = /(?:大凶|终凶|征凶|涉川凶|有凶|凶[。，！]|见血|灾|眚|勿用)/.test(s);
  const hasCaution = /(?:有悔|震厉|厉[。，]|小吝|终吝|吝[。，]|艰则)/.test(s) && !s.includes('悔亡');
  const hasGreatGood = /(?:元吉|大吉|元亨|无不利|利有攸往|吉[。，！])/.test(s);
  const hasReliefGood = /(?:无咎|悔亡|亨[。，]|利见大人|贞吉)/.test(s);

  if (hasNegative) return { polarity: 'cautious', cueZh: s.match(/大凶|终凶|征凶|勿用|凶/)?.[0] || '有凶宜慎' };
  if (hasGreatGood && !hasCaution) return { polarity: 'auspicious', cueZh: s.match(/元吉|大吉|无不利|元亨|吉/)?.[0] || '贞吉' };
  if (hasCaution && !hasReliefGood) return { polarity: 'cautious', cueZh: s.match(/有悔|厉|吝|艰/)?.[0] || '有戒慎' };
  if (hasReliefGood) return { polarity: fallback === 'cautious' ? 'balanced' : 'auspicious', cueZh: s.match(/无咎|悔亡|贞吉|亨/)?.[0] || '无咎' };
  return { polarity: fallback, cueZh: fallback === 'auspicious' ? '得正吉' : fallback === 'cautious' ? '宜守待' : '持中稳进' };
}

const LINE_TIER_NOTE: Record<number, Record<LangCode, string>> = {
  1: {
    zh: '初爻刚起势，重在暗中蓄力打底',
    en: 'Bottom line (Line 1): early seed stage—build quietly first',
    fr: 'Ligne 1 (base) : stade initial — posez les fondations sans vous presser',
    de: 'Linie 1 (Basis): Frühphase — ruhig die Grundlage legen',
    es: 'Línea 1 (base): etapa inicial — construye cimientos con calma',
    ja: '初爻（始動期）：まだ根を張る段階、静かに土台を固める時',
    ru: '1-я черта (исток): фаза закладки основы — действуйте спокойно и без спешки',
  },
  2: {
    zh: '二爻居中得应，适合踏实推进并找同路人确认',
    en: 'Line 2 (centered): steady momentum—align with trusted allies',
    fr: 'Ligne 2 (centrée) : bon équilibre — avancez avec des appuis fiables',
    de: 'Linie 2 (Mitte): solider Halt — mit Verlässlichen abstimmen',
    es: 'Línea 2 (centro): buen equilibrio — apóyate en aliados fiables',
    ja: '二爻（中庸）：調和の好機、信頼できる人と足並みを揃える時',
    ru: '2-я черта (середина): устойчивый рост — сверьтесь с надёжными союзниками',
  },
  3: {
    zh: '三爻处内外交替之处，多反复波动，最忌急躁硬冲',
    en: 'Line 3 (threshold): turbulent crossing—avoid forcing outcomes prematurely',
    fr: 'Ligne 3 (charnière) : passage délicat — évitez de forcer les choses',
    de: 'Linie 3 (Übergang): wechselhafte Schwelle — nichts erzwingen',
    es: 'Línea 3 (umbral): cruce cambiante — evita forzar el resultado',
    ja: '三爻（転換点）：迷いや揺れが生じやすい境目、強行は禁物',
    ru: '3-я черта (порог): зона перемен — не продавливайте события силой',
  },
  4: {
    zh: '四爻逼近高处但位未稳，宜谨慎留余地、听多方信息',
    en: 'Line 4 (near peak): close to action—stay attentive and keep margin',
    fr: 'Ligne 4 (approche) : près du but — gardez de la marge et observez',
    de: 'Linie 4 (Nähe): nah am Ziel — aufmerksam bleiben und Spielraum wahren',
    es: 'Línea 4 (cerca): próximo al giro — observa y guarda margen de seguridad',
    ja: '四爻（接近）：転機の手前、余白を残しつつ状況を丁寧に見極める時',
    ru: '4-я черта (подступ): близко к решению — оставьте запас и соберите факты',
  },
  5: {
    zh: '五爻居中正尊位，全局主导力最强，可定调拍板',
    en: 'Line 5 (sovereign center): strongest clarity and leverage to lead or decide',
    fr: 'Ligne 5 (souveraine) : clarté maximale — vous avez la main pour décider',
    de: 'Linie 5 (Mitte oben): stärkste Position — klar entscheiden und führen',
    es: 'Línea 5 (rectora): máxima claridad y fuerza para decidir',
    ja: '五爻（盛位）：最も見通しが良く主導権を握れる正位、決断に好適',
    ru: '5-я черта (высшее согласие): максимум ясности — можно уверенно принимать решение',
  },
  6: {
    zh: '上爻物极将变，只宜收尾巩固，不宜再贪大扩张',
    en: 'Line 6 (culmination): cycle cresting—consolidate gains instead of overreaching',
    fr: 'Ligne 6 (sommet) : fin de cycle — consolidez plutôt que de surenchérir',
    de: 'Linie 6 (Gipfel): Höhepunkt erreicht — sichern statt überdehnen',
    es: 'Línea 6 (cima): cierre de ciclo — consolida antes que extenderte',
    ja: '上爻（極まり）：一区切りの頂点、無理な拡大を控え収束・定着を計る時',
    ru: '6-я черта (вершина): цикл на пике — закрепляйте результат и избегайте избытка',
  },
};

type AdviceTable = Record<Exclude<DivinationTopic, 'rain'>, Record<OmenPolarity, Record<LangCode, string>>>;

const DIRECT_ANSWERS: AdviceTable = {
  travel: {
    auspicious: {
      zh: '【直答】此行可顺遂出发：按原定时间与路线前行即可，路上易得便利或同行照应。',
      en: 'Direct answer: Go ahead with your trip—stick to your planned schedule; transit and connections look smooth.',
      fr: 'Réponse directe : Partez sereinement — suivez l’horaire prévu, le trajet s’annonce fluide.',
      de: 'Direkte Antwort: Tritt deine Reise an — bleib beim geplanten Zeitplan, der Weg verläuft glatt.',
      es: 'Respuesta directa: Sal sin miedo — sigue tu horario previsto, el trayecto viene fluido.',
      ja: '【結論】予定通り出発して吉。移動や乗り継ぎは順調に進みやすい流れです。',
      ru: 'Прямой ответ: Выезжайте по плану — дорога и пересадки обещают пройти гладко.',
    },
    balanced: {
      zh: '【直答】出行可成但需留足缓冲：提前 20 分钟出门并备好备用路线/充电设备即可安稳抵达。',
      en: 'Direct answer: The trip works if you keep a buffer—leave slightly early and verify tickets or transit backups.',
      fr: 'Réponse directe : Départ possible avec marge — partez un peu en avance et vérifiez vos correspondances.',
      de: 'Direkte Antwort: Machbar mit Zeitpuffer — etwas früher starten und Verbindungen gegenprüfen.',
      es: 'Respuesta directa: El viaje sale bien si dejas margen — sal un poco antes y confirma boletos.',
      ja: '【結論】余裕を持てば順調。少し早めの出発と乗り換え・荷物の確認で安心です。',
      ru: 'Прямой ответ: Поездка удастся при запасе времени — выйдите чуть раньше и перепроверьте маршрут.',
    },
    cautious: {
      zh: '【直答】此行中途易有阻滞或临时变动：非紧急可适当推后，必须出行则务必核对证件、天气与备选交通。',
      en: 'Direct answer: Expect possible delays or detours—reschedule if flexible, or pack contingencies before leaving.',
      fr: 'Réponse directe : Risque de contretemps — décalez si possible ou sécurisez une alternative avant de partir.',
      de: 'Direkte Antwort: Rechne mit Verzögerungen — verschiebe wenn möglich, sonst Dokumente und Alternativen sichern.',
      es: 'Respuesta directa: Puede haber retrasos — pospón si es flexible o lleva plan alternativo.',
      ja: '【結論】遅延や予定変更に注意。急ぎでなければ調整を、向かうなら代替手段と持ち物を万全に。',
      ru: 'Прямой ответ: Возможны задержки или накладки — при возможности перенесите или держите запасной маршрут.',
    },
  },
  exam_study: {
    auspicious: {
      zh: '【直答】文思通达、有望取得理想结果：保持目前复习节奏，考前只温习核心错题与框架，不必临时换题海。',
      en: 'Direct answer: Strong odds for your exam or defense—trust your prep and focus strictly on core review.',
      fr: 'Réponse directe : Très bon signe pour votre examen ou soutenance — consolidez l’essentiel sans tout réinventer.',
      de: 'Direkte Antwort: Gute Aussichten für Prüfung/Arbeit — bleib bei deiner Struktur und wiederhole die Kernthemen.',
      es: 'Respuesta directa: Buen pronóstico para tu examen o tesis — repasa lo esencial con confianza.',
      ja: '【結論】努力が実を結びやすい吉兆。直前は新しい教材に手を広げず要点の総仕上げを。',
      ru: 'Прямой ответ: Высокие шансы на успех на экзамене или защите — повторите главное и доверьтесь подготовке.',
    },
    balanced: {
      zh: '【直答】成败取决于临场稳度与审题细心度：基础题确保不丢分即能稳过，切忌在难题上死磕耗尽时间。',
      en: 'Direct answer: You can pass cleanly if you manage pacing—lock in the fundamentals first before harder prompts.',
      fr: 'Réponse directe : Réussite à portée si vous gérez votre temps — assurez d’abord les points simples.',
      de: 'Direkte Antwort: Gut schaffbar mit ruhigem Tempo — sichere zuerst die Pflichtpunkte.',
      es: 'Respuesta directa: Aprobarás bien si administras el tiempo — asegura primero lo básico.',
      ja: '【結論】本番の配分次第で通過可能。まずは基本問題を取り切り、時間切れを防ぎましょう。',
      ru: 'Прямой ответ: Итог зависит от спокойного темпа — сначала возьмите базовые задания, не застревая на одном пункте.',
    },
    cautious: {
      zh: '【直答】目前准备仍有盲区，直接上阵压力较大：立刻用最后时间专门攻克最薄弱的一两块核心考点，切勿侥幸。',
      en: 'Direct answer: Knowledge gaps need patching before test day—drill the two weakest topics immediately.',
      fr: 'Réponse directe : Des lacunes subsistent — ciblez tout de suite les deux notions les plus fragiles.',
      de: 'Direkte Antwort: Es gibt noch Lücken — schließe gezielt deine ein bis zwei schwächsten Themen vorab.',
      es: 'Respuesta directa: Aún hay puntos débiles — refuerza de inmediato los dos temas más flojos.',
      ja: '【結論】まだ抜け漏れあり。ヤマ勘に頼らず苦手分野一、二点を集中して穴埋めしてください。',
      ru: 'Прямой ответ: Есть пробелы — в оставшееся время прицельно закройте 1–2 самые слабые темы.',
    },
  },
  job_interview: {
    auspicious: {
      zh: '【直答】求职/晋升势头向好：放开展示你的核心案例与解决问题的过程，这次对方看重你主动推进的魄力。',
      en: 'Direct answer: Strong tailwind in your career move—lead with concrete results and clear ownership.',
      fr: 'Réponse directe : Vent favorable pour votre poste/entretien — mettez en avant vos réalisations concrètes.',
      de: 'Direkte Antwort: Starker Rückenwind im Beruf — präsentiere konkrete Erfolge und Eigeninitiative.',
      es: 'Respuesta directa: Buen impulso laboral — muestra logros concretos y liderazgo claro.',
      ja: '【結論】面接・昇進に追い風。具体的な成果と主導した経験を堂々と語りましょう。',
      ru: 'Прямой ответ: Хороший импульс в карьере — покажите конкретные кейсы и готовность брать ответственность.',
    },
    balanced: {
      zh: '【直答】机会与考察并存，重点在细节匹配度：把岗位需求逐条对上你的经历，待遇/职责先问明再谈下一步。',
      en: 'Direct answer: Viable opportunity if expectations align—map your examples directly to their pain points.',
      fr: 'Réponse directe : Opportunité réaliste — reliez précisément votre parcours aux besoins du poste.',
      de: 'Direkte Antwort: Solide Chance bei klarer Abstimmung — passe deine Beispiele genau auf die Rolle an.',
      es: 'Respuesta directa: Oportunidad viable — alinea tus ejemplos con lo que pide el puesto.',
      ja: '【結論】条件のすり合わせが鍵。相手の求める人物像と自分の実績を丁寧に結びつけて。',
      ru: 'Прямой ответ: Шанс реальный, если совпадут ожидания — чётко свяжите свой опыт с задачами роли.',
    },
    cautious: {
      zh: '【直答】眼下岗位暗藏消耗或时机未熟：莫因焦虑草率辞职或签字，先打听内部真实情况并多备一两家对比。',
      en: 'Direct answer: Hold before jumping or quitting—dig into hidden workload/terms and keep backup options open.',
      fr: 'Réponse directe : Ne signez ni ne quittez trop vite — vérifiez le contexte réel et gardez un plan B.',
      de: 'Direkte Antwort: Nicht vorschnell kündigen oder zusagen — Bedingungen prüfen und Alternativen halten.',
      es: 'Respuesta directa: No decidas por prisa — investiga las condiciones reales y mantén opciones.',
      ja: '【結論】焦っての転職・離職は危険。職場の実情を見極め、他候補も並行して残しましょう。',
      ru: 'Прямой ответ: Не торопитесь увольняться или подписывать сразу — проверьте скрытые условия и держите запасной вариант.',
    },
  },
  business_deal: {
    auspicious: {
      zh: '【直答】此项合作/计划可行，利在果断拍板：趁热把分工、款项节点和落地时间落到纸面，正财与人脉皆有回响。',
      en: 'Direct answer: This deal or project has real upside—lock down terms, milestones, and ownership in writing now.',
      fr: 'Réponse directe : Projet porteur — formalisez dès maintenant les livrables, délais et conditions financières.',
      de: 'Direkte Antwort: Das Vorhaben trägt Potenzial — halte Meilensteine und Konditionen jetzt schriftlich fest.',
      es: 'Respuesta directa: El proyecto es favorable — fija por escrito plazos, pagos y responsabilidades.',
      ja: '【結論】事業・契約は前進可。熱のあるうちに条件と責任範囲を文書化して確定させましょう。',
      ru: 'Прямой ответ: Проект и сделка перспективны — фиксируйте сроки, этапы и условия на бумаге уже сейчас.',
    },
    balanced: {
      zh: '【直答】可以做但宜「小步试水、先签框架」：先做低成本测试单或一期合作，验证回款和履约后再加码。',
      en: 'Direct answer: Proceed with a small pilot first—verify delivery and cash flow before scaling commitment.',
      fr: 'Réponse directe : Avancez par un test limité — vérifiez la fiabilité avant d’engager gros.',
      de: 'Direkte Antwort: Starte mit einem kleinen Pilotprojekt und prüfe Verlässlichkeit vor größeren Summen.',
      es: 'Respuesta directa: Avanza primero con una prueba pequeña antes de comprometer más capital.',
      ja: '【結論】小さく試すのが上策。初期費用を抑えて相性と回収の確実性を見極めてから拡大を。',
      ru: 'Прямой ответ: Начните с малого пилота — проверьте выполнение обязательств и оплату до крупных вложений.',
    },
    cautious: {
      zh: '【直答】账面或对方承诺背后有隐忧，暂不宜大额投入：反复核查资金链、违约条款或替代退路，宁可慢签不可错投。',
      en: 'Direct answer: Pause heavy capital here—audit hidden liabilities, partner reliability, and exit terms first.',
      fr: 'Réponse directe : Suspendez tout gros engagement — auditez les clauses de risque et la solidité du partenaire.',
      de: 'Direkte Antwort: Kapital zurückhalten — prüfe versteckte Risiken und Ausstiegsklauseln genau.',
      es: 'Respuesta directa: Frena inversiones fuertes — revisa riesgos ocultos y cláusulas de salida primero.',
      ja: '【結論】大口投資や拙速な契約は見送り推奨。条件の裏取りと撤退ラインの確認を最優先に。',
      ru: 'Прямой ответ: Крупные вложения лучше поставить на паузу — перепроверьте скрытые риски и условия выхода.',
    },
  },
  love_confess: {
    auspicious: {
      zh: '【直答】情感信号偏向回应与亲近：可由衷、真诚地迈出这一步（邀约或表达心意），过度兜圈子反而错过好感窗口。',
      en: 'Direct answer: Warm receptivity shows—express your feelings plainly and sincerely instead of holding back.',
      fr: 'Réponse directe : Signal favorable — exprimez votre intérêt simplement et sincèrement plutôt que de douter.',
      de: 'Direkte Antwort: Offenes Herz gegenüber — zeig deine Gefühle ehrlich statt länger zu zögern.',
      es: 'Respuesta directa: Hay buena receptividad — expresa lo que sientes con sinceridad y sencillez.',
      ja: '【結論】相手の心も向きやすい好機。駆け引きより素直で温かな一言で歩み寄りを。',
      ru: 'Прямой ответ: Отклик благоприятен — скажите о своих чувствах искренне и прямо, не затягивая момент.',
    },
    balanced: {
      zh: '【直答】对方态度尚在观望试探：先从轻松具体的共同话题或一次自然见面切入，给彼此舒适台阶比逼问结果更有效。',
      en: 'Direct answer: Feelings are warming slowly—invite a relaxed shared activity rather than demanding an immediate label.',
      fr: 'Réponse directe : L’autre observe encore — proposez un moment simple à deux sans mettre la pression.',
      de: 'Direkte Antwort: Die Lage reift noch — lade locker zu einem Treffen ein statt sofort alles zu klären.',
      es: 'Respuesta directa: Aún se está midiendo el terreno — invita a un plan ligero sin presionar.',
      ja: '【結論】相手はまだ様子見の段階。結論を急がず、自然な会話や気軽な誘いで距離を縮めて。',
      ru: 'Прямой ответ: Симпатия ещё формируется — позовите на спокойную встречу без давления и ультиматумов.',
    },
    cautious: {
      zh: '【直答】对方心防或现实阻力较重，当下硬表白/强求复合易碰壁：先退半步照顾好自己状态，等情绪平复再看转机。',
      en: 'Direct answer: Guard is up right now—pressing for confession or reconciliation may backfire; give space first.',
      fr: 'Réponse directe : Résistance actuelle — n’insistez pas à chaud, laissez de l’air et prenez soin de vous.',
      de: 'Direkte Antwort: Momentan viel Gegenwind — dränge nicht auf eine Antwort, gib erst Raum.',
      es: 'Respuesta directa: Hay bloqueo ahora — forzar declaración o regreso puede alejar más; da espacio.',
      ja: '【結論】今は心の壁が厚く強引なアプローチは逆効果。まず一歩引いて自分の調子を整えましょう。',
      ru: 'Прямой ответ: Сейчас велико сопротивление — не давите с признанием или возвратом, дайте паузу и пространство.',
    },
  },
  marriage_family: {
    auspicious: {
      zh: '【直答】家宅与亲密关系和气生财：适合坦诚商议未来大事或聚首化解旧嫌，温和沟通一句胜过各自猜测。',
      en: 'Direct answer: Warm household harmony—good timing for joint family talks, commitments, or mending friction.',
      fr: 'Réponse directe : Harmonie familiale favorable — bon moment pour parler avenir ou apaiser un malentendu.',
      de: 'Direkte Antwort: Guter Familienzusammenhalt — günstige Zeit für gemeinsame Pläne und offene Gespräche.',
      es: 'Respuesta directa: Armonía en casa — buen momento para acuerdos familiares o reconciliación.',
      ja: '【結論】家庭内に穏やかな和気あり。将来の相談や家族の歩み寄りが実りやすい時です。',
      ru: 'Прямой ответ: В семье гармония — удачное время для совместных решений и тёплого разговора.',
    },
    balanced: {
      zh: '【直答】家事贵在「各自退一步、把话说到实处」：别翻旧账，聚焦眼下具体分工和彼此真实需求即可平顺过关。',
      en: 'Direct answer: Keep peace through clear practical agreements—focus on concrete needs rather than past arguments.',
      fr: 'Réponse directe : Privilégiez le dialogue concret sur l’organisation plutôt que les reproches passés.',
      de: 'Direkte Antwort: Klärt konkrete Aufgaben ruhig miteinander statt alte Vorwürfe aufzuwärmen.',
      es: 'Respuesta directa: Busca acuerdos claros y prácticos hoy sin reabrir discusiones pasadas.',
      ja: '【結論】感情論より現実的な役割分担が鍵。過去の蒸し返しを避けて具体的な相談を。',
      ru: 'Прямой ответ: Помогут конкретные бытовые договорённости — говорите о текущем без старых упрёков.',
    },
    cautious: {
      zh: '【直答】家人或伴侣间暗存误解与委屈：切忌意气用事下最后通牒，先冷却 24 小时再坐下倾听对方立场。',
      en: 'Direct answer: Tension runs high at home—avoid ultimatums today; cool off first and listen to their side.',
      fr: 'Réponse directe : Tension sensible — évitez les ultimatums aujourd’hui, laissez retomber la pression.',
      de: 'Direkte Antwort: Zu Hause schwelt Spannung — keine Ultimaten stellen, erst abkühlen und zuhören.',
      es: 'Respuesta directa: Hay tensión emocional — evita ultimátums hoy, enfría los ánimos y escucha primero.',
      ja: '【結論】身内の間で誤解が募りやすい時。感情的な決断や強い言葉は控え、一度冷静に。',
      ru: 'Прямой ответ: Дома накопилось напряжение — избегайте ультиматумов, сначала остыньте и выслушайте.',
    },
  },
  pregnancy_child: {
    auspicious: {
      zh: '【直答】生机欣欣、子嗣与母子康宁之兆：身心保持暖润舒畅并配合规律产检/调养，迎喜可期。',
      en: 'Direct answer: Vital, nurturing omen for family growth—keep rest gentle, stay nourished, and follow steady care.',
      fr: 'Réponse directe : Présage vital et serein — prenez soin de votre repos et suivez sereinement le suivi médical.',
      de: 'Direkte Antwort: Kraftvolles, behütetes Omen — achte auf Ruhe, Wärme und regelmäßige Vorsorge.',
      es: 'Respuesta directa: Augurio vital y sereno — cuida tu descanso y sigue controles tranquilos.',
      ja: '【結論】健やかな芽生えの吉兆。心身を温かく保ち、規則正しい休養とケアで良い巡りを。',
      ru: 'Прямой ответ: Благоприятный знак жизненной силы — берегите покой, тепло и регулярное наблюдение.',
    },
    balanced: {
      zh: '【直答】宜「顺其自然、重在调养作息」：减少焦虑对比，把睡眠、营养与定期检查做好即是最好护持。',
      en: 'Direct answer: Steady pacing helps most—let go of anxiety, protect sleep, and rely on medical guidance.',
      fr: 'Réponse directe : Avancez sereinement — réduisez le stress, protégez le sommeil et suivez vos soins.',
      de: 'Direkte Antwort: Gelassenheit hilft — Stress reduzieren, Schlaf schützen und ärztlichen Rat befolgen.',
      es: 'Respuesta directa: La calma es clave — baja la ansiedad, cuida el descanso y sigue orientación médica.',
      ja: '【結論】焦らず心身を整えることが最優先。睡眠と栄養を大切に、自然な流れに委ねて。',
      ru: 'Прямой ответ: Лучшая опора сейчас — спокойный ритм, хороший сон и следование рекомендациям врачей.',
    },
    cautious: {
      zh: '【直答】近期元气偏耗、不宜操劳过重：若在备孕/孕期请优先静养减压、按时就医排查，待体气充足再谋后动。',
      en: 'Direct answer: Energy is depleted right now—prioritize deep rest, lower strain, and consult your doctor early.',
      fr: 'Réponse directe : Fatigue présente — allégez la charge, reposez-vous et demandez un avis médical attentif.',
      de: 'Direkte Antwort: Die Kräfte sind erschöpft — Belastung reduzieren, ausruhen und ärztlich abklären.',
      es: 'Respuesta directa: Hay desgaste físico — prioriza reposo, baja el esfuerzo y consulta pronto al médico.',
      ja: '【結論】心身の疲れが溜まり気味です。無理や夜更かしを避け、まず養生と専門相談を。',
      ru: 'Прямой ответ: Организму нужен щадящий режим — снизьте нагрузки, больше отдыхайте и вовремя консультируйтесь с врачом.',
    },
  },
  health_sleep: {
    auspicious: {
      zh: '【直答】气血转旺、病厄渐退：作息放规律并适度散步晒阳，恢复速度会比预期更稳更快。',
      en: 'Direct answer: Recovery momentum is building—consistent sleep and gentle movement will speed your bounce-back.',
      fr: 'Réponse directe : Amélioration en vue — sommeil régulier et mouvement doux accélèrent votre rétablissement.',
      de: 'Direkte Antwort: Erholung greift — regelmäßiger Schlaf und leichte Bewegung stärken dich spürbar.',
      es: 'Respuesta directa: Viene mejoría — sueño regular y movimiento suave acelerarán tu recuperación.',
      ja: '【結論】回復に向かいやすい兆し。規則的な睡眠と軽い日光浴・散歩が回復を後押しします。',
      ru: 'Прямой ответ: Восстановление пойдёт уверенно — регулярный сон и лёгкое движение быстро вернут силы.',
    },
    balanced: {
      zh: '【直答】无大碍但需及时卸下熬夜与思虑：睡前一小时远离屏幕并清淡饮食，症状会在数日内逐步缓和。',
      en: 'Direct answer: Manageable if you cut late nights and mental overload—protect wind-down rest tonight.',
      fr: 'Réponse directe : Rien de grave si vous levez le pied — coupez les écrans tôt et reposez votre esprit.',
      de: 'Direkte Antwort: Gut beherrschbar mit mehr Pause — weniger Grübeln, früh abschalten und ausruhen.',
      es: 'Respuesta directa: Se estabiliza pronto si reduces desvelos y cargas mentales desde hoy.',
      ja: '【結論】大過はありませんが休養不足が原因かも。就寝前のスマホを控え、心身を休めて。',
      ru: 'Прямой ответ: Состояние выровняется, если убрать перегрузки и экран за час до сна.',
    },
    cautious: {
      zh: '【直答】身体已在亮红灯提醒「必须停下休息」：切忌硬扛或拖延，请尽早去正规医院明确检查并彻底歇息。',
      en: 'Direct answer: Your body is asking for immediate care—stop pushing through and book a proper medical check.',
      fr: 'Réponse directe : Votre corps tire la sonnette d’alarme — arrêtez de forcer et consultez un médecin sans tarder.',
      de: 'Direkte Antwort: Der Körper warnt deutlich — belaste dich nicht weiter und lass es ärztlich abklären.',
      es: 'Respuesta directa: Tu cuerpo pide freno urgente — no te fuerces y acude a revisión médica pronto.',
      ja: '【結論】無理が限界に近いサイン。自己判断で我慢せず、しっかり休んで早めに受診を。',
      ru: 'Прямой ответ: Тело подаёт сигнал остановиться — не терпите симптомы и вовремя обратитесь к врачу.',
    },
  },
  move_house: {
    auspicious: {
      zh: '【直答】迁居或置业得地利之助：留意采光通风与周边通勤实况，合意即可着手办理手续，安顿后运势渐朗。',
      en: 'Direct answer: Good omen for relocating or housing—if sunlight, ventilation, and commute feel right, proceed.',
      fr: 'Réponse directe : Bon présage immobilier — si lumière et trajet conviennent, vous pouvez engager la suite.',
      de: 'Direkte Antwort: Günstig für Umzug/Wohnen — wenn Licht, Luft und Weg stimmen, kannst du zugreifen.',
      es: 'Respuesta directa: Buen augurio para mudarte o comprar — si luz y ubicación convencen, avanza.',
      ja: '【結論】転居・住まいに良縁あり。日当たりと交通の便が良ければ契約へ進んで吉です。',
      ru: 'Прямой ответ: Переезд и жилищный вопрос благоприятны — если свет и транспорт подходят, можно оформлять.',
    },
    balanced: {
      zh: '【直答】房子/地段各有利弊，不宜当天冲动签定：多挑不同时段再看一次房并逐条核对物业与租约押金细节。',
      en: 'Direct answer: Mixed pros and cons—revisit the place at another hour of day and read every lease clause first.',
      fr: 'Réponse directe : Pour et contre équilibrés — revisitez à une autre heure et relisez chaque clause du bail.',
      de: 'Direkte Antwort: Vor- und Nachteile halten sich die Waage — zweimal besichtigen und Vertrag genau lesen.',
      es: 'Respuesta directa: Pros y contras parejos — visita a otra hora y revisa cada cláusula antes de firmar.',
      ja: '【結論】一長一短あり。時間帯を変えて再内見し、契約条件を細かく確認してから判断を。',
      ru: 'Прямой ответ: Есть плюсы и минусы — посмотрите жильё в другое время суток и проверьте все пункты договора.',
    },
    cautious: {
      zh: '【直答】所看居所或迁居时机尚有隐藏代价（噪音、合同陷阱或预算吃紧）：暂缓签约，继续多看备选更稳妥。',
      en: 'Direct answer: Hidden costs or noise/contract traps likely—pause signing and keep touring alternatives.',
      fr: 'Réponse directe : Risque caché (bruit, frais ou bail contraignant) — reportez la signature et comparez encore.',
      de: 'Direkte Antwort: Versteckte Mängel oder Kosten möglich — noch nicht unterschreiben, weiter suchen.',
      es: 'Respuesta directa: Posibles costos ocultos o inconvenientes — frena la firma y sigue comparando.',
      ja: '【結論】見落としがちな難点（騒音・費用・契約条件）に注意。即決は避け他物件も比較を。',
      ru: 'Прямой ответ: Вероятны скрытые издержки или шум — не спешите подписывать, сравните ещё варианты.',
    },
  },
  decision_choice: {
    auspicious: {
      zh: '【直答】所问之事整体利大于弊，可以选「主动去做」这一边：先拿 20% 成本迈出第一步，很快能验证正向反馈。',
      en: 'Direct answer: Yes—tilt toward action. Start with a low-risk first move and let concrete feedback confirm it.',
      fr: 'Réponse directe : Oui, penchez pour l’action — lancez un premier pas mesuré et observez le retour.',
      de: 'Direkte Antwort: Ja — neige zur Umsetzung. Starte mit einem kleinen Testschritt und prüfe das Feedback.',
      es: 'Respuesta directa: Sí, inclínate por actuar — da un primer paso medido y valida con hechos.',
      ja: '【結論】「動く・選ぶ」方向で吉。小さな負担でまず一歩踏み出せば手応えが見えてきます。',
      ru: 'Прямой ответ: Скорее да — выбирайте действие с небольшого пробного шага и смотрите на отклик.',
    },
    balanced: {
      zh: '【直答】当前两难的核心在于「关键信息还没问清」：别凭猜测二选一，用 48 小时补充事实/试探底线再拍板。',
      en: 'Direct answer: Wait on a final pick—one missing fact is tipping the balance; gather it within 48 hours first.',
      fr: 'Réponse directe : Trop tôt pour trancher — il manque une donnée clé ; clarifiez-la sous 48 h avant de choisir.',
      de: 'Direkte Antwort: Noch nicht festlegen — kläre zuerst die offene Schlüsselfrage innerhalb von 48 Stunden.',
      es: 'Respuesta directa: No elijas aún — aclara el dato que falta en 48 horas antes de decidir.',
      ja: '【結論】今はまだ判断材料が一つ不足。48時間以内に事実確認をしてから決めるのが確実です。',
      ru: 'Прямой ответ: Пока не хватает одного ключевого факта — проясните детали за 48 часов, затем решайте.',
    },
    cautious: {
      zh: '【直答】当下时机与条件尚不够成熟，答案倾向「暂缓 / 不急着选高风险一侧」：留住本钱与退路比急于表态更明智。',
      en: 'Direct answer: Not yet—lean toward pausing or keeping your current footing until conditions tighten in your favor.',
      fr: 'Réponse directe : Pas encore — privilégiez la retenue et préservez vos marges avant de vous engager.',
      de: 'Direkte Antwort: Eher abwarten — schütze deine Basis statt jetzt ein unnötiges Risiko einzugehen.',
      es: 'Respuesta directa: Mejor esperar — conserva tu base y no asumas el riesgo alto por ahora.',
      ja: '【結論】今は「待つ・見送る」が賢明。手元の資源を守り、条件が整うのを待ちましょう。',
      ru: 'Прямой ответ: Пока лучше воздержаться — сохраните ресурсы и не берите лишний риск раньше срока.',
    },
  },
  fortune: {
    auspicious: {
      zh: '【直答】近况气机清朗上扬：一直记挂想推进的事可趁势开启，顺手清理积压小事会更顺畅。',
      en: 'Direct answer: Clear upward momentum—advance the task you have been putting off and clear minor clutter.',
      fr: 'Réponse directe : Élan clair et positif — lancez ce que vous repoussiez et allégez les petites tâches.',
      de: 'Direkte Antwort: Klarer Aufwind — geh das aufgeschobene Vorhaben an und schaffe kleine Dinge vom Tisch.',
      es: 'Respuesta directa: Impulso claro y favorable — avanza en eso que venías postergando.',
      ja: '【結論】運気は澄み上向き。後回しにしていた用件に手を付けるとスムーズに動き出します。',
      ru: 'Прямой ответ: День и тренд идут вверх — беритесь за отложенное дело, попутно расчистив мелочи.',
    },
    balanced: {
      zh: '【直答】整体平稳无波澜：把精力收回当下最重要的一两件事上，按既定节奏稳稳完成就是好局面。',
      en: 'Direct answer: Calm, balanced stretch—focus on one or two priorities at your own steady pace.',
      fr: 'Réponse directe : Période stable — concentrez-vous sur l’essentiel à votre rythme régulier.',
      de: 'Direkte Antwort: Ruhige Phase — fokussiere dich gelassen auf ein bis zwei Hauptpunkte.',
      es: 'Respuesta directa: Etapa serena — enfócate en una o dos prioridades con paso constante.',
      ja: '【結論】大きな波のない安定運。目の前の一、二点に集中して着実に片付ければ十分です。',
      ru: 'Прямой ответ: Спокойный ровный период — держите фокус на 1–2 главных делах без суеты.',
    },
    cautious: {
      zh: '【直答】外环境杂音与耗神较多：今日宜守不宜攻，重要承诺延后再定，早点休息蓄养精神。',
      en: 'Direct answer: Guard your energy against distractions—play defense today, delay major promises, and rest early.',
      fr: 'Réponse directe : Journée de vigilance — protégez votre énergie, différez les grands engagements et reposez-vous.',
      de: 'Direkte Antwort: Schütze deine Kraft — heute eher bewahren als erzwingen und rechtzeitig pausieren.',
      es: 'Respuesta directa: Cuida tu energía hoy — evita grandes compromisos y descansa temprano.',
      ja: '【結論】周囲の雑音に振り回されやすい時。大きな約束は先送りし、守りと休養を優先に。',
      ru: 'Прямой ответ: Лучше режим сбережения сил — отложите крупные обещания и раньше отдохните.',
    },
  },
};

export function buildQuestionSpecificVerdict(params: {
  question: string;
  polarity: OmenPolarity;
  lang: LangCode;
  weather: WeatherSnapshot | null;
  cityName: string;
  system: 'pyromancy' | 'yarrow';
  basisDetail: Record<LangCode, string>;
  movingLine?: number;
}): { headline: string; rationale: string; actionTip: string; topic: DivinationTopic } {
  const topic = classifyQuestionTopic(params.question);
  const qShort = snippetQuestion(params.question, 26);
  const cityShort = params.cityName.split(',')[0] || params.cityName;

  if (topic === 'rain') {
    const temp = params.weather?.tempC !== null && params.weather?.tempC !== undefined ? `${Math.round(params.weather.tempC)}°C` : null;
    const prob = params.weather?.rainProb;
    const cond = params.weather?.conditionKey;
    const rainyNow = cond === 'rain' || cond === 'storm' || (prob !== null && prob !== undefined && prob >= 45);
    const maybeRain = !rainyNow && prob !== null && prob !== undefined && prob >= 20;

    const headlineMap: Record<LangCode, string> = params.weather
      ? rainyNow
        ? {
            zh: `【直答天气】就你问的「${qShort || '今日天气'}」：${cityShort}当前易有降雨（降水概率 ${prob ?? '偏高'}%${temp ? ` · ${temp}` : ''}），出门务必带伞。`,
            en: `Weather answer (${cityShort}): Rain is likely${prob !== null && prob !== undefined ? ` (${prob}% chance)` : ''}${temp ? ` at ${temp}` : ''}—carry an umbrella.`,
            fr: `Météo (${cityShort}) : Pluie probable (${prob ?? '--'} %${temp ? `, ${temp}` : ''}) — prenez un parapluie.`,
            de: `Wetter (${cityShort}): Regen wahrscheinlich (${prob ?? '--'} %${temp ? `, ${temp}` : ''}) — nimm einen Schirm mit.`,
            es: `Clima (${cityShort}): Lluvia probable (${prob ?? '--'} %${temp ? `, ${temp}` : ''}) — lleva paraguas.`,
            ja: `【天気直答（${cityShort}）】雨の可能性が高めです（降水確率 ${prob ?? '--'}%${temp ? `・${temp}` : ''}）。傘をお持ちください。`,
            ru: `Прогноз (${cityShort}): Вероятен дождь (${prob ?? '--'}%${temp ? `, ${temp}` : ''}) — возьмите зонт.`,
          }
        : maybeRain
          ? {
              zh: `【直答天气】就你问的「${qShort || '今日天气'}」：${cityShort}目前多云微阴（降水概率 ${prob}%${temp ? ` · ${temp}` : ''}），可能偶有阵雨，带把折叠伞更稳。`,
              en: `Weather answer (${cityShort}): Passing showers are possible (${prob}% chance${temp ? `, ${temp}` : ''})—a compact umbrella is wise.`,
              fr: `Météo (${cityShort}) : Averses possibles (${prob} %${temp ? `, ${temp}` : ''}) — gardez un petit parapluie.`,
              de: `Wetter (${cityShort}): Einzelne Schauer möglich (${prob} %${temp ? `, ${temp}` : ''}) — kleiner Schirm schadet nicht.`,
              es: `Clima (${cityShort}): Chubascos posibles (${prob} %${temp ? `, ${temp}` : ''}) — lleva paraguas ligero.`,
              ja: `【天気直答（${cityShort}）】にわか雨の余地あり（降水確率 ${prob}%${temp ? `・${temp}` : ''}）。折り畳み傘があると安心です。`,
              ru: `Прогноз (${cityShort}): Местами возможен дождь (${prob}%${temp ? `, ${temp}` : ''}) — компактный зонт не помешает.`,
            }
          : {
              zh: `【直答天气】就你问的「${qShort || '今日天气'}」：${cityShort}当前无需担心下雨（降水概率仅 ${prob ?? 0}%${temp ? ` · ${temp}` : ''}），大概率晴朗干燥。`,
              en: `Weather answer (${cityShort}): Unlikely to rain (${prob ?? 0}% chance${temp ? `, ${temp}` : ''})—no umbrella needed.`,
              fr: `Météo (${cityShort}) : Peu de risque de pluie (${prob ?? 0} %${temp ? `, ${temp}` : ''}) — pas besoin de parapluie.`,
              de: `Wetter (${cityShort}): Kaum Regenrisiko (${prob ?? 0} %${temp ? `, ${temp}` : ''}) — kein Schirm nötig.`,
              es: `Clima (${cityShort}): Poca probabilidad de lluvia (${prob ?? 0} %${temp ? `, ${temp}` : ''}) — no hace falta paraguas.`,
              ja: `【天気直答（${cityShort}）】雨の心配はほぼありません（降水確率 ${prob ?? 0}%${temp ? `・${temp}` : ''}）。傘は不要です。`,
              ru: `Прогноз (${cityShort}): Дождь маловероятен (${prob ?? 0}%${temp ? `, ${temp}` : ''}) — зонт не понадобится.`,
            }
      : {
          zh: `【直答天气】暂未连线「${cityShort}」实时气象接口；若按本次卦兆倾向来看，出门前建议先瞄一眼窗外云层并备好轻便防雨。`,
          en: `Live weather feed for ${cityShort} is offline right now—check outside skies directly before stepping out.`,
          fr: `La météo en direct pour ${cityShort} est hors ligne — vérifiez le ciel avant de sortir.`,
          de: `Live-Wetter für ${cityShort} ist offline — prüfe kurz den Himmel vor der Tür.`,
          es: `El clima en vivo de ${cityShort} está sin conexión — observa el cielo antes de salir.`,
          ja: `「${cityShort}」の気象データがオフラインのため、外出前に実際の空模様をご確認ください。`,
          ru: `Онлайн-сводка для г. ${cityShort} недоступна — взгляните на небо перед выходом.`,
        };

    return {
      topic,
      headline: headlineMap[params.lang],
      rationale: params.basisDetail[params.lang],
      actionTip: DIRECT_ANSWERS.travel[params.polarity][params.lang],
    };
  }

  const lineNote = params.movingLine && LINE_TIER_NOTE[params.movingLine] ? LINE_TIER_NOTE[params.movingLine][params.lang] : '';
  const leadQuote: Record<LangCode, string> = qShort
    ? {
        zh: `针对你所问「${qShort}」——`,
        en: `For "${qShort}" — `,
        fr: `Pour « ${qShort} » — `,
        de: `Zu „${qShort}“ — `,
        es: `Sobre «${qShort}» — `,
        ja: `ご質問「${qShort}」について——`,
        ru: `По вопросу «${qShort}» — `,
      }
    : { zh: '', en: '', fr: '', de: '', es: '', ja: '', ru: '' };

  const baseAnswer = DIRECT_ANSWERS[topic][params.polarity][params.lang];
  return {
    topic,
    headline: `${leadQuote[params.lang]}${baseAnswer}`,
    rationale: lineNote ? `${params.basisDetail[params.lang]} · ${lineNote}` : params.basisDetail[params.lang],
    actionTip: baseAnswer,
  };
}
