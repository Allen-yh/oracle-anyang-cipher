import { SEMANTIC_CONCEPTS, YINXU_SITES } from '../data/semanticHub';
import { LangCode, OracleGlyph } from '../types/oracle';

export interface StandardGlyphEntry {
  char: string;
  gloss: Record<LangCode, string>;
  etymology: Record<LangCode, string>;
  siteZh: string;
  siteEn: string;
  era: string;
  pinyin?: string;
  unicode?: string;
  note?: string;
  glyph?: OracleGlyph | null;
}

type LangMap = Record<LangCode, string>;
type BaseLangMap = Omit<LangMap, 'ru'>;

const g = (zh: string, en: string, fr: string, de: string, es: string, ja: string): BaseLangMap => ({
  zh,
  en,
  fr,
  de,
  es,
  ja,
});

// Authoritative standard glosses & paleographic etymologies complementing SEMANTIC_CONCEPTS
const EXTRA_GLOSSES: Record<
  string,
  { gloss: BaseLangMap; etymology: BaseLangMap; site?: keyof typeof YINXU_SITES }
> = {
  亡: {
    gloss: g('亡 · 没有 / 无（商代常用作“无灾无祸”）', 'Wu / Wang · Not / None (No Calamity)', 'Aucun / Sans malheur', 'Kein / Ohne Unheil', 'Sin / Ausencia de mal', '無・亡（災いなし）'),
    etymology: g(
      '象刀锋掩藏或人入幽隐之形；甲骨卜辞十之八九连用为「亡禍」「亡疾」，意为“没有灾祸”。',
      'Depicts a blade or figure hidden away; in Shang divination it almost always forms "亡禍" (No Calamity).',
      'Représente une lame ou silhouette cachée ; utilisé dans les os pour dire « sans malheur ».',
      'Zeigt eine verborgene Klinge; in Orakelknochen fast immer „亡禍“ (kein Unheil).',
      'Representa un filo oculto; en los huesos Shang casi siempre significa «sin calamidad».',
      '刃や人が隠れる姿から「無い」の意となり、卜辞では「亡禍（災いなし）」として多用されます。'
    ),
  },
  禍: {
    gloss: g('禍 · 灾祸 / 祸患', 'Calamity / Misfortune', 'Malheur / Calamité', 'Unheil / Missgeschick', 'Calamidad / Desgracia', '禍・災い'),
    etymology: g(
      '作卜兆或裂骨之形（另从示/咼），在卜辞中多与「亡」连文祈福避凶。',
      'Depicts bone-crack omens paired with misfortune; paired with 亡 to pray for protection.',
      'Figure les fêlures augurales liées au danger, conjuré par « 亡禍 ».',
      'Zeigt Risse des Orakelknochens im Zusammenhang mit drohendem Schaden.',
      'Muestra grietas oraculares asociadas a daño, conjuradas con «亡禍».',
      '亀甲の割れ目から災いを示し、「亡禍」の形で無事を祈る言葉に刻まれました。'
    ),
  },
  休: {
    gloss: g('休 · 歇息 / 庇荫吉祥', 'Rest / Shelter & Blessing', 'Repos / Réconfort', 'Ruhe / Schutz unter dem Baum', 'Descanso / Amparo', '休・木陰での安らぎ'),
    etymology: g(
      '左「人」右「木」，直观描绘一人静静靠在大树阴凉下歇息，亦引申为嘉美、休止劳碌。',
      'A person leaning peacefully beside a lush tree—literally taking shade and rest.',
      'Une silhouette humaine appuyée contre un grand arbre pour reprendre souffle.',
      'Ein Mensch, der sich im Schatten an einen großen Baum lehnt — das Urbild von Ruhe.',
      'Una persona recostada serenamente bajo un gran árbol para descansar.',
      '人と木を組み合わせ、人が大木の下に寄り添って息を整える姿をそのまま描いた会意字です。'
    ),
  },
  寧: {
    gloss: g('寧 · 安宁 / 心归稳妥', 'Tranquility / Inner Peace', 'Sérénité / Paix du foyer', 'Gelassenheit / Innerer Frieden', 'Serenidad / Paz interior', '寧・安らかで穏やか'),
    etymology: g(
      '象屋檐之下既有心也有器皿供奉安放，本义为室内安稳无忧、心神沉静。',
      'Shows a heart and vessel resting safely beneath a roof—calm, settled ease.',
      'Un cœur et un vase abrités sous un toit : la quiétude du foyer.',
      'Herz und Gefäß wohlbehalten unter einem Dach — geordnete innere Ruhe.',
      'Corazón y vasija resguardados bajo un techo: calma y sosiego.',
      '屋根の下に心と器が落ち着く姿を描き、心穏やかに安らぐことを表します。'
    ),
  },
  受: {
    gloss: g('受 · 承接 / 获赐', 'Receive / Accept Blessing', 'Recevoir / Accueillir', 'Empfangen / Annehmen', 'Recibir / Acoger', '受・授かり受け取る'),
    etymology: g(
      '上下两只手一递一接中间的舟形器物，象“手手相传、欣然承接”。',
      'Two hands—upper handing down, lower receiving a vessel between them.',
      'Deux mains se transmettant un objet : accepter un don.',
      'Zwei Hände reichen ein Gefäß weiter — Geben und Annehmen.',
      'Dos manos entregando y recibiendo un objeto entre sí.',
      '上下二つの手で器を差し出し受け取る姿から、福や思いを確かに受け止める意味になります。'
    ),
  },
  永: {
    gloss: g('永 · 长久 / 绵延流长', 'Eternal / Long-Flowing', 'Éternel / Durable', 'Ewig / Lang anhaltend', 'Eterno / Duradero', '永・長く続く流れ'),
    etymology: g(
      '象人在大河长流中游泳之姿，后借水流不绝意象表示长远、绵延与平安。',
      'A person swimming in a winding river—symbolizing long, unbroken continuity.',
      'Une silhouette nageant dans un long fleuve sinueux — image de durée.',
      'Ein Schwimmer in einem langen Flusslauf — Sinnbild langer Dauer.',
      'Una figura nadando en un largo río caudaloso: símbolo de permanencia.',
      '長い川の流れの中を人が泳ぐ姿を描き、川の途切れなさから「末永い」を表しました。'
    ),
  },
  君: {
    gloss: g('君 · 君主 / 主事长官', 'Ruler / Senior Leader', 'Seigneur / Dirigeant', 'Herrscher / Vorgesetzter', 'Soberano / Líder', '君・統べる人／上司'),
    etymology: g(
      '「尹」（手执权杖）加「口」（发号施令），意为执掌权柄并口传政令的主管之人。',
      'Combines a hand holding a scepter (尹) with a mouth (口) issuing commands.',
      'Réunit la main tenant le sceptre (尹) et la bouche (口) qui ordonne.',
      'Hand mit Stab (尹) und sprechender Mund (口) — wer Weisungen erteilt.',
      'Une la mano con cetro (尹) y la boca (口) que dicta órdenes.',
      '杖を執る手「尹」と命令を下す「口」から、集団を率い指示を出す人物を表します。'
    ),
  },
  尹: {
    gloss: g('尹 · 执政官长 / 主持事务者', 'Chancellor / Administrator', 'Intendant / Responsable', 'Verwalter / Leiter', 'Magistrado / Jefe', '尹・政を執る長官'),
    etymology: g(
      '象手握礼杖或笔管之形，商代伊尹及王廷百官皆以此表管理、治理之职。',
      'A hand grasping a baton of office—denoting Shang ministers and supervisors.',
      'Une main tenant un bâton de fonction — figure des ministres Shang.',
      'Eine Hand hält einen Amtsstab — Zeichen für Würdenträger.',
      'Una mano empuñando un bastón de mando para ministros y jefes.',
      '権威の杖を握る手の象形で、商代の重臣や組織をまとめる責任者を指しました。'
    ),
  },
  官: {
    gloss: g('官 · 官署 / 职守', 'Official / Office', 'Officier / Fonction', 'Amt / Beamter', 'Oficial / Cargo', '官・役所／公の務め'),
    etymology: g(
      '屋檐「宀」下设旗旌或聚众治事，指王廷供职之处及在职人员。',
      'A bannered hall under a roof where royal officials convened to govern.',
      'Un pavillon administratif sous un toit où exercent les dignitaires.',
      'Ein überdachtes Amtshaus für königliche Beamte.',
      'Recinto techado con estandarte donde trabajaban los funcionarios.',
      '屋根「宀」の下に旗や公の印を掲げた姿で、公職に就き務めを果たす場を意味します。'
    ),
  },
  臣: {
    gloss: g('臣 · 侍从 / 垂首承压之人', 'Retainer / Humble Subject', 'Serviteur / Subordonné', 'Gefolgsmann / Untergebener', 'Súbdito / Subordinado', '臣・仕える者'),
    etymology: g(
      '画一只竖立的顺从之眼（人俯首时眼目竖立），表现低头聆听、承受使命的姿态。',
      'Draws a vertical downcast eye—representing someone bowing humbly to listen.',
      'Un œil dessiné à la verticale évoquant un regard baissé avec respect.',
      'Ein senkrecht gezeichnetes Auge — Sinnbild für einen gesenkten Blick.',
      'Un ojo vertical que simboliza la mirada inclinada de quien escucha.',
      '頭を垂れたときの縦向きの目を描き、謹んで耳を傾け支える立場を表しています。'
    ),
  },
  噪: {
    gloss: g('噪 · 喧哗 / 厉声吵闹', 'Clamor / Loud Shouting', 'Vacarme / Cris', 'Geschrei / Lärm', 'Clamor / Alboroto', '噪・騒がしく叱る声'),
    etymology: g(
      '树上众鸟与多「口」齐鸣之象，在现代日记中引申为斥责、喧嚣或吵闹声浪。',
      'Three mouths atop a tree like chattering birds—loud noise or harsh scolding.',
      'Plusieurs bouches perchées sur un arbre évoquant cris et réprimandes.',
      'Mehrere Münder auf einem Baum — lautes Geschrei oder heftiger Tadel.',
      'Múltiples bocas sobre un árbol simbolizando gritos o bullicio.',
      '木の上で多くの「口」が鳴き騒ぐ姿から、激しい喧騒や叱責の声を象っています。'
    ),
  },
  訊: {
    gloss: g('訊 · 诘问 / 责询', 'Questioning / Reprimand', 'Interrogatoire / Reproche', 'Verhör / Tadel', 'Interrogatorio / Reproche', '訊・厳しく問いただす'),
    etymology: g(
      '象一人跪坐被讯问或言辞责成之形，对应指责、盘问或批评。',
      'Depicts a kneeling figure addressed firmly with spoken questions or critique.',
      'Figure agenouillée face à une parole incisive ou une question pressante.',
      'Eine kniende Gestalt im strengen Gespräch — Befragung oder Kritik.',
      'Figura arrodillada ante preguntas apremiantes o reproche.',
      'ひざまずく人に厳しく問いかけを行う姿から、問責や批評の意味を表します。'
    ),
  },
  言: {
    gloss: g('言 · 言语 / 陈说', 'Speech / Words', 'Parole / Dire', 'Wort / Rede', 'Palabra / Habla', '言・ことば／語る'),
    etymology: g(
      '下部为张开的「口」，上方辛形表示声气自口而出，发为言语言辞。',
      'A mouth below with resonant strokes rising upward as spoken words.',
      'Une bouche surmontée de traits figurant le souffle de la parole.',
      'Ein Mund unten, darüber emporsteigende Linien für gesprochene Worte.',
      'Una boca inferior con trazos ascendentes de voz y palabra.',
      '下の「口」から上へ言葉の息が立ち昇る姿を描き、発言や会話そのものを表します。'
    ),
  },
  嘉: {
    gloss: g('嘉 · 美好 / 赞许嘉奖', 'Praiseworthy / Auspicious', 'Louable / Heureux', 'Lobenswert / Glückverheißend', 'Elogiable / Dichoso', '嘉・めでたく褒め称える'),
    etymology: g(
      '上为击鼓欢庆「壴」，下加张口欢笑「加」，古人用来称美喜事、功勋与奖赏。',
      'A ceremonial drum above cheerful mouths—ancient praise for great deeds.',
      'Un tambour festif surplombant une bouche joyeuse — signe d’éloge.',
      'Eine Festtrommel über fröhlichem Mund — Lob und Anerkennung.',
      'Tambor festivo sobre boca alegre: símbolo de elogio y dicha.',
      '祝い太鼓「壴」に喜びの声が加わり、優れた行いを讃え祝う意味を表します。'
    ),
  },
  貝: {
    gloss: g('貝 · 海贝货币 / 珍宝财富', 'Cowrie Shell / Wealth', 'Cauri / Richesse', 'Kaurimuschel / Reichtum', 'Concha cauri / Riqueza', '貝・宝貝／富と報酬'),
    etymology: g(
      '忠实勾勒海贝卵圆形纹路；殷商时期海贝是最珍贵的通用货币与赏赐物。',
      'Outlined directly after a cowrie shell, the prized currency and reward of the Shang.',
      'Représente une coquille de cauri, monnaie précieuse de l’époque Shang.',
      'Umriss einer Kaurimuschel — das geschätzte Zahlungsmittel der Shang-Zeit.',
      'Contorno de una concha cauri, moneda valiosa y recompensa en época Shang.',
      '南海から運ばれた宝貝の丸みと筋目を描き、商代の貨幣や俸禄・報酬を表しました。'
    ),
  },
  困: {
    gloss: g('困 · 困倦 / 窘迫疲乏', 'Weary / Hemmed In', 'Las / Épuisé', 'Erschöpft / Bedrängt', 'Fatigado / Acorralado', '困・疲れ果てる／行き詰まり'),
    etymology: g(
      '四周院墙围住一株树木（一说门槛受阻），象征精力受束缚、疲劳或处境窘困。',
      'A tree enclosed within walls—capturing fatigue, exhaustion, or constraint.',
      'Un arbre enfermé dans un enclos — image d’épuisement ou de blocage.',
      'Ein Baum in engen Mauern — Bild für Erschöpfung und Enge.',
      'Un árbol cercado entre muros: expresa cansancio o agobio.',
      '四方を壁に囲まれた木の姿から、伸びやかさを欠く疲れや苦境を表しています。'
    ),
  },
  宿: {
    gloss: g('宿 · 安歇 / 夜间入眠', 'Lodge / Night Rest', 'Loger / Sommeil nocturne', 'Nächtigen / Schlaf', 'Alojarse / Descanso nocturno', '宿・屋根の下で眠る'),
    etymology: g(
      '屋顶「宀」下一个人静静躺在草席「百/席」上，是商代描绘安睡过夜的本字。',
      'A person lying upon a woven mat beneath a quiet roof—the root glyph for sleeping.',
      'Une silhouette allongée sur une natte sous un toit : passer la nuit.',
      'Ein Mensch auf einer Matte unter einem Dach — das Urzeichen für Schlaf.',
      'Persona recostada sobre una estera bajo un techo: dormir tranquilo.',
      '屋根の下で敷物に横たわる人の姿そのままに、夜を明かし眠ることを表します。'
    ),
  },
  工: {
    gloss: g('工 · 器作 / 劳动事务', 'Craft / Labor & Work', 'Artisanat / Travail', 'Handwerk / Arbeit', 'Oficio / Trabajo', '工・ものづくり／仕事'),
    etymology: g(
      '象工匠使用的规矩曲尺或夯土器之形，专指百工技艺、劳动与日常工作。',
      'Resembles an artisan’s carpenter square or tamping tool—representing labor and work.',
      'Évoque l’équerre de l’artisan — symbole de métier et de travail.',
      'Ähnelt dem Winkelmaß eines Handwerkers — Arbeit und Kunstfertigkeit.',
      'Reproduce la escuadra del artesano: símbolo de oficio y trabajo.',
      '大工道具の定規や道具の形を描き、手仕事や日々の勤労・仕事を意味します。'
    ),
  },
  會: {
    gloss: g('會 · 相聚 / 汇合议事', 'Gather / Meeting', 'Se réunir / Assemblée', 'Zusammenkunft / Treffen', 'Reunirse / Encuentro', '會・一堂に集う'),
    etymology: g(
      '上覆器盖、中盛米食、下生蒸气之形，引申为众人合拢会面、相聚议事。',
      'A lidded steaming vessel bringing grains together—extended to gatherings and meetings.',
      'Vase à couvercle réunissant les aliments, symbole d’assemblée.',
      'Deckelgefäß, das Speisen vereint — übertragen auf Zusammenkunft.',
      'Vasija tapada que reúne granos: símbolo de reunión y encuentro.',
      '蓋つきの蒸し器の形から、ばらばらなものが一つに寄り集まる「集まり・会議」を指します。'
    ),
  },
  告: {
    gloss: g('告 · 禀告 / 传讯告知', 'Report / Inform', 'Annoncer / Raconter', 'Melden / Berichten', 'Informar / Comunicar', '告・神や人に知らせる'),
    etymology: g(
      '牛首与「口」相合，原指祭祀杀牲向先祖祷告，后泛指传递消息与汇报。',
      'Ox horn paired with a mouth—originally a ritual report to ancestors, now telling news.',
      'Une corne de bœuf et une bouche : annonce solennelle et message.',
      'Rinderhorn über einem Mund — ursprünglich rituelle Meldung an die Ahnen.',
      'Cuerno de buey sobre boca: anuncio ritual y comunicación.',
      '生け贄の牛と「口」を合わせ、祖霊に報告する儀礼から「伝える・報告する」の意味になりました。'
    ),
  },
  聽: {
    gloss: g('聽 · 倾听 / 顺从察纳', 'Listen / Attentive Ear', 'Écouter / Prêter l’oreille', 'Zuhören / Lauschen', 'Escuchar / Atender', '聽・耳を澄ませて聴く'),
    etymology: g(
      '以巨大「耳」为主体配「口/壬」，表现凝神侧耳细听他人声音之象。',
      'Prominent ear listening closely to speech—pure attentiveness.',
      'Une grande oreille attentive tournée vers la parole.',
      'Ein großes, aufmerksam lauschendes Ohr.',
      'Una oreja prominente atenta a la palabra ajena.',
      '大きな「耳」を中心に据え、相手の声や気配を逃さず聞き取る姿を描いています。'
    ),
  },
  怨: {
    gloss: g('怨 · 委屈 / 郁结怅然', 'Resentment / Feeling Wronged', 'Chagrin / Rancœur', 'Kränkung / Groll', 'Agravio / Pena contenida', '怨・胸のうちのわだかまり'),
    etymology: g(
      '「夗」（卧人转身郁结）与「心」相合，描绘内心辗转难平的委屈感。',
      'A turning figure over a heart—capturing restlessness and hurt feelings.',
      'Un corps qui se retourne au-dessus du cœur : contrariété intime.',
      'Sich wendende Figur über dem Herzen — innere Kränkung.',
      'Figura que se revuelve sobre el corazón: aflicción o agravio.',
      '身をよじる姿と「心」から、思いが晴れず胸につかえる切なさや不平を表します。'
    ),
  },
  哭: {
    gloss: g('哭 · 悲泣 / 放声落泪', 'Weep / Sorrow', 'Pleurer / Tristesse', 'Weinen / Kummer', 'Llorar / Tristeza', '哭・声を上げて泣く'),
    etymology: g(
      '双「口」高张、下配「犬/人」仰首悲号（本义为丧祭哀号），今作哭泣、伤心意象。',
      'Two open mouths crying aloud in grief—Shang expression for deep sorrow.',
      'Deux bouches gémissantes figurant la plainte et les larmes.',
      'Zwei klagende Münder — tiefster Ausdruck von Kummer und Tränen.',
      'Dos bocas clamando en llanto: expresión arcaica de pena profunda.',
      '二つの大きな「口」を開いて悲しみを吐き出す姿から、泣き悲しむ意を表します。'
    ),
  },
  畏: {
    gloss: g('畏 · 敬畏 / 惊惧谨慎', 'Awe / Fear & Caution', 'Crainte / Respect mêlé d’effroi', 'Ehrfurcht / Furcht', 'Asombro / Temor', '畏・恐れかしこまる'),
    etymology: g(
      '象鬼魅戴假面持杖之形，带给人震慑与小心翼翼的敬畏心理。',
      'A masked spirit figure with a staff—arousing awe, caution, or fear.',
      'Silhouette masquée inspirant crainte et prudence.',
      'Maskierte Gestalt mit Stab — löst Scheu und Ehrfurcht aus.',
      'Figura enmascarada con vara que infunde temor o respeto.',
      '仮面をつけた霊的な姿が杖を執る様子で、思わず身をすくめる恐れや敬畏を描きます。'
    ),
  },
  好: {
    gloss: g('好 · 喜爱 / 美好相依', 'Fond / Good & Affection', 'Aimer / Tendresse', 'Mögen / Zuneigung', 'Querer / Bondad', '好・愛おしく麗しい'),
    etymology: g(
      '「女」温柔怀抱或相伴「子」，自古便是母子相依、喜爱与美好的象征。',
      'Woman (女) embracing Child (子)—the earliest emblem of love and goodness.',
      'Une femme (女) près d’un enfant (子) : source originelle de tendresse.',
      'Frau (女) und Kind (子) vereint — Sinnbild für Liebe und Güte.',
      'Mujer (女) junto a niño (子): el símbolo primigenio de afecto.',
      '母（女）と幼子（子）が寄り添う姿を描き、古来より深い愛情や「好ましい」を意味します。'
    ),
  },
  疾: {
    gloss: g('疾 · 病痛 / 抱恙不适', 'Illness / Ailment', 'Maladie / Douleur', 'Krankheit / Leiden', 'Enfermedad / Dolencia', '疾・やまい／不調'),
    etymology: g(
      '一个人中「矢」或躺在病榻「疒」流汗，是甲骨文中占卜健康最常见的本字。',
      'A person pierced by an arrow or lying in bed—the core oracle glyph for sickness.',
      'Personne allongée ou touchée par une flèche : le mot Shang pour maladie.',
      'Ein Mensch von einem Pfeil getroffen oder liegend — Krankheit.',
      'Persona alcanzada o acostada en lecho: el signo Shang de enfermedad.',
      '矢を受けて横たわる人や病床の姿を描き、殷代の占いで健康を問う際に頻出した文字です。'
    ),
  },
  牛: {
    gloss: g('牛 · 耕牛 / 牺牲重器', 'Ox / Cattle', 'Bœuf / Taureau', 'Rind / Ochse', 'Buey / Toro', '牛・ウシ（正面顔）'),
    etymology: g(
      '简练几笔勾出双角弯弯的正面牛头，生动传神。',
      'Minimalist front-view ox head crowned by twin curved horns.',
      'Tête de bœuf stylisée vue de face avec deux cornes courbes.',
      'Stilisierter Rinderkopf mit geschwungenen Hörnern in Frontalansicht.',
      'Cabeza frontal de buey coronada por dos cuernos curvos.',
      '大きく湾曲した二本の角を持つ牛の正面顔を、わずかな線で鮮やかに切り取っています。'
    ),
  },
  羊: {
    gloss: g('羊 · 绵羊 / 祥瑞之兆', 'Sheep / Auspicious Symbol', 'Mouton / Bon augure', 'Schaf / Gutes Zeichen', 'Oveja / Buen augurio', '羊・ヒツジ（祥の象徴）'),
    etymology: g(
      '正面绘出下垂羊耳与双盘角，“美”“善”“祥”皆由此字生发。',
      'Front portrait of a horned sheep—ancestor of 美 (beauty) and 祥 (auspiciousness).',
      'Tête de bélier de face ; racine des caractères de beauté et de bonheur.',
      'Frontalansicht eines Widders — Ursprung von „美“ (schön) und „祥“ (glücklich).',
      'Rostro frontal de carnero, raíz de belleza y buenos augurios.',
      '角と耳の対称的な羊の顔を描き、「美」や「祥（吉兆）」の元になった縁起の良い字です。'
    ),
  },
  望: {
    gloss: g('望 · 眺望 / 远瞻祈盼', 'Gaze Afar / Hope', 'Contempler au loin', 'In die Ferne blicken', 'Contemplar / Esperanza', '望・遠くを見渡す'),
    etymology: g(
      '一人伫立高处（壬）举首睁大双眼（臣/目）仰望月夜远景。',
      'A figure standing tall with wide-opened eye gazing across the horizon.',
      'Silhouette debout l’œil grand ouvert contemplant l’horizon nocturne.',
      'Aufrechte Gestalt, die mit weit offenem Auge in die Ferne schaut.',
      'Figura erguida contemplando el horizonte con ojo atento.',
      '台の上に立つ人が目を大きく見開いて、遠くの月や景色を望み見る姿を表します。'
    ),
  },
  冬: {
    gloss: g('冬 · 寒冬 / 终结冰雪之象', 'Winter / Frost & Snow', 'Hiver / Neige et gel', 'Winter / Frost und Schnee', 'Invierno / Nieve', '冬・季節の終わり／雪景色'),
    etymology: g(
      '两头打结的绳索，寓意一年农事终结、寒冬降临，在本平台常配合「冰」作霜雪意象。',
      'A knotted cord marking the year’s end and winter frost.',
      'Corde nouée aux deux bouts marquant la fin d’année et les neiges d’hiver.',
      'Beidseitig geknotete Schnur — Jahresende, Kälte und Winter.',
      'Cuerda anudada en sus extremos que señala el final del año y el frío invernal.',
      '糸の両端を結び止めた象形で、一年の区切りと厳しい冬・雪の季節を示します。'
    ),
  },
  冰: {
    gloss: g('冰 · 冰雪 / 清冽寒凉', 'Ice / Cold & Chill', 'Glace / Froid', 'Eis / Kälte', 'Hielo / Frío', '冰・氷と冷気'),
    etymology: g(
      '两点如水面凝结出的锐利冰棱（「仌」），表现寒冷、霜雪与冷静。',
      'Sharp twin crystals (仌) forming on water—ice, frost, and crisp cold.',
      'Cristaux jumeaux formés sur l’eau — glace et fraîcheur hivernale.',
      'Zwei scharfe Eiskristalle (仌) — Frost, Kälte und Klarheit.',
      'Dos cristales afilados sobre el agua: hielo y aire frío.',
      '水面に張る氷の結晶が重なる姿（仌）を描き、寒さや澄んだ冷たさを表します。'
    ),
  },
  泉: {
    gloss: g('泉 · 山泉 / 潺潺清流', 'Spring / Clear Stream', 'Source / Ruisseau clair', 'Quelle / Klarer Bach', 'Manantial / Arroyo claro', '泉・湧き出る清らかな水'),
    etymology: g(
      '岩壁石穴口中潺潺涌出蜿蜒水波，是极富画面感的山水真迹。',
      'Water ripples flowing softly out of a rocky cavern opening.',
      'Filet d’eau pure jaillissant d’une cavité rocheuse.',
      'Klares Wasser, das aus einer Felsöffnung hervorsprudelt.',
      'Agua brotando suavemente desde una grieta de roca.',
      '岩穴の口から清らかな水が波紋を描きながら湧き出る様子をそのまま写した象形文字です。'
    ),
  },
  河: {
    gloss: g('河 · 黄河 / 大川长流', 'Yellow River / Great River', 'Fleuve / Rivière', 'Fluss / Strom', 'Río / Gran corriente', '河・大河の流れ'),
    etymology: g(
      '左「水」右「可」（声符兼曲流之形），商代甲骨文中专指滔滔东流的“大河（黄河）”。',
      'Water beside a winding bend—in Shang bones, specifically the mighty Yellow River.',
      'Eau et méandre : dans les os Shang, désigne le grand Fleuve Jaune.',
      'Wasser am Bogen — in Shang-Texten der große Gelbe Fluss.',
      'Agua junto a meandro: nombre Shang del gran Río Amarillo.',
      '水と曲がりくねる流れの符号を合わせ、甲骨文では主に偉大な黄河（大河）を指しました。'
    ),
  },
  飛: {
    gloss: g('飛 · 展翅飞翔', 'Fly / Soaring Wings', 'Voler / Envol', 'Fliegen / Schwingen', 'Volar / Alzar el vuelo', '飛・翼を広げて飛ぶ'),
    etymology: g(
      '勾勒大鸟振开双翼、尾羽舒展腾空而起之姿。',
      'Captures a bird spreading wide wings and rising skyward.',
      'Oiseau déployant ses grandes ailes pour s’élancer dans les airs.',
      'Vogel, der seine Schwingen weit ausbreitet und aufsteigt.',
      'Ave desplegando sus alas para elevarse hacia el cielo.',
      '鳥が左右の大きな翼をいっぱいに広げて空へ舞い上がる瞬間を切り取った象形文字です。'
    ),
  },
  燕: {
    gloss: g('燕 · 飞燕 / 春信归巢', 'Swallow / Messenger of Spring', 'Hirondelle', 'Schwalbe', 'Golondrina', '燕・ツバメ'),
    etymology: g(
      '精准画出燕口、圆胸、展翅与最标志性的剪刀形分叉尾羽。',
      'Crisp silhouette with swallow beak, wings, and unmistakable forked tail.',
      'Silhouette fine dotée de la queue fourchue caractéristique.',
      'Klare Silhouette mit gegabeltem Schwalbenschwanz.',
      'Silueta definida con su clásica cola ahorquillada.',
      '尖ったくちばし、翼、そして特徴的な二股の尾羽まで美しく描いたツバメの象形です。'
    ),
  },
  車: {
    gloss: g('車 · 马车 / 现代交通意象', 'Chariot / Vehicle & Transit', 'Char / Transport', 'Wagen / Fahrzeug', 'Carro / Transporte', '車・二輪の馬車／乗り物'),
    etymology: g(
      '俯视画出车舆、横轴、双轮及前方双马挽具（殷墟车马坑考古实证一模一样！）。',
      'Top-down blueprint of carriage box, axle, twin wheels, and yoke—matching Yinxu chariot pits!',
      'Vue de dessus d’un char à deux roues, identique aux fouilles de Yinxu.',
      'Draufsicht eines zweirädrigen Streitwagens — exakt wie in den Yinxu-Gruben!',
      'Vista superior de carro con eje y dos ruedas, idéntico a los carros de Yinxu.',
      '車軸と左右の車輪、馬をつなぐ軛を真上から描いた図で、殷墟出土の馬車そのものです。'
    ),
  },
  森: {
    gloss: g('森 · 森林 / 郁郁葱葱', 'Dense Forest / Lush Woods', 'Forêt dense', 'Dichter Wald', 'Bosque frondoso', '森・深い森林'),
    etymology: g(
      '三「木」相叠，以“三”表众多，形容林木深密茂盛之景。',
      'Three trees stacked in depth—visualizing a lush, endless forest.',
      'Trois arbres groupés pour exprimer la profondeur de la forêt.',
      'Drei Bäume übereinander — Sinnbild eines dichten Waldes.',
      'Tres árboles reunidos para representar un bosque espeso.',
      '三本の「木」を重ねることで、木々が深く生い茂る豊かな森の様子を表現しています。'
    ),
  },
  華: {
    gloss: g('華 · 花朵 / 芳华盛放', 'Blossom / Flourish', 'Fleur / Épanouissement', 'Blüte / Pracht', 'Flor / Esplendor', '華・咲き誇る花'),
    etymology: g(
      '如花瓣枝蔓上下四散绽放之形（古字即“花”），美感盎然。',
      'Graceful symmetry of petals and stems blooming outward—early glyph for flower.',
      'Symétrie délicate de pétales épanouis — ancêtre du caractère fleur.',
      'Anmutige Blütenkrone mit Zweigen — das ursprüngliche Zeichen für Blüte.',
      'Pétalos abiertos simétricamente: el signo arcaico de la flor.',
      '枝先に花びらが上下左右へ華やかに咲き開く姿を描いた、「花」の原字です。'
    ),
  },
  屮: {
    gloss: g('屮 · 嫩草 / 萌芽初生', 'Sprout / Meadow Grass', 'Jeune pousse / Herbe', 'Keim / Grünes Gras', 'Brote / Hierba tierna', '屮・芽吹く若草'),
    etymology: g(
      '一株刚破土舒展两片叶子的幼苗，“草”“花”“生”皆以其为偏旁。',
      'A tiny seedling unfurling leaves above ground—radical for grass and growth.',
      'Jeune pousse sortant de terre avec deux feuilles.',
      'Ein zarter Keimling mit zwei Blättchen — Wurzel von Gras und Wachstum.',
      'Pequeño brote abriendo hojas: raíz de hierba y vida.',
      '大地から芽を出し左右に葉を開いた若草の姿で、「草」などの部首のもとになりました。'
    ),
  },
  步: {
    gloss: g('步 · 迈步 / 从容散步', 'Step / Walking Gently', 'Pas / Promenade', 'Schritt / Spaziergang', 'Paso / Caminar', '步・一歩ずつ歩く'),
    etymology: g(
      '一前一后两只朝向同一方向的脚印（「止」），活灵活现画出迈步前行的节律。',
      'Left and right footprints advancing one after another—steady walking.',
      'Deux empreintes de pas avançant l’une après l’autre.',
      'Zwei Fußabdrücke nacheinander — ruhiges Schreiten.',
      'Dos huellas avanzando en secuencia: paso firme o paseo.',
      '前後に並ぶ左右二つの足跡を描き、一歩一歩進む歩行のリズムを表しています。'
    ),
  },
  走: {
    gloss: g('走 · 奔跑 / 疾行追逐', 'Run / Dash Swiftly', 'Courir / Élan', 'Laufen / Rennen', 'Correr / Impulso', '走・腕を振り駆ける'),
    etymology: g(
      '甩开双臂大步奔跑之人下接一只迈开的大脚，充满动感与速度。',
      'A swinging-arm runner atop a striding foot—captured mid-sprint.',
      'Un coureur balançant les bras au-dessus d’un grand pas.',
      'Ein Läufer mit schwingenden Armen über einem Schritt — volle Bewegung.',
      'Corredor braceando sobre un pie en marcha: pura velocidad.',
      '両腕を大きく振って走る人の姿の下に足を描き、勢いよく駆け出す動きを表します。'
    ),
  },
  出: {
    gloss: g('出 · 出发 / 迈出家园', 'Depart / Step Outward', 'Sortir / Partir', 'Aufbrechen / Hinausgehen', 'Salir / Partir', '出・外へ踏み出す'),
    etymology: g(
      '一只朝外迈出穴口或门槛的脚（「止」出「凵」），直观表外出、启程。',
      'A foot stepping outward past a threshold—setting off on a path.',
      'Un pied franchissant un seuil vers l’extérieur : le départ.',
      'Ein Fuß schreitet über eine Schwelle hinaus — Aufbruch.',
      'Un pie saliendo del umbral: partida o inicio.',
      '住居の入り口や穴から外向きに足を踏み出す姿から、「出る・出発する」を示します。'
    ),
  },
  入: {
    gloss: g('入 · 归入 / 进屋', 'Enter / Step Inside', 'Entrer / Rentrer', 'Eintreten / Hineingehen', 'Entrar / Adentrarse', '入・中へ入る'),
    etymology: g(
      '锐角尖端朝内刺入或低头跨进门内之形，与「出」恰好形成对照。',
      'A pointed wedge or bowed figure entering inward—counterpart to 出.',
      'Pointe dirigée vers l’intérieur pour signifier l’entrée.',
      'Nach innen gerichtete Spitze — Eintreten als Gegenstück zu 出.',
      'Punta orientada hacia el interior: entrada.',
      '尖った先が中へ滑り込む姿を描き、「出」と対になって内へ入る意を表します。'
    ),
  },
  來: {
    gloss: g('來 · 到来 / 麦熟之吉', 'Come / Arrival', 'Venir / Arrivée', 'Kommen / Ankunft', 'Venir / Llegada', '來・実りの到来／来る'),
    etymology: g(
      '本义为天降嘉麦（画有麦穗、芒刺与根叶），因“上天赐来小麦”而借作“来去”之来。',
      'Originally depicted ripe wheat stalks—borrowed as "to come" (harvest gifted from sky).',
      'Épi de blé mûr à l’origine, emprunté pour dire « venir ».',
      'Ursprünglich eine reife Weizenähre — als „kommen“ entlehnt.',
      'Originalmente espiga de trigo maduro; adoptado para «venir».',
      'もともとは麦の穂の象形で、「天からもたらされた麦」から「来る・到来」の意味になりました。'
    ),
  },
  去: {
    gloss: g('去 · 离去 / 离开此地', 'Leave / Depart', 'Partir / Quitter', 'Fortgehen / Verlassen', 'Irse / Partir', '去・立ち去る'),
    etymology: g(
      '一个人背向或走出居所「凵」之形，表示离开当前所在。',
      'A figure stepping away from a dwelling enclosure—leaving behind.',
      'Silhouette quittant un enclos — partir ailleurs.',
      'Gestalt verlässt eine Behausung — Fortgehen.',
      'Figura alejándose de un recinto: marcharse.',
      '人が囲い（場所）の外へ去っていく姿を表し、そこを離れる意味になります。'
    ),
  },
  饮: {
    gloss: g('饮 · 畅饮 / 喝茶品茗', 'Drink / Savor Tea or Beverage', 'Boire / Déguster', 'Trinken / Genießen', 'Beber / Saborear', '饮・杯を傾け飲む'),
    etymology: g(
      '人（「欠」，张口俯身）就着高足酒器（「酉」）饮用美酒茶汤，神态舒展惬意。',
      'A leaning figure opening the mouth toward a full vessel—drinking warmly.',
      'Silhouette penchée buvant à une coupe haute — savourer.',
      'Eine geneigte Gestalt, die aus einem hohen Gefäß trinkt.',
      'Figura inclinada bebiendo de una vasija alta.',
      '酒器のそばで人が大きく口を開けて身を傾け、飲んでいる様子を生き生きと描いています。'
    ),
  },
  食: {
    gloss: g('食 · 美食 / 用餐滋养', 'Meal / Dine & Nourish', 'Manger / Repas', 'Essen / Mahlzeit', 'Comer / Alimento', '食・蓋つきの器と食事'),
    etymology: g(
      '上覆三角器盖（亼），下为一足高簋盛满谷物（皀），指进食与丰足的餐食。',
      'Covered food bowl filled high with grain—symbolizing dinner and nourishment.',
      'Bol couvert rempli de grain : le repas nourrissant.',
      'Bedecktes Speisegefäß voller Korn — Nahrung und Mahl.',
      'Cuenco cubierto lleno de grano: comida y sustento.',
      '蓋のかかった高坏に穀物が盛られた器を描き、食事や恵みそのものを指します。'
    ),
  },
  典: {
    gloss: g('典 · 典籍 / 书写记录', 'Scripture / Writing & Record', 'Écrit / Archives', 'Schriftwerk / Aufzeichnung', 'Registro / Escritura', '典・敬い捧げる書物'),
    etymology: g(
      '下方一双恭敬托举之手（「廾」），上方捧着串起的竹简（「册」），意为重要记录与读写。',
      'Two respectful hands cradling bound bamboo scrolls (册)—formal writing and records.',
      'Deux mains soutenant avec respect des tablettes de bambou (册).',
      'Zwei Hände halten Bambusrollen (册) empor — Schrift und Aufzeichnung.',
      'Dos manos alzando tablillas de bambú (册): escritura y memoria.',
      '竹簡を綴じた「册」を両手で恭しく捧げ持つ姿で、大切な書物や記録を意味します。'
    ),
  },
  學: {
    gloss: g('學 · 学习 / 研习明理', 'Study / Learn & Practice', 'Étudier / Apprendre', 'Lernen / Studium', 'Estudiar / Aprender', '學・学舎で知を学ぶ'),
    etymology: g(
      '双手在学堂屋宇之下交互演算筹策（「爻」），勾勒出专心求学受教的场景。',
      'Two hands arranging counting rods beneath a school roof—studying diligently.',
      'Deux mains manipulant des baguettes sous un toit d’école.',
      'Zwei Hände üben Rechenstäbe unter einem Schulddach.',
      'Dos manos aprendiendo con varillas bajo el techo de la escuela.',
      '建物の屋根の下で両手を使い算木を学ぶ姿を描き、学ぶことの本質を伝えます。'
    ),
  },
  舞: {
    gloss: g('舞 · 起舞 / 轻盈欢悦', 'Dance / Joyful Motion', 'Danser / Grâce', 'Tanzen / Anmut', 'Danzar / Alegría', '舞・袖を翻し舞う'),
    etymology: g(
      '画一人双手各执华丽牛尾或羽饰长袖踏步起舞之态，极具韵律。',
      'A dancer holding feathered plumes in both hands—ritual joy and rhythm.',
      'Danseur tenant des panaches dans chaque main en plein mouvement.',
      'Tänzer mit Federbüscheln in beiden Händen — voller Rhythmus.',
      'Danzante con plumas en ambas manos: ritmo y celebración.',
      '人が両手に鳥の羽や牛尾の飾りを持って優美に舞い踊る姿を描いた象形文字です。'
    ),
  },
  鼓: {
    gloss: g('鼓 · 建鼓 / 振奋之声', 'Ceremonial Drum / Uplift', 'Tambour rituel', 'Zeremonialtrommel', 'Tambor ceremonial', '鼓・儀式に響く太鼓'),
    etymology: g(
      '左为矗立鼓座之大鼓（「壴」），右一只手持鼓槌（「攴」）奋力敲击。',
      'Pedestal drum on the left struck energetically by a mallet-bearing hand on the right.',
      'Tambour sur socle frappé par une main tenant un maillet.',
      'Standtrommel links, geschlagen von einer Hand mit Schlägel rechts.',
      'Tambor sobre pedestal golpeado con mazo en mano.',
      '台座に据えた大きな太鼓を、右手にバチを持って打ち鳴らす様子を描いています。'
    ),
  },
  室: {
    gloss: g('室 · 内室 / 安居之所', 'Chamber / Cozy Room', 'Chambre / Intérieur', 'Zimmer / Innenraum', 'Habitación / Interior', '室・安らぐ室内'),
    etymology: g(
      '「宀」（房屋）内包含「至」（归到终点），意为风尘止息、可以安居落脚的室内房间。',
      'Roof (宀) sheltering "至" (arriving home)—a warm indoor sanctuary.',
      'Toit abritant l’arrivée (« 至 ») : pièce intime et abritée.',
      'Dach über „至“ (Ankunft) — geborgener Wohnraum.',
      'Techo que acoge el regreso («至»): sala cálida y privada.',
      '屋根「宀」の下に矢が至り着く「至」を置き、一息ついて落ち着く室内を表します。'
    ),
  },
  門: {
    gloss: g('門 · 门户 / 敞开迎福', 'Gate / Threshold & Opening', 'Porte / Seuil', 'Tor / Tür', 'Puerta / Umbral', '門・両開きの門'),
    etymology: g(
      '对称画出两扇对开木门与门框门槛，象征回家入门或启新之门。',
      'Symmetrical twin wooden doors in their frame—returning or opening anew.',
      'Deux battants symétriques figurant le seuil du foyer.',
      'Zwei symmetrische Türflügel — Heimkehr oder neuer Durchgang.',
      'Dos hojas simétricas de puerta: umbral del hogar o apertura.',
      '左右対称に並んだ両開きの門扉をそのまま描いた象形文字です。'
    ),
  },
  夢: {
    gloss: g('夢 · 睡梦 / 夜寐遐思', 'Dream / Night Vision', 'Rêve / Songe', 'Traum / Nachtgedanke', 'Sueño / Visión nocturna', '夢・寝床で見る夢'),
    etymology: g(
      '人仰卧于床榻（「爿」）上，眉眼与思绪轻扬，绘出熟睡做梦的微妙状态。',
      'A figure resting on a wooden bed with raised brow—dreaming softly at night.',
      'Silhouette sur un lit avec un sourcil dressé : l’éveil du rêve.',
      'Schlafende Figur auf einem Bett mit innerem Gesicht — der Traum.',
      'Persona sobre un lecho con mirada interior: soñar dormido.',
      '寝台に横たわる人の目や眉が揺れる姿から、眠りの中で浮かぶ夢を表しました。'
    ),
  },
  暮: {
    gloss: g('暮 · 黄昏 / 夕阳入林', 'Dusk / Sunset Evening', 'Crépuscule / Soir', 'Abenddämmerung', 'Crepúsculo / Atardecer', '暮・草木に沈む夕日'),
    etymology: g(
      '上下皆为「艸/林」草木，中间一颗太阳（「日」）正缓缓落入莽林之间，绝美如画。',
      'Sun sinking slowly between upper and lower thickets of grass—poetic twilight.',
      'Soleil descendant doucement au milieu des herbes : le crépuscule.',
      'Die Sonne sinkt zwischen Gräsern und Büschen — poetische Abendstunde.',
      'El sol ocultándose entre hierbas y arbustos al caer la tarde.',
      '上下の草むら（茻）のあいだへ「日（太陽）」が沈んでゆく黄昏の情景です。'
    ),
  },
  夕: {
    gloss: g('夕 · 傍晚 / 月升之初', 'Evening / Nightfall', 'Soirée / Tombée du jour', 'Abend / Dämmerung', 'Nochecer / Tarde', '夕・夕暮れの三日月'),
    etymology: g(
      '象一弯初升的新月轮廓（早期常与「月」同源），标志白昼向夜色过渡。',
      'A slender crescent moon rising at dusk—signifying evening.',
      'Croissant de lune naissant marquant la tombée du soir.',
      'Schmale Mondsichel zu Beginn des Abends.',
      'Luna creciente naciente al caer la tarde.',
      '日が暮れて東の空に昇り始めた細い三日月の姿を描き、夕方・夜を表します。'
    ),
  },
  邑: {
    gloss: g('邑 · 城邑 / 家园聚落', 'City / Homeland Town', 'Cité / Ville', 'Stadt / Siedlung', 'Ciudad / Poblado', '邑・人が暮らす街'),
    etymology: g(
      '上为「囗」（城廓疆界），下为一个跪坐的人（「卩」），代表有人聚居的城镇。',
      'Walled territory enclosing a seated inhabitant—ancient emblem for city or town.',
      'Enceinte entourant un habitant : la cité habitée.',
      'Ummauertes Gebiet mit einem Bewohner — Stadt und Heimat.',
      'Recinto amurallado con un habitante: símbolo de ciudad.',
      '囲まれた土地「囗」の下に人が座る姿を描き、人の集まり暮らす都や街を指しました。'
    ),
  },
  歲: {
    gloss: g('歲 · 岁时 / 年华更替', 'Year / Turning Seasons', 'Année / Saisons', 'Jahr / Jahreslauf', 'Año / Estaciones', '歲・巡る歳月'),
    etymology: g(
      '木星（岁星）运行配以大钺，借星辰周期纪念一年岁月的更迭收获。',
      'Ritual halberd paired with stepping markers—measuring the harvest year.',
      'Marqueurs temporels accompagnant la hallebarde pour compter l’année.',
      'Zeitzeichen neben zeremonieller Axt — Lauf des Jahres.',
      'Marcadores del ciclo anual junto a hacha ritual.',
      '星（木星）の巡りと区切りを表し、移りゆく一年や歳月の尊さを刻む字です。'
    ),
  },
  靈: {
    gloss: g('靈 · 灵韵 / 天地感应', 'Spirit / Luminous Resonance', 'Esprit / Résonance', 'Geist / Beseelte Kraft', 'Espíritu / Resonancia', '靈・天地に通じる響き'),
    etymology: g(
      '三滴甘霖自天空降下，商王祈雨降灵时以此沟通天地自然。',
      'Sacred raindrops descending from clouds—connecting earth and sky.',
      'Gouttes sacrées descendant des nuages, lien entre ciel et terre.',
      'Heilige Regentropfen aus den Wolken — Verbindung von Himmel und Erde.',
      'Gotas sagradas cayendo de las nubes en comunión con el cielo.',
      '天から降る雨粒と神霊を招く祈りの姿から、澄んだ霊性や響き合いを表します。'
    ),
  },
  伐: {
    gloss: g('伐 · 击打 / 冲突征伐', 'Strike / Clash & Action', 'Frapper / Conflit', 'Schlagen / Konflikt', 'Golpear / Choque', '伐・衝突と打撃'),
    etymology: g(
      '一人（「人」）与长柄戈刃（「戈」）交叠，表现碰撞、冲击与决断行动。',
      'Human figure meeting a halberd blade—symbolizing clash or decisive strike.',
      'Silhouette humaine croisant une hallebarde : choc ou action vive.',
      'Mensch und Hellebarde — Zusammenstoß oder entschiedener Schlag.',
      'Figura humana junto a alabarda: choque o acción decidida.',
      '人と長い戈が交わる姿で、ぶつかり合いや力強い行動を表します。'
    ),
  },
  我: {
    gloss: g('我 · 我 / 自我持守', 'I / Self & Steadfastness', 'Moi / Soi-même', 'Ich / Selbst', 'Yo / Identidad propia', '我・われ／自分自身'),
    etymology: g(
      '原象带齿长柄礼兵“我”器，商代因读音借为第一人称“我”及自持立身之意。',
      'Originally a serrated ceremonial blade—borrowed early as the first-person "I / Self".',
      'À l’origine une arme cérémonielle dentelée, employée pour le pronom « je ».',
      'Ursprünglich eine gezahnte Prunkwaffe, früh als Personalpronomen „ich“ genutzt.',
      'Originalmente un arma ceremonial dentada, usada pronto para el pronombre «yo».',
      '本来は歯のついた儀礼用の武器の姿で、早くから一人称の「私」に仮借されました。'
    ),
  },
  止: {
    gloss: g('止 · 停驻 / 定神安止', 'Halt / Grounded Foot', 'Arrêter / Pied posé', 'Innehalten / Fester Fuß', 'Detenerse / Pie firme', '止・踏みとどまる足'),
    etymology: g(
      '绘出一只脚掌与三趾的轮廓，有稳稳站定、止息焦躁或怒气的深意。',
      'Outline of a planted foot with three toes—halting rash steps to restore calm.',
      'Empreinte d’un pied posé avec aplomb : s’arrêter et apaiser.',
      'Umriss eines fest aufgesetzten Fußes — Innehalten vor Ungeduld.',
      'Silueta de pie plantado con firmeza: detener el impulso y calmarse.',
      '三本の指を持つ足の輪郭を描き、しっかり踏みとどまって心を落ち着かせる意味を持ちます。'
    ),
  },
  問: {
    gloss: g('問 · 叩问 / 敞门求答', 'Ask / Seek Clarity', 'Demander / Interroger', 'Fragen / Klarheit suchen', 'Preguntar / Indagar', '問・門を開き問いかける'),
    etymology: g(
      '「門」内开「口」，形象如推门拜访并开口询问疑惑以求解惑。',
      'A mouth (口) inside a doorway (門)—knocking gently and asking for clarity.',
      'Une bouche (口) dans une porte (門) : questionner pour voir clair.',
      'Ein Mund (口) im Tor (門) — ruhig fragen und Orientierung finden.',
      'Una boca (口) dentro de la puerta (門): preguntar buscando luz.',
      '「門」の中で「口」を開く姿で、扉の前で迷いや答えを尋ねる様子を表します。'
    ),
  },
  貞: {
    gloss: g('貞 · 贞问 / 守正笃行', 'Divining Uprightness / Clarity', 'Intégrité / Consultation', 'Aufrichtigkeit / Prüfung', 'Rectitud / Consulta', '貞・正しく問い定める'),
    etymology: g(
      '原象庄严铜「鼎」之形，甲骨文中最核心词汇之一，意为在神圣静谧中“守正以问”。',
      'Drawn from a sacred tripod cauldron (鼎)—the signature Shang word for sincere inquiry.',
      'Issu du chaudron sacré (鼎) : s’interroger avec droiture.',
      'Vom heiligen Dreifuß (鼎) abgeleitet — aufrichtiges Fragen.',
      'Derivado del caldero sagrado (鼎): consultar con rectitud.',
      '祭器である青銅の「鼎」の形から生まれ、甲骨占いで「心を正して問う」中心語となりました。'
    ),
  },
  成: {
    gloss: g('成 · 成就 / 功完圆满', 'Accomplish / Complete', 'Accomplir / Réussite', 'Vollenden / Erfolg', 'Lograr / Culminar', '成・成し遂げる'),
    etymology: g(
      '「戊」（大斧）与「丁/口」相合，寓意历尽砥砺后器成事就、收获成果。',
      'Tool blade meeting its finish block—a project or effort brought to completion.',
      'Lame et socle réunis : mener une œuvre à son achèvement.',
      'Klinge und Werkstück vereint — ein Werk erfolgreich vollenden.',
      'Filo y base unidos: llevar un esfuerzo a buen término.',
      '道具を用いて形を整え切る姿から、努力が実を結んで完成・達成することを表します。'
    ),
  },
  利: {
    gloss: g('利 · 顺遂 / 收割通达', 'Favorable / Smooth Harvest', 'Favorable / Récolte', 'Günstig / Gelingen', 'Propicio / Favorable', '利・順調な実り'),
    etymology: g(
      '左为饱满稻「禾」，右一把锋利镰「刀」，代表收获畅顺、所行有利。',
      'Sharp sickle cutting ripe grain—smooth harvest and favorable momentum.',
      'Faucille tranchante moissonnant l’épi mûr : passage favorable.',
      'Scharfe Sichel neben reifer Ähre — reiche Ernte und Gelingen.',
      'Hoz afilada cosechando espiga madura: camino despejado.',
      '実った稲「禾」を鋭い「刀」で気持ちよく刈り取る姿から、滞りなく運ぶ吉兆を意味します。'
    ),
  },
  獲: {
    gloss: g('獲 · 收获 / 满载而归', 'Harvest / Gain', 'Obtenir / Récolte', 'Gewinnen / Ertrag', 'Obtener / Cosecha', '獲・望んだものを手にする'),
    etymology: g(
      '手抓飞鸟之象（又持隻/隹），表现精准捕获目标、满载喜悦而归。',
      'A hand catching a bird—achieving a long-sought reward.',
      'Une main saisissant un oiseau : décrocher ce que l’on visait.',
      'Eine Hand fängt einen Vogel — verdienten Ertrag einbringen.',
      'Una mano atrapando un ave: obtener el fruto buscado.',
      '手「又」で鳥をしかと捕らえる姿から、狙った成果を確かに掴み取る意を表します。'
    ),
  },
  豐: {
    gloss: g('豐 · 丰盛 / 嘉禾盈器', 'Abundance / Rich Harvest', 'Abondance / Prospérité', 'Fülle / Überfluss', 'Abundancia / Plenitud', '豐・豊かに満ちあふれる'),
    etymology: g(
      '高脚礼器豆盘中堆满双束沉甸甸的玉串与谷穗，极具喜庆丰收之感。',
      'Ceremonial vessel heaped high with twin sheaves of grain—overflowing abundance.',
      'Coupe rituelle débordant de gerbes de blé et de jade.',
      'Kultgefäß übervoll mit zwei Ährenbündeln — reiche Fülle.',
      'Copa ritual colmada con haces de espigas: plena abundancia.',
      '高坏の器に豊かな穀物や玉飾りがこぼれんばかりに盛られた、祝福の象徴です。'
    ),
  },
  旅: {
    gloss: g('旅 · 远行 / 结伴出行', 'Travel / Journey Together', 'Voyage / En route', 'Reise / Gefährten', 'Viaje / Travesía', '旅・旗のもと旅立つ'),
    etymology: g(
      '左为飘扬旗帜（「㫃」），下有二人并肩前行，生动描绘踏上旅途的古人。',
      'Two travelers walking shoulder to shoulder beneath a fluttering banner.',
      'Deux voyageurs marchant côte à côte sous un étendard.',
      'Zwei Gefährten ziehen gemeinsam unter einem Banner los.',
      'Dos viajeros marchando juntos bajo un estandarte ondeante.',
      'はためく旗印の下で二人の人が肩を並べて歩み出す姿で、旅路そのものを描いています。'
    ),
  },
  新: {
    gloss: g('新 · 更新 / 崭新气象', 'New / Fresh Start', 'Nouveau / Renouveau', 'Neu / Neubeginn', 'Nuevo / Renovación', '新・新たな始まり'),
    etymology: g(
      '木料旁配一把立斧（「斤」），砍削出清新洁净的原木，象征除旧启新。',
      'Fresh timber shaped by a keen axe—clean renewal and new beginnings.',
      'Bois fraîchement taillé à la hache : symbole de renouveau.',
      'Frisch behauenes Holz mit Axt — reiner Neuanfang.',
      'Madera recién labrada con hacha: símbolo de renovación.',
      '木を真新しい斧「斤」で削り出した瑞々しい切り口から、新しさ・再出発を表します。'
    ),
  },
  興: {
    gloss: g('興 · 兴起 / 众人托举', 'Rise / Flourish Together', 'S’élever / Essor', 'Aufblühen / Aufschwung', 'Florecer / Impulso', '興・力を合わせ立ち上げる'),
    etymology: g(
      '四只手在四周齐力抬起中间器盘，展现昂扬振作、兴盛向上之势。',
      'Four hands lifting a vessel aloft in unison—collective rise and thriving.',
      'Quatre mains hissant ensemble un vase : élan et essor partagés.',
      'Vier Hände heben gemeinsam ein Gefäß — Aufschwung.',
      'Cuatro manos elevando juntas una vasija: empuje y auge.',
      '四つの手が息を合わせて器を高く掲げ上げる姿で、勢いよく立ち上がる繁栄を表します。'
    ),
  },
  保: {
    gloss: g('保 · 守护 / 温柔庇佑', 'Protect / Safeguard Gently', 'Protéger / Veiller', 'Behüten / Schützen', 'Proteger / Resguardar', '保・両腕で優しく守る'),
    etymology: g(
      '大人张开双臂温柔怀抱并背负怀中婴孩（「子」），自古代表呵护与平安保佑。',
      'An adult wrapping loving arms around a child—timeless glyph of protection.',
      'Un adulte enlaçant doucement un enfant dans ses bras : veiller et protéger.',
      'Ein Erwachsener hält schützend ein Kind im Arm — Geborgenheit.',
      'Un adulto abrazando con cuidado a un niño: amparo y protección.',
      '大人が幼子を背中や腕の中に優しく抱きかかえて守る姿そのものの暖かい文字です。'
    ),
  },
  一: {
    gloss: g('一 · 初始 / 太一之始', 'One / Single Beginning', 'Un / Commencement', 'Eins / Ursprung', 'Uno / Principio', '一・ひとつ／始まり'),
    etymology: g(
      '一横定天地，既是数字之首，也象征最初、唯一与平静无波。',
      'A single horizontal stroke—the origin of counting and serene unity.',
      'Un trait unique horizontal : origine des nombres et unité.',
      'Ein einziger Strich — Ursprung aller Zahlen und ruhige Einheit.',
      'Un trazo horizontal único: principio del conteo y unidad.',
      'まっすぐな一本の線で、数のはじまりと澄みきった一つを表します。'
    ),
  },
};

const conceptByChar = new Map(SEMANTIC_CONCEPTS.map((item) => [item.char, item]));

const RU_EXTRA: Record<string, { gloss: string; etymology: string }> = {
  '亡': { gloss: 'У / Ван · Нет / Без беды', etymology: 'Изображает скрытый клинок или укрытие; в гаданиях Шан почти всегда образует «亡禍» — «беды нет».' },
  '禍': { gloss: 'Хо · Беда / Несчастье', etymology: 'Знак трещин гадательной кости и опасности; с отрицанием «亡» служит просьбой о защите.' },
  '休': { gloss: 'Сю · Отдых / Сень дерева', etymology: 'Человек спокойно прислонился к пышному дереву — буквально отдых в тени и благословение.' },
  '寧': { gloss: 'Нин · Покой / Безмятежность', etymology: 'Сердце и ритуальный сосуд под крышей — устроенный, тихий покой дома и души.' },
  '受': { gloss: 'Шоу · Принять / Получить дар', etymology: 'Две руки: верхняя передаёт, нижняя бережно принимает сосуд между ними.' },
  '永': { gloss: 'Юн · Вечный / Долгий поток', etymology: 'Человек, плывущий по длинной извилистой реке — образ долголетия и непрерывности.' },
  '君': { gloss: 'Цзюнь · Правитель / Старший наставник', etymology: 'Рука со скипетром (尹) и уста (口), отдающие повеления — глава и наставник.' },
  '尹': { gloss: 'Инь · Управитель / Хранитель порядка', etymology: 'Рука, крепко держащая жезл полномочий — обозначение сановников и руководителей Шан.' },
  '官': { gloss: 'Гуань · Чиновник / Палата', etymology: 'Палата под кровом со знаменем, где собирались царские сановники для управления.' },
  '臣': { gloss: 'Чэнь · Служитель / Склонённый взгляд', etymology: 'Вертикально опущенный глаз — образ человека, почтительно склонившегося для слушания.' },
  '噪': { gloss: 'Цзао · Шум / Громкий крик', etymology: 'Три рта на верхушке дерева, словно галдящие птицы — громкий гомон или строгий окрик.' },
  '訊': { gloss: 'Сюнь · Спрос / Упрёк', etymology: 'Коленопреклонённая фигура перед строгой речью — расспрос или выговор.' },
  '言': { gloss: 'Янь · Речь / Слова', etymology: 'Уста внизу и звучные штрихи вверх — произнесённые слова.' },
  '嘉': { gloss: 'Цзя · Достойный / Похвала', etymology: 'Праздничный барабан над радостными устами — древняя похвала добрым делам.' },
  '貝': { gloss: 'Бэй · Раковина каури / Богатство', etymology: 'Точный контур морской раковины каури, служившей деньгами и наградой в эпоху Шан.' },
  '困': { gloss: 'Кунь · Усталость / Стеснение', etymology: 'Дерево, замкнутое внутри четырёх стен — усталость, истощение или теснота.' },
  '宿': { gloss: 'Су · Ночлег / Сон', etymology: 'Человек, лежащий на плетёной циновке под кровом — коренной знак сна и отдыха.' },
  '工': { gloss: 'Гун · Ремесло / Труд', etymology: 'Напоминает угольник мастера или трамбовку — символ ремесла и созидательного труда.' },
  '會': { gloss: 'Хуэй · Собрание / Встреча', etymology: 'Сосуд с крышкой, соединяющий зёрна на пару — образ встречи и совместного совета.' },
  '告': { gloss: 'Гао · Сообщить / Известить', etymology: 'Рог быка над устами — изначально доклад предкам, затем весть или сообщение.' },
  '聽': { gloss: 'Тин · Слушать / Внимать', etymology: 'Крупное ухо, чутко вслушивающееся в речь — знак глубокого внимания.' },
  '怨': { gloss: 'Юань · Обида / Горечь', etymology: 'Отвернувшаяся фигура над сердцем — тревожное беспокойство и затаённая обида.' },
  '哭': { gloss: 'Ку · Плач / Скорбь', etymology: 'Два раскрытых рта в громком плаче — прямое изображение горя.' },
  '畏': { gloss: 'Вэй · Благоговение / Осторожность', etymology: 'Фигура духа в маске и с посохом — внушает трепет и сдержанность.' },
  '好': { gloss: 'Хао · Любовь / Добро и близость', etymology: 'Женщина (女), бережно обнимающая дитя (子) — древнейший символ привязанности и блага.' },
  '疾': { gloss: 'Цзи · Недуг / Болезнь', etymology: 'Человек на ложе или поражённый стрелой — главный знак болезни на гадательных костях.' },
  '牛': { gloss: 'Ню · Бык / Скот', etymology: 'Лаконичный анфас бычьей головы с изогнутыми рогами.' },
  '羊': { gloss: 'Ян · Овца / Доброе предзнаменование', etymology: 'Рогатая голова барана анфас — предок знаков «красота» (美) и «благо» (祥).' },
  '望': { gloss: 'Ван · Взгляд вдаль / Надежда', etymology: 'Человек, стоящий во весь рост с широко открытым глазом к горизонту.' },
  '冬': { gloss: 'Дун · Зима / Мороз и снег', etymology: 'Узел на конце нити, отмечающий конец года и зимнюю стужу.' },
  '冰': { gloss: 'Бин · Лёд / Холод', etymology: 'Два острых кристалла (仌) на воде — ледяная кромка и ясный холод.' },
  '泉': { gloss: 'Цюань · Родник / Чистый ключ', etymology: 'Струи воды, спокойно вытекающие из каменного источника.' },
  '河': { gloss: 'Хэ · Хуанхэ / Великая река', etymology: 'Вода у извилистой излучины — в надписях Шан имя великой Жёлтой реки.' },
  '飛': { gloss: 'Фэй · Полёт / Взмах крыльев', etymology: 'Передаёт образ птицы, широко расправляющей крылья в небе.' },
  '燕': { gloss: 'Янь · Ласточка / Вестник весны', etymology: 'Точный силуэт ласточки с клювом, крыльями и раздвоенным хвостом.' },
  '車': { gloss: 'Чэ · Колесница / Дорога', etymology: 'Чертёж сверху: кузов, ось, два колеса и дышло — точно как в ямах Иньсюй.' },
  '森': { gloss: 'Сэнь · Густой лес / Чаща', etymology: 'Три дерева в глубине друг за другом — образ живого бесконечного леса.' },
  '華': { gloss: 'Хуа · Цветок / Расцвет', etymology: 'Стройная симметрия распустившихся лепестков и стеблей.' },
  '屮': { gloss: 'Чэ · Росток / Молодая трава', etymology: 'Крошечный побег с двумя листками над землёй — основа знаков зелени и роста.' },
  '步': { gloss: 'Бу · Шаг / Неспешная прогулка', etymology: 'Следы левой и правой ступни, идущие один за другим — спокойный шаг.' },
  '走': { gloss: 'Цзоу · Бег / Стремительность', etymology: 'Бегун с взмахом рук над шагающей стопой — образ быстрого бега.' },
  '出': { gloss: 'Чу · Выход / Отправление', etymology: 'Ступня, переступающая порог наружу — начало пути.' },
  '入': { gloss: 'Жу · Вход / Возвращение под кров', etymology: 'Острый клин или склонившаяся фигура, входящая внутрь — пара к знаку 出.' },
  '來': { gloss: 'Лай · Приход / Дар урожая', etymology: 'Изначально колос спелой пшеницы; стал глаголом «приходить» как дар с небес.' },
  '去': { gloss: 'Цюй · Уход / Расставание', etymology: 'Фигура, удаляющаяся от жилья — образ ухода.' },
  '饮': { gloss: 'Инь · Питьё / Чаша чая', etymology: 'Наклонившийся человек у полной чаши — неспешный глоток.' },
  '食': { gloss: 'Ши · Трапеза / Питание', etymology: 'Накрытая крышкой чаша с горкой зерна — еда и восполнение сил.' },
  '典': { gloss: 'Дянь · Свод / Писание и запись', etymology: 'Две почтительные руки держат связку бамбуковых дощечек (册).' },
  '學': { gloss: 'Сюэ · Учёба / Постижение', etymology: 'Две руки раскладывают счётные палочки под кровом школы.' },
  '舞': { gloss: 'У · Танец / Радость движения', etymology: 'Танцор с пышными перьями в обеих руках — ритуальный ритм и восторг.' },
  '鼓': { gloss: 'Гу · Барабан / Воодушевление', etymology: 'Барабан на подставке слева и рука с колотушкой справа — призывный бой.' },
  '室': { gloss: 'Ши · Покой / Уютная комната', etymology: 'Крыша (宀) над знаком прибытия (至) — тёплое внутреннее укрытие.' },
  '門': { gloss: 'Мэнь · Врата / Порог', etymology: 'Парные деревянные створки ворот в раме — возвращение или открытие нового.' },
  '夢': { gloss: 'Мэн · Сон / Ночное видение', etymology: 'Фигура на деревянном ложе с приподнятыми бровями — сновидения в тишине ночи.' },
  '暮': { gloss: 'Му · Сумерки / Закат', etymology: 'Солнце, медленно опускающееся среди верхних и нижних зарослей травы.' },
  '夕': { gloss: 'Си · Вечер / Сумеречный месяц', etymology: 'Тонкий серп луны, всходящий на закате — наступление вечера.' },
  '邑': { gloss: 'И · Город / Родное поселение', etymology: 'Огороженная земля с сидящим жителем — древний знак города и общины.' },
  '歲': { gloss: 'Суй · Год / Смена времён', etymology: 'Ритуальная алебарда и метки шага — отсчёт годового цикла жатвы.' },
  '靈': { gloss: 'Лин · Дух / Тонкий отклик', etymology: 'Священные капли дождя с облаков, соединяющие небо и землю.' },
  '伐': { gloss: 'Фа · Удар / Столкновение', etymology: 'Фигура человека и клинок алебарды — столкновение или решительный шаг.' },
  '我': { gloss: 'Во · Я / Стойкость личности', etymology: 'Изначально зубчатый ритуальный клинок — с древности заимствован как местоимение «я».' },
  '止': { gloss: 'Чжи · Остановка / Устойчивый шаг', etymology: 'Контур твёрдо стоящей ступни — остановить порыв ради спокойствия.' },
  '問': { gloss: 'Вэнь · Вопрос / Поиск ясности', etymology: 'Уста (口) в проёме ворот (門) — тихо постучать и спросить ради ясности.' },
  '貞': { gloss: 'Чжэнь · Прямота / Гадательный запрос', etymology: 'От священного бронзового котла (鼎) — искренний и честный вопрос.' },
  '成': { gloss: 'Чэн · Свершение / Завершённость', etymology: 'Лезвие орудия, сошедшееся с колодкой — дело, доведённое до конца.' },
  '利': { gloss: 'Ли · Благоприятность / Жатва', etymology: 'Острый серп, срезающий спелые колосья — удачный сбор и лёгкий ход.' },
  '獲': { gloss: 'Хо · Добыча / Плод труда', etymology: 'Рука, поймавшая птицу — долгожданный результат усилий.' },
  '豐': { gloss: 'Фэн · Изобилие / Богатый урожай', etymology: 'Ритуальный сосуд, с верхом наполненный снопами зерна.' },
  '旅': { gloss: 'Люй · Путешествие / Вместе в пути', etymology: 'Два путника, идущие плечом к плечу под развевающимся знаменем.' },
  '新': { gloss: 'Синь · Новизна / Обновление', etymology: 'Свежая древесина, обтёсанная острым топором — чистое обновление.' },
  '興': { gloss: 'Син · Подъём / Общий расцвет', etymology: 'Четыре руки, дружно поднимающие сосуд — общий рост и воодушевление.' },
  '保': { gloss: 'Бао · Защита / Бережная опека', etymology: 'Взрослый, с любовью обнимающий ребёнка — вечный знак заботы и защиты.' },
  '一': { gloss: 'И · Единица / Начало', etymology: 'Одна горизонтальная черта — исток счёта и ясного единства.' },
};

export function lookupStandardGlyph(
  char: string,
  _lang: LangCode,
  corpusMap: Map<string, OracleGlyph>
): StandardGlyphEntry {
  const glyph = corpusMap.get(char) ?? null;
  const concept = conceptByChar.get(char);
  const extra = EXTRA_GLOSSES[char];

  if (concept) {
    return {
      char,
      gloss: concept.gloss,
      etymology: concept.etymology,
      siteZh: concept.excavationSite.nameZh,
      siteEn: concept.excavationSite.nameEn,
      era: concept.excavationSite.era,
      pinyin: glyph?.pinyin,
      unicode: glyph?.unicode,
      note: glyph?.note,
      glyph,
    };
  }

  if (extra) {
    const site = YINXU_SITES[extra.site ?? 'yh127'];
    const ru = RU_EXTRA[char];
    return {
      char,
      gloss: { ...extra.gloss, ru: ru?.gloss || extra.gloss.en },
      etymology: { ...extra.etymology, ru: ru?.etymology || extra.etymology.en },
      siteZh: site.nameZh,
      siteEn: site.nameEn,
      era: site.era,
      pinyin: glyph?.pinyin,
      unicode: glyph?.unicode,
      note: glyph?.note,
      glyph,
    };
  }

  // Fallback for rare attested corpus chars outside the 135+ curated dictionary
  const site = YINXU_SITES.yh127;
  const noteStr = glyph?.note?.trim();
  const glossStr: LangMap = {
    zh: `「${char}」· 殷墟实证甲骨真迹${glyph?.pinyin ? `（${glyph.pinyin}）` : ''}`,
    en: `"${char}" · Attested Yinxu Oracle Bone Glyph${glyph?.pinyin ? ` (${glyph.pinyin})` : ''}`,
    fr: `« ${char} » · Glyphe oraculaire attesté${glyph?.pinyin ? ` (${glyph.pinyin})` : ''}`,
    de: `„${char}“ · Belegtes Orakelzeichen${glyph?.pinyin ? ` (${glyph.pinyin})` : ''}`,
    es: `«${char}» · Glifo oracular autenticado${glyph?.pinyin ? ` (${glyph.pinyin})` : ''}`,
    ja: `「${char}」・殷墟実在甲骨文字${glyph?.pinyin ? `（${glyph.pinyin}）` : ''}`,
    ru: `«${char}» · Подлинный знак Иньсюй${glyph?.pinyin ? ` (${glyph.pinyin})` : ''}`,
  };
  const etymStr: LangMap = {
    zh: noteStr
      ? `语料考释：${noteStr}。该字形出土于河南安阳殷墟并经现代标准楷书隶定对应。`
      : `该字形收录于安阳殷墟甲骨真迹语料（共 4 枚或以上传世刻片参校），对应现代规范汉字「${char}」，完整保留商代刀刻线条风貌。`,
    en: noteStr
      ? `Corpus note: ${noteStr}. Excavated from Yinxu, Anyang and transcribed to standard "${char}".`
      : `Attested Shang carved character from Yinxu, Anyang transcribed directly to standard character "${char}".`,
    fr: noteStr
      ? `Note archivistique : ${noteStr}. Gravure d’Anyang-Yinxu transcrite en « ${char} ».`
      : `Caractère Shang authentifié de Yinxu correspondant au sinogramme moderne « ${char} ».`,
    de: noteStr
      ? `Korpus-Vermerk: ${noteStr}. Aus Yinxu (Anyang), übertragen als „${char}“.`
      : `Authentisches Shang-Orakelzeichen aus Yinxu entsprechend dem Standardzeichen „${char}“.`,
    es: noteStr
      ? `Nota del corpus: ${noteStr}. Hallado en Yinxu, Anyang; transcrito como «${char}».`
      : `Glifo Shang autenticado de Yinxu correspondiente al carácter moderno «${char}».`,
    ja: noteStr
      ? `資料注記：${noteStr}。安陽殷墟出土の実在甲骨文字で、現代漢字「${char}」に対応します。`
      : `安陽殷墟から出土した実在の甲骨文字で、現代の標準漢字「${char}」に対応します。`,
    ru: noteStr
      ? `Заметка корпуса: ${noteStr}. Найдено в Иньсюй (Аньян), соотнесено со знаком «${char}».`
      : `Засвидетельствованный знак Шан из Иньсюй (Аньян), соответствующий иероглифу «${char}».`,
  };

  return {
    char,
    gloss: glossStr,
    etymology: etymStr,
    siteZh: site.nameZh,
    siteEn: site.nameEn,
    era: site.era,
    pinyin: glyph?.pinyin,
    unicode: glyph?.unicode,
    note: noteStr,
    glyph,
  };
}
