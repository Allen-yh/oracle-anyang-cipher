import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeftRight, Flame, PenTool, RotateCcw, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { UI_TEXT } from '../data/i18n';
import { castCompleteOracle, TRIGRAMS } from '../data/zhouyi';
import { CityLocation, LangCode, WeatherSnapshot } from '../types/oracle';
import {
  playBoneCrackSound,
  playBrushSweep,
  playChiselTick,
  playEmberSizzle,
  playRitualClimax,
  playSealStamp,
} from '../utils/audioAndExport';
import { getLocationTime, getPlainWeatherSummary, parseIntentToShangCharge } from '../utils/geoAndIntent';
import { awardExcavationPass, PASS_REWARD_COPY } from '../utils/calendarArchive';
import { formatDateKey } from '../utils/diaryArchive';
import { buildQuestionSpecificVerdict } from '../utils/divinationAnswer';
import { AmbientVideoLayer } from './AmbientVideoLayer';

const ARCHIVE = 'https://archeodata.ihp.sinica.edu.tw/Publications/3DAA/object.php?item=54';
const MODEL = 'https://sketchfab.com/models/d1195f6278c9445abf84086bc1c97310/embed';

const HOLLOW_POSITIONS = [
  { id: 0, left: '34%', top: '34%' },
  { id: 1, left: '66%', top: '34%' },
  { id: 2, left: '34%', top: '62%' },
  { id: 3, left: '66%', top: '62%' },
];

const copy: Record<
  LangCode,
  {
    dustHint: string;
    dustPct: string;
    skipDust: string;
    chargeTitle: string;
    chargePlaceholder: string;
    chargePresets: string[];
    carveBtn: string;
    flipToBack: string;
    emberPrompt: string;
    emberHoldHint: string;
    tempLabel: string;
    inkPrompt: string;
    inkDoneHint: string;
    flipFrontBtn: string;
    restart: string;
    archiveToggle: string;
    archiveTitle: string;
    archiveNote: string;
    modelTitle: string;
    demo: string;
    upwardCrack: string;
    levelCrack: string;
    downwardCrack: string;
    steps: [string, string, string, string, string];
    needQuestion: string;
    ritualBasis: (hollowLabel: string, burnSec: string, pauses: number, angle: number) => string;
    hollowLabels: [string, string, string, string];
  }
> = {
  zh: {
    dustHint: '用手指或鼠标在龟甲上来回擦拭，拂去三千年黄土，显露所刻贞辞',
    dustPct: '清尘进度',
    skipDust: '跳过拂尘',
    chargeTitle: '第一步：先立贞辞——刻下你想占问的事（必填）',
    chargePlaceholder: '例如：今天出门顺利吗？今晚会下雨吗？接下来的决定可行吗？',
    chargePresets: ['今日出门与晴雨如何？', '近期事业抉择能顺遂吗？', '辛酉日问事吉凶如何？'],
    carveBtn: '执刀刻辞，开始祭占（整龟清尘）',
    flipToBack: '长按此处或上方钻穴蓄热',
    emberPrompt: '第三步：择一处「浅凿钻穴」，拖起红热炭棒或直接长按钻穴至 900℃ 裂骨！',
    emberHoldHint: '施灼时长与是否中断降温，将按商代热裂礼制真实决定兆枝倾角',
    tempLabel: '灼穴温度',
    inkPrompt: '第四步：翻回正面——请沿着裂纹来回涂抹，完成「施朱致墨」显兆断卦！',
    inkDoneHint: '致墨完成进度',
    flipFrontBtn: '龟甲已裂！翻回正面观兆',
    restart: '另请一甲重新立贞问卜',
    archiveToggle: '对照馆藏真迹 R044284（小屯 YH127）',
    archiveTitle: '殷墟小屯 YH127 · R044284 馆藏实证',
    archiveNote: '商王问一件事常于甲面左右「正反双贞」各灼五次对比裂纹强弱。此处严格遵循「立贞→清尘→择穴施灼→施朱观兆」流程起卦，非随机生成。',
    modelTitle: '馆藏三维模型',
    demo: '钻凿施灼交互模拟 · 依据殷墟 YH127 双联钻凿礼制',
    upwardCrack: '兆枝昂扬（主进取有成）',
    levelCrack: '兆枝平舒（主稳中求进）',
    downwardCrack: '兆枝沉敛（宜蓄力再行）',
    steps: ['1.立贞问事', '2.整龟清尘', '3.择穴施灼', '4.施朱显兆', '5.定兆断卦'],
    needQuestion: '请先输入你想占问的具体事项（或点选下方问辞）再开始仪式',
    ritualBasis: (h, sec, p, a) => `实测起卦依据：选灼${h} · 蓄热 ${sec} 秒（降温中断 ${p} 次）→ 热裂兆倾角 ${a}°`,
    hollowLabels: ['左上·天垣穴', '右上·启明穴', '左下·南离穴', '右下·洹水穴'],
  },
  en: {
    dustHint: 'Brush back and forth across the shell to sweep away 3,200 years of loess and reveal your inscription',
    dustPct: 'Dust cleared',
    skipDust: 'Skip brushing',
    chargeTitle: 'Step 1: Inscribe Your Question First Before Starting the Ritual (Required)',
    chargePlaceholder: 'Ask freely—e.g. Will my trip go smoothly today? Should I launch this project?',
    chargePresets: ['Will my plans go smoothly today?', 'Will it rain where I am?', 'What does this week hold for work?'],
    carveBtn: 'Inscribe Question & Begin Ritual',
    flipToBack: 'Press & hold here or tap a hollow',
    emberPrompt: 'Step 3: Pick one of the 4 shallow hollows, then drag the ember or press & hold a hollow until 900°C!',
    emberHoldHint: 'Your chosen hollow, firing duration & cooling pauses directly determine the physical crack & hexagram',
    tempLabel: 'Pit Temperature',
    inkPrompt: 'Step 4 (Front): Stroke along the crack fissure to ink it with vermilion cinnabar and seal the reading!',
    inkDoneHint: 'Vermilion inking',
    flipFrontBtn: 'Shell Cracked! Turn to Front & Inspect Omen',
    restart: 'Prepare a New Plastron & Question',
    archiveToggle: 'Compare Excavated Relic R044284 (Pit YH127)',
    archiveTitle: 'Yinxu Pit YH127 · Museum Relic R044284',
    archiveNote: 'Shang diviners followed a strict sequence: inscribe charge -> prepare shell -> drill & fire pit -> ink crack. Your hexagram derives causally from each step you perform.',
    modelTitle: 'Museum 3D model',
    demo: 'Interactive Pit-Drilling & Firing Ritual · Yinxu YH127',
    upwardCrack: 'Rising branch (favorable upward momentum)',
    levelCrack: 'Level branch (steady equilibrium)',
    downwardCrack: 'Downward branch (pause and prepare)',
    steps: ['1.Inscribe', '2.Brush', '3.Fire Pit', '4.Ink Crack', '5.Reading'],
    needQuestion: 'Enter your question first (or pick an example above) to start the divination',
    ritualBasis: (h, sec, p, a) => `Deterministic telemetry: ${h} · ${sec}s firing (${p} cooling pause${p === 1 ? '' : 's'}) -> ${a}° crack`,
    hollowLabels: ['North Pit', 'Dawn Pit', 'Hearth Pit', 'River Pit'],
  },
  fr: {
    dustHint: 'Frottez la carapace pour balayer 3 200 ans de poussière et révéler votre question gravée',
    dustPct: 'Poussière retirée',
    skipDust: 'Passer',
    chargeTitle: 'Étape 1 : Gravez d’abord votre question avant de commencer le rite (Requis)',
    chargePlaceholder: 'ex. Mon voyage se passera-t-il bien ? Pleuvra-t-il ce soir ?',
    chargePresets: ['Ma journée sera-t-elle favorable ?', 'Va-t-il pleuvoir aujourd’hui ?', 'Mon projet avancera-t-il ?'],
    carveBtn: 'Graver la question et ouvrir le rite',
    flipToBack: 'Maintenir ici ou sur une fosse',
    emberPrompt: 'Étape 3 : Choisissez l’une des 4 fosses et maintenez la braise jusqu’à 900 °C !',
    emberHoldHint: 'La fosse choisie et la durée de chauffe déterminent réellement la fissure',
    tempLabel: 'Température',
    inkPrompt: 'Étape 4 : Frottez le long de la fissure pour l’encrer au cinabre !',
    inkDoneHint: 'Encrage cinabre',
    flipFrontBtn: 'Os fissuré ! Voir la fissure au recto',
    restart: 'Nouvelle consultation',
    archiveToggle: 'Comparer la relique R044284 (Fosse YH127)',
    archiveTitle: 'Yinxu Fosse YH127 · Relique R044284',
    archiveNote: 'Le tirage suit l’ordre rituel réel sans aléatoire pur : question -> nettoyage -> chauffe -> encrage.',
    modelTitle: 'Modèle 3D du musée',
    demo: 'Simulation de forage et pyroscapulimancie · Yinxu YH127',
    upwardCrack: 'Branche ascendante (élan favorable)',
    levelCrack: 'Branche horizontale (équilibre stable)',
    downwardCrack: 'Branche descendante (prudence)',
    steps: ['1.Question', '2.Nettoyer', '3.Chauffer', '4.Encrer', '5.Oracle'],
    needQuestion: 'Saisissez d’abord votre question pour démarrer le rituel',
    ritualBasis: (h, sec, p, a) => `Mesure du rite : ${h} · ${sec}s (${p} pause${p === 1 ? '' : 's'}) -> fissure ${a}°`,
    hollowLabels: ['Fosse Nord', 'Fosse Aube', 'Fosse Foyer', 'Fosse Fleuve'],
  },
  de: {
    dustHint: 'Wische über den Panzer, um Staub zu entfernen und deine geritzte Frage freizulegen',
    dustPct: 'Staub entfernt',
    skipDust: 'Überspringen',
    chargeTitle: 'Schritt 1: Ritze zuerst deine Frage ein, bevor das Ritual startet (Pflicht)',
    chargePlaceholder: 'z. B. Gelingt meine Reise heute? Regnet es noch?',
    chargePresets: ['Läuft mein Tag heute gut?', 'Wird es bei mir regnen?', 'Gelingt mein nächster Schritt?'],
    carveBtn: 'Frage einritzen & Ritual beginnen',
    flipToBack: 'Hier oder Mulde gedrückt halten',
    emberPrompt: 'Schritt 3: Wähle eine der 4 Bohrmulden und halte die Glut bis 900 °C!',
    emberHoldHint: 'Deine gewählte Mulde & Heizdauer bestimmen den realen Risswinkel',
    tempLabel: 'Temperatur',
    inkPrompt: 'Schritt 4: Streiche entlang des Risses, um ihn mit Zinnober einzutreiben!',
    inkDoneHint: 'Zinnober-Tusche',
    flipFrontBtn: 'Gerissen! Auf Vorderseite betrachten',
    restart: 'Neuen Panzer vorbereiten',
    archiveToggle: 'Sammlungsstück R044284 (Grube YH127) vergleichen',
    archiveTitle: 'Yinxu Grube YH127 · Fundstück R044284',
    archiveNote: 'Deterministische Auswertung nach echtem Ablauf: Frage -> Reinigung -> Brenngrube -> Zinnober.',
    modelTitle: '3D-Modell des Museums',
    demo: 'Interaktives Bohr- & Brandorakel · Yinxu YH127',
    upwardCrack: 'Aufsteigender Riss (Aufwind)',
    levelCrack: 'Waagerechter Riss (Gleichgewicht)',
    downwardCrack: 'Absteigender Riss (Vorsicht)',
    steps: ['1.Frage', '2.Reinigen', '3.Brennen', '4.Tusche', '5.Deutung'],
    needQuestion: 'Bitte gib zuerst deine Frage ein, um das Orakel zu starten',
    ritualBasis: (h, sec, p, a) => `Ritual-Protokoll: ${h} · ${sec}s (${p} Pausen) -> ${a}° Risswinkel`,
    hollowLabels: ['Nordgrube', 'Ostgrube', 'Herdgrube', 'Flussgrube'],
  },
  es: {
    dustHint: 'Frota el caparazón para retirar el polvo y revelar tu pregunta grabada',
    dustPct: 'Polvo limpiado',
    skipDust: 'Saltar',
    chargeTitle: 'Paso 1: Graba primero tu pregunta antes de iniciar el ritual (Obligatorio)',
    chargePlaceholder: 'ej. ¿Saldrá bien mi viaje hoy? ¿Lloverá esta tarde?',
    chargePresets: ['¿Irá bien mi día hoy?', '¿Lloverá en mi ciudad?', '¿Avanzará mi proyecto?'],
    carveBtn: 'Tallar pregunta e iniciar ritual',
    flipToBack: 'Mantén pulsado aquí o una cavidad',
    emberPrompt: 'Paso 3: Elige una de las 4 cavidades y mantén la brasa hasta 900 °C!',
    emberHoldHint: 'La cavidad elegida y el tiempo de fuego determinan realmente la grieta',
    tempLabel: 'Temperatura',
    inkPrompt: 'Paso 4: Desliza por la grieta para entintarla con cinabrio!',
    inkDoneHint: 'Entintado',
    flipFrontBtn: '¡Agrietado! Ver en el anverso',
    restart: 'Nuevo caparazón',
    archiveToggle: 'Comparar pieza real R044284 (Fosa YH127)',
    archiveTitle: 'Yinxu Fosa YH127 · Pieza R044284',
    archiveNote: 'Lectura determinista ligada al flujo real: pregunta -> limpieza -> fuego -> cinabrio.',
    modelTitle: 'Modelo 3D del museo',
    demo: 'Simulación interactiva de cavidades y fuego · Yinxu YH127',
    upwardCrack: 'Grieta ascendente (impulso positivo)',
    levelCrack: 'Grieta equilibrada (calma)',
    downwardCrack: 'Grieta descendente (cautela)',
    steps: ['1.Pregunta', '2.Limpiar', '3.Fuego', '4.Cinabrio', '5.Oráculo'],
    needQuestion: 'Escribe primero tu pregunta para iniciar la consulta',
    ritualBasis: (h, sec, p, a) => `Registro del rito: ${h} · ${sec}s (${p} pausas) -> grieta ${a}°`,
    hollowLabels: ['Fosa Norte', 'Fosa Alba', 'Fosa Hogar', 'Fosa Río'],
  },
  ja: {
    dustHint: '甲羅をこすって黄土を払い、いま刻んだ問いの亀甲を清めてください',
    dustPct: '清拭',
    skipDust: '省略',
    chargeTitle: '第一歩：まず占いたい問いを入力してください（必須）',
    chargePlaceholder: '例：今日の外出は順調ですか？今夜雨は降りますか？',
    chargePresets: ['今日の運気と天気はどうですか？', '仕事や計画は順調に進みますか？', '旅や移動は安全ですか？'],
    carveBtn: '問いを刻み、儀式を開始（清拭へ）',
    flipToBack: 'ここまたはくぼみを長押し',
    emberPrompt: '第三歩：4つのくぼみから1つを選び、木炭を重ねて900℃まで長押ししてください！',
    emberHoldHint: '選んだ穴・加熱時間・中断回数が実際のひび角度と卦象を決定します',
    tempLabel: '加熱温度',
    inkPrompt: '第四歩：表面のひびの上をなぞり、朱墨で兆紋を浮かび上がらせてください！',
    inkDoneHint: '朱墨入れ',
    flipFrontBtn: '兆紋が走りました！表面を見る',
    restart: '新しい問いと甲片で占う',
    archiveToggle: '所蔵実物 R044284（小屯 YH127）と比較',
    archiveTitle: '殷墟小屯 YH127 · R044284 所蔵資料',
    archiveNote: '偶然ではなく、問い・清拭・選穴加熱の実測経過に従って兆紋と卦象を算出します。',
    modelTitle: '博物館の3Dモデル',
    demo: '双連くぼみ・灼骨儀式の再現 · 殷墟 YH127',
    upwardCrack: '上向きの兆紋（上昇の吉兆）',
    levelCrack: '水平の兆紋（安定した均衡）',
    downwardCrack: '下向きの兆紋（慎重な準備）',
    steps: ['1.刻辞', '2.清拭', '3.施灼', '4.朱墨', '5.判読'],
    needQuestion: '先に占いたい内容を入力（または例文を選択）してから開始してください',
    ritualBasis: (h, sec, p, a) => `実測根拠：${h} · 加熱 ${sec}秒（冷却中断 ${p}回）→ 兆角 ${a}°`,
    hollowLabels: ['左上・天垣穴', '右上・啓明穴', '左下・南離穴', '右下・洹水穴'],
  },
  ru: {
    dustHint: 'Протрите панцирь, чтобы смахнуть пыль и открыть вырезанный вопрос',
    dustPct: 'Очищено',
    skipDust: 'Пропустить',
    chargeTitle: 'Шаг 1: Сначала введите вопрос, прежде чем начать обряд (Обязательно)',
    chargePlaceholder: 'напр.: Удачной ли будет поездка? Пойдёт ли вечером дождь?',
    chargePresets: ['Как сложится мой день?', 'Будет ли сегодня дождь?', 'Продвинется ли мой проект?'],
    carveBtn: 'Вырезать вопрос и начать обряд',
    flipToBack: 'Удерживайте здесь или на лунке',
    emberPrompt: 'Шаг 3: Выберите одну из 4 лунок и удерживайте уголь до 900 °C!',
    emberHoldHint: 'Выбор лунки, время обжига и паузы напрямую определяют угол трещины и гексаграмму',
    tempLabel: 'Температура',
    inkPrompt: 'Шаг 4: Проведите по трещине на лицевой стороне, чтобы проявить её киноварью!',
    inkDoneHint: 'Проявление киноварью',
    flipFrontBtn: 'Трещина есть! Осмотреть на лицевой стороне',
    restart: 'Задать новый вопрос и взять панцирь',
    archiveToggle: 'Сравнить с экспонатом R044284 (яма YH127)',
    archiveTitle: 'Иньсюй, яма YH127 · Экспонат R044284',
    archiveNote: 'Без случайного выбора: гексаграмма и трещина вычисляются из вашего вопроса, выбранной лунки и реального хода обжига.',
    modelTitle: 'Музейная 3D-модель',
    demo: 'Интерактивный обжиг кости · Иньсюй YH127',
    upwardCrack: 'Восходящая ветвь трещины (благоприятный подъём)',
    levelCrack: 'Ровная ветвь (устойчивое равновесие)',
    downwardCrack: 'Нисходящая ветвь (пауза и осторожность)',
    steps: ['1.Вопрос', '2.Очистка', '3.Обжиг', '4.Киноварь', '5.Чтение'],
    needQuestion: 'Сначала введите свой вопрос (или выберите пример), чтобы начать обряд',
    ritualBasis: (h, sec, p, a) => `Данные обряда: ${h} · ${sec} с обжига (пауз: ${p}) → трещина ${a}°`,
    hollowLabels: ['Сев. лунка', 'Вост. лунка', 'Юж. лунка', 'Речная лунка'],
  },
};

type Phase = 'charge' | 'dust' | 'back' | 'cracked' | 'inking' | 'report';

function deterministicHash(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function PyromancyStage({
  lang,
  city,
  weather,
}: {
  lang: LangCode;
  city: CityLocation;
  weather: WeatherSnapshot | null;
}) {
  const t = copy[lang];
  const ui = UI_TEXT[lang];
  const [phase, setPhase] = useState<Phase>('charge');
  const [dustCleared, setDustCleared] = useState(0); // 0..100
  const [question, setQuestion] = useState('');
  const [selectedHollow, setSelectedHollow] = useState<number>(0);
  const [heat, setHeat] = useState(0); // 0..100
  const [heatingActive, setHeatingActive] = useState(false);
  const [draggingEmber, setDraggingEmber] = useState(false);
  const [emberPos, setEmberPos] = useState<{ x: number; y: number } | null>(null);
  const [inkProgress, setInkProgress] = useState(0); // 0..100
  const [burnDurationMs, setBurnDurationMs] = useState(0);
  const [heatPauses, setHeatPauses] = useState(0);
  const [showModel, setShowModel] = useState(false);
  const [rewardedPassesTotal, setRewardedPassesTotal] = useState<number | null>(null);
  const rewardGrantedForRun = useRef(false);

  const shellRef = useRef<HTMLDivElement>(null);
  const lastBrushTick = useRef(0);
  const lastSizzleTick = useRef(0);
  const burnStartedAt = useRef<number | null>(null);
  const wasHeatingRef = useRef(false);
  const heatRef = useRef(0);
  const reverse = phase === 'back' || phase === 'cracked';

  // Physical ember heating & cooling loop (tracks authentic start/pause/duration telemetry)
  useEffect(() => {
    if (phase !== 'back') return;
    if (heatingActive && !wasHeatingRef.current && burnStartedAt.current === null) {
      burnStartedAt.current = Date.now();
    }
    if (!heatingActive && wasHeatingRef.current && heatRef.current > 5 && heatRef.current < 100) {
      setHeatPauses((p) => p + 1);
    }
    wasHeatingRef.current = heatingActive;

    const timer = window.setInterval(() => {
      setHeat((prev) => {
        if (heatingActive) {
          const next = Math.min(100, prev + 3.2);
          heatRef.current = next;
          const now = Date.now();
          if (now - lastSizzleTick.current > 240) {
            lastSizzleTick.current = now;
            playEmberSizzle(next / 100);
          }
          if (next >= 100) {
            const elapsed = burnStartedAt.current ? Math.max(800, now - burnStartedAt.current) : 1850;
            setBurnDurationMs(elapsed);
            setHeatingActive(false);
            setDraggingEmber(false);
            setEmberPos(null);
            playBoneCrackSound();
            playRitualClimax();
            setPhase('cracked');
          }
          return next;
        }
        const cooled = prev > 0 ? Math.max(0, prev - 2.2) : 0;
        heatRef.current = cooled;
        return cooled;
      });
    }, 60);
    return () => window.clearInterval(timer);
  }, [phase, heatingActive]);

  useEffect(() => {
    if (phase !== 'report') {
      rewardGrantedForRun.current = false;
      setRewardedPassesTotal(null);
      return;
    }
    if (rewardGrantedForRun.current) return;
    rewardGrantedForRun.current = true;
    const nowTime = getLocationTime(city, weather);
    const todayKey = formatDateKey(nowTime.year, nowTime.month - 1, nowTime.day);
    const res = awardExcavationPass('divination', todayKey);
    if (res.awarded) {
      setRewardedPassesTotal(res.wallet.totalPasses);
    }
  }, [phase, city, weather]);

  const activeQuestion = question.trim();
  const parsedIntent = useMemo(
    () => parseIntentToShangCharge(activeQuestion || t.chargePresets[0]),
    [activeQuestion, t.chargePresets]
  );

  // 100% causal deterministic crackSeed & angle from user's question + location + chosen hollow + real thermal curve
  const crackSeed = useMemo(() => {
    const dayKey = new Date().toISOString().slice(0, 13);
    const sig = `${activeQuestion}|${city.name}|${dayKey}|h${selectedHollow}|b${Math.round(burnDurationMs / 100)}|p${heatPauses}`;
    return deterministicHash(sig) % 10000;
  }, [activeQuestion, city.name, selectedHollow, burnDurationMs, heatPauses]);

  const crackAngleDeg = useMemo(() => {
    // Base fracture angle shaped deterministically by question intent, chosen drill pit & cooling pauses
    const base = 18 + (crackSeed % 46); // 18..63
    const stabilityAdj = heatPauses === 0 ? 8 : -Math.min(12, heatPauses * 4);
    return Math.max(14, Math.min(72, base + stabilityAdj));
  }, [crackSeed, heatPauses]);

  const report = useMemo(() => {
    if (phase !== 'report' || !activeQuestion) return null;
    return castCompleteOracle({
      name: city.name.split(',')[0],
      birthDate: new Date().toISOString().slice(0, 10),
      lat: city.lat,
      lng: city.lng,
      question: activeQuestion,
      category: parsedIntent.category,
      hollowIndex: selectedHollow,
      crackAngleDeg,
      crackSeed,
      heatPauses,
    });
  }, [phase, activeQuestion, city, parsedIntent.category, selectedHollow, crackAngleDeg, crackSeed, heatPauses]);

  const specificVerdict = useMemo(() => {
    if (!report) return null;
    return buildQuestionSpecificVerdict({
      question: activeQuestion,
      polarity: report.polarity,
      lang,
      weather,
      cityName: city.name,
      system: 'pyromancy',
      basisDetail: report.shangBasis,
    });
  }, [report, activeQuestion, lang, weather, city.name]);

  const detectHollowAtPoint = (clientX: number, clientY: number): number | null => {
    const rect = shellRef.current?.getBoundingClientRect();
    if (!rect) return null;
    const rx = ((clientX - rect.left) / rect.width) * 100;
    const ry = ((clientY - rect.top) / rect.height) * 100;
    for (const h of HOLLOW_POSITIONS) {
      const hx = parseFloat(h.left);
      const hy = parseFloat(h.top);
      if (Math.hypot(rx - hx, ry - hy) < 16) return h.id;
    }
    return null;
  };

  const handleDustScrub = () => {
    if (phase !== 'dust') return;
    const now = Date.now();
    if (now - lastBrushTick.current > 180) {
      lastBrushTick.current = now;
      playBrushSweep();
    }
    setDustCleared((prev) => {
      const next = Math.min(100, prev + 2.8);
      if (next >= 100) {
        playChiselTick();
        setPhase('back');
      }
      return next;
    });
  };

  const handleInkStroke = () => {
    if (phase !== 'inking') return;
    const now = Date.now();
    if (now - lastBrushTick.current > 160) {
      lastBrushTick.current = now;
      playBrushSweep();
    }
    setInkProgress((prev) => {
      const next = Math.min(100, prev + 4.5);
      if (next >= 100) {
        playSealStamp();
        playRitualClimax();
        setPhase('report');
      }
      return next;
    });
  };

  const resetAll = () => {
    playChiselTick();
    setPhase('charge');
    setDustCleared(0);
    setHeat(0);
    setHeatingActive(false);
    setDraggingEmber(false);
    setEmberPos(null);
    setInkProgress(0);
    setBurnDurationMs(0);
    setHeatPauses(0);
    burnStartedAt.current = null;
    wasHeatingRef.current = false;
    heatRef.current = 0;
  };

  const tempC = Math.round(28 + (heat / 100) * 872);
  const currentStepIdx = phase === 'charge' ? 0 : phase === 'dust' ? 1 : phase === 'back' || phase === 'cracked' ? 2 : phase === 'inking' ? 3 : 4;
  // Crack placement & branch angle genuinely reflect selectedHollow (left/right, top/bottom) and thermal angle
  const branchOriginY = selectedHollow >= 2 ? 79 : 61;
  const branchLeft = selectedHollow % 2 === 0;
  const branchDy = crackAngleDeg >= 42 ? -Math.round((crackAngleDeg - 26) * 0.38) : crackAngleDeg >= 24 ? -1 : Math.round((28 - crackAngleDeg) * 0.9);
  const branchDx = branchLeft ? -16 : 16;
  const crackPathD = `M60 35 L59 54 L61 ${branchOriginY} L58 92 L60 105 M61 ${branchOriginY} L${61 + branchDx} ${branchOriginY + branchDy}`;

  return (
    <div className="space-y-4 lg:space-y-0 lg:grid lg:grid-cols-12 lg:gap-x-7 lg:gap-y-5 lg:items-start pb-6 text-sm text-[#EDE6D6]">
      {/* Authentic 5-Step Shang Divination Sequence Bar */}
      <ol className="lg:col-span-12 grid grid-cols-5 gap-1 lg:gap-2 rounded-xl border border-[#C8A25A]/20 bg-black/35 p-1.5 text-[10px] lg:text-xs text-center">
        {t.steps.map((label, idx) => (
          <li
            key={label}
            className={`rounded-lg py-1 px-0.5 truncate transition ${
              idx === currentStepIdx
                ? 'bg-[#C8A25A]/25 text-[#FFD97D] font-semibold border border-[#C8A25A]/45'
                : idx < currentStepIdx
                  ? 'text-[#C8A25A]/80'
                  : 'text-[#8F8676]'
            }`}
          >
            {label}
          </li>
        ))}
      </ol>

      {phase === 'charge' && (
        <div className="lg:col-span-7 lg:col-start-6 lg:row-start-2 space-y-3 rounded-2xl border border-[#C8A25A]/25 bg-[#121114]/80 p-4 lg:p-5">
          <label htmlFor="pyro-question" className="block text-xs font-semibold text-[#FFD97D]">
            {t.chargeTitle}
          </label>
          <textarea
            id="pyro-question"
            rows={2}
            maxLength={160}
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder={t.chargePlaceholder}
            className="w-full rounded-xl border border-[#C8A25A]/30 bg-black/60 p-2.5 text-sm text-[#EDE6D6] outline-none focus:border-[#FFD97D]"
          />
          <div className="flex flex-wrap gap-1.5">
            {t.chargePresets.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => {
                  playChiselTick();
                  setQuestion(preset);
                }}
                className="rounded-full border border-[#C8A25A]/25 bg-white/[0.03] px-2.5 py-1 text-[11px] text-[#C7BBA7] hover:text-[#FFD97D] cursor-pointer"
              >
                {preset}
              </button>
            ))}
          </div>
          {!activeQuestion && (
            <p className="text-[11px] text-[#C8A25A]/80">{t.needQuestion}</p>
          )}
          <button
            type="button"
            disabled={!activeQuestion}
            onClick={() => {
              playChiselTick();
              setPhase('dust');
            }}
            className="flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#C8A25A] px-4 py-2 font-semibold text-[#110D0B] cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
            {t.carveBtn}
          </button>
        </div>
      )}

      <figure
        data-cursor={phase === 'back' ? 'burn' : phase === 'dust' || phase === 'inking' ? 'carve' : 'loupe'}
        className="relative mx-auto max-w-sm lg:max-w-[440px] lg:w-full lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:row-span-3 overflow-hidden rounded-2xl border border-[#C8A25A]/20 bg-[radial-gradient(ellipse_at_center,rgba(200,162,90,0.12)_0%,rgba(14,11,13,0.22)_62%,transparent_94%)]"
      >
        <AmbientVideoLayer src="./videos/pyromancy-ember.mp4" opacityClass={heatingActive ? 'opacity-70' : 'opacity-40'} />

        <motion.div
          ref={shellRef}
          animate={{
            rotateY: reverse ? 180 : 0,
            x: heatingActive && heat > 35 ? [0, -1.5, 1.5, -1, 1, 0] : 0,
          }}
          transition={{
            rotateY: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
            x: { repeat: heatingActive ? Infinity : 0, duration: 0.14 },
          }}
          style={{ transformStyle: 'preserve-3d', touchAction: phase === 'dust' || phase === 'back' || phase === 'inking' ? 'none' : 'auto' }}
          onPointerMove={(e) => {
            if (phase === 'dust') handleDustScrub();
            if (phase === 'inking') handleInkStroke();
            if (phase === 'back' && draggingEmber) {
              const rect = shellRef.current?.getBoundingClientRect();
              if (rect) {
                setEmberPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
              }
              const hit = detectHollowAtPoint(e.clientX, e.clientY);
              if (hit !== null) {
                setSelectedHollow(hit);
                setHeatingActive(true);
              } else {
                setHeatingActive(false);
              }
            }
          }}
          onPointerUp={() => {
            setDraggingEmber(false);
            setHeatingActive(false);
            setEmberPos(null);
          }}
          onPointerLeave={() => {
            if (draggingEmber) {
              setDraggingEmber(false);
              setEmberPos(null);
            }
            setHeatingActive(false);
          }}
          className="relative aspect-[6/7] select-none"
        >
          <img
            src="./assets/tortoise-plastron.png"
            alt=""
            draggable={false}
            className={`absolute inset-0 h-full w-full object-contain p-3 transition duration-500 drop-shadow-[0_14px_30px_rgba(0,0,0,0.75)] drop-shadow-[0_0_24px_rgba(200,162,90,0.18)] ${
              reverse ? 'scale-x-[-1] brightness-75' : 'brightness-100'
            }`}
          />

          {/* Act 1: Loess dust layer scrubbed away dynamically */}
          {phase === 'dust' && (
            <div
              className="absolute inset-[12%] rounded-[44%] bg-[radial-gradient(circle,#a6855d_20%,#785a3a_75%,transparent_100%)] blur-lg transition-opacity cursor-grab active:cursor-grabbing"
              style={{ opacity: Math.max(0.05, (1 - dustCleared / 100) * 0.85) }}
            />
          )}

          {/* Act 1/2: Inscribed Charge Text watermark visible after question entered */}
          {!reverse && activeQuestion && (
            <div className="pointer-events-none absolute inset-x-10 top-6 text-center font-serif-cn text-xs tracking-widest text-[#FFD97D]/70">
              {parsedIntent.shangChargeZh}
            </div>
          )}

          {/* Act 3: 4 Backside Double-Linked Drill Hollows + Thermal Charring + Sparks */}
          {reverse &&
            HOLLOW_POSITIONS.map((h) => {
              const active = selectedHollow === h.id;
              const pitHeat = active ? heat : 0;
              return (
                <button
                  key={h.id}
                  type="button"
                  data-cursor="burn"
                  onPointerDown={(e) => {
                    e.stopPropagation();
                    setSelectedHollow(h.id);
                    setHeatingActive(true);
                  }}
                  onPointerUp={() => setHeatingActive(false)}
                  style={{ left: h.left, top: h.top, transform: 'translate(-50%, -50%) scaleX(-1)' }}
                  className={`absolute flex items-center gap-1 rounded-full p-2 transition cursor-pointer ${
                    active ? 'ring-1 ring-[#FFD97D]/60 bg-black/35' : 'bg-black/20 hover:bg-black/35'
                  }`}
                >
                  <span className="h-7 w-2.5 rounded-full border border-[#A68A58] bg-black/80 shadow-inner" />
                  <span
                    style={{
                      boxShadow: pitHeat > 0 ? `0 0 ${8 + pitHeat / 2.2}px #f97316, inset 0 0 8px #fde047` : undefined,
                      background: pitHeat > 0 ? `rgba(249, 115, 22, ${0.25 + pitHeat / 120})` : undefined,
                    }}
                    className="h-4 w-2.5 rounded-full border border-[#FFD97D]/80 bg-black/70"
                  />
                </button>
              );
            })}

          {/* Sparks burst when heat > 45% */}
          {reverse && heatingActive && heat > 30 && (
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              {Array.from({ length: 8 }).map((_, idx) => (
                <motion.span
                  key={idx}
                  initial={{ opacity: 0.9, y: 0, x: 0, scale: 1 }}
                  animate={{
                    opacity: 0,
                    y: -35 - (idx % 4) * 14,
                    x: (idx % 2 === 0 ? 1 : -1) * (10 + idx * 4),
                    scale: 0.2,
                  }}
                  transition={{ repeat: Infinity, duration: 0.6 + (idx % 3) * 0.2, delay: idx * 0.08 }}
                  style={{
                    left: HOLLOW_POSITIONS[selectedHollow].left,
                    top: HOLLOW_POSITIONS[selectedHollow].top,
                  }}
                  className="absolute h-1.5 w-1.5 rounded-full bg-[#FFD97D] shadow-[0_0_8px_#f97316]"
                />
              ))}
            </div>
          )}

          {/* Dragged Ember Rod visual tracking pointer */}
          {phase === 'back' && draggingEmber && emberPos && (
            <div
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: emberPos.x, top: emberPos.y, transform: 'translate(-50%, -50%) scaleX(-1)' }}
            >
              <div className="h-5 w-5 rounded-full bg-[#ff7b29] shadow-[0_0_24px_#ff5500,0_0_8px_#fff2a6] animate-pulse" />
            </div>
          )}

          {/* Act 4 & 5: Front Crack — trunk height & branch inclination strictly follow burned pit & physical heat angle */}
          {(phase === 'inking' || phase === 'report') && (
            <svg aria-hidden="true" viewBox="0 0 120 140" className="pointer-events-none absolute inset-0 h-full w-full">
              {/* Pale base crack fissure */}
              <path
                d={crackPathD}
                fill="none"
                stroke="rgba(220,210,195,0.45)"
                strokeWidth="1.6"
                strokeDasharray="2 2"
              />
              {/* Vermilion cinnabar inked overlay progressive draw */}
              <motion.path
                d={crackPathD}
                fill="none"
                stroke="#F26B3A"
                strokeWidth="2.1"
                strokeLinecap="round"
                style={{ filter: 'drop-shadow(0 0 6px rgba(242,107,58,0.8))' }}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: phase === 'report' ? 1 : inkProgress / 100 }}
                transition={{ duration: 0.2 }}
              />
            </svg>
          )}
        </motion.div>

        <figcaption className="relative border-t border-[#C8A25A]/15 bg-[#0A090A]/55 backdrop-blur-sm px-3 py-2 flex items-center justify-between text-[11px] text-[#B8AB91]">
          <span>{t.demo}</span>
          {phase === 'back' && (
            <span className="font-mono text-[#FFD97D]">
              {t.tempLabel}: {tempC}°C ({Math.round(heat)}%)
            </span>
          )}
        </figcaption>
      </figure>

      {/* Interactive Controls per Ritual Act */}
      {phase === 'dust' && (
        <div className="lg:col-span-7 lg:col-start-6 lg:row-start-2 space-y-2 rounded-xl border border-[#C8A25A]/25 bg-black/40 p-3 lg:p-5 text-center">
          <p className="text-xs text-[#E5C986]">{t.dustHint}</p>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <div className="h-full bg-[#C8A25A] transition-all duration-150" style={{ width: `${dustCleared}%` }} />
          </div>
          <div className="flex items-center justify-between text-[11px] text-[#9E9382]">
            <span>
              {t.dustPct}: {Math.round(dustCleared)}%
            </span>
            <button
              type="button"
              onClick={() => {
                playChiselTick();
                setDustCleared(100);
                setPhase('back');
              }}
              className="underline hover:text-[#FFD97D] cursor-pointer"
            >
              {t.skipDust} →
            </button>
          </div>
        </div>
      )}

      {phase === 'back' && (
        <div className="lg:col-span-7 lg:col-start-6 lg:row-start-2 space-y-3 rounded-2xl border border-[#C8A25A]/30 bg-[#141112]/90 p-3.5 lg:p-5 text-center">
          <p className="text-xs leading-relaxed text-[#FFD97D]">{t.emberPrompt}</p>
          <div className="h-2 w-full overflow-hidden rounded-full bg-black/60 border border-[#C8A25A]/25">
            <div
              className="h-full bg-gradient-to-r from-[#C8A25A] via-[#f97316] to-[#fde047] transition-all duration-75"
              style={{ width: `${heat}%` }}
            />
          </div>
          {/* Draggable / Holdable Ember Handle */}
          <div className="flex flex-col items-center gap-2 pt-1">
            <button
              type="button"
              data-cursor="burn"
              onPointerDown={() => {
                setDraggingEmber(true);
                setHeatingActive(true);
              }}
              onPointerUp={() => {
                setDraggingEmber(false);
                setHeatingActive(false);
              }}
              className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-semibold transition cursor-grab active:cursor-grabbing select-none ${
                heatingActive
                  ? 'border-[#fde047] bg-[#f97316]/30 text-[#fff3b0] shadow-[0_0_24px_rgba(249,115,22,0.5)] scale-105'
                  : 'border-[#f97316]/50 bg-[#f97316]/15 text-[#FFD97D] hover:bg-[#f97316]/25'
              }`}
            >
              <Flame className="h-4 w-4 text-[#f97316]" aria-hidden="true" />
              {tempC}°C · {heatingActive ? `${Math.round(heat)}%` : t.flipToBack}
            </button>
            <span className="text-[11px] text-[#9E9382]">{t.emberHoldHint}</span>
          </div>
        </div>
      )}

      {phase === 'cracked' && (
        <button
          type="button"
          onClick={() => {
            playChiselTick();
            setPhase('inking');
          }}
          className="lg:col-span-7 lg:col-start-6 lg:row-start-2 flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#C8A25A] px-4 py-2 font-semibold text-[#110D0B] cursor-pointer"
        >
          <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
          {t.flipFrontBtn}
        </button>
      )}

      {phase === 'inking' && (
        <div className="lg:col-span-7 lg:col-start-6 lg:row-start-2 space-y-2 rounded-xl border border-[#F26B3A]/40 bg-[#1a1110]/85 p-3.5 lg:p-5 text-center">
          <p className="flex items-center justify-center gap-1.5 text-xs text-[#FFD97D]">
            <PenTool className="h-3.5 w-3.5 text-[#F26B3A]" aria-hidden="true" />
            {t.inkPrompt}
          </p>
          <div className="h-2 w-full overflow-hidden rounded-full bg-black/60">
            <div className="h-full bg-[#F26B3A] transition-all duration-100" style={{ width: `${inkProgress}%` }} />
          </div>
          <div className="flex items-center justify-between text-[11px] text-[#C7BBA7]">
            <span>
              {t.inkDoneHint}: {Math.round(inkProgress)}%
            </span>
            <button
              type="button"
              onClick={() => {
                playSealStamp();
                setInkProgress(100);
                setPhase('report');
              }}
              className="underline hover:text-[#FFD97D] cursor-pointer"
            >
              {ui.inkCrackBtn} →
            </button>
          </div>
        </div>
      )}

      {phase === 'report' && report && (
        <section className="lg:col-span-7 lg:col-start-6 lg:row-start-2 relative space-y-4 rounded-2xl border border-[#C8A25A]/25 bg-[#121114]/90 p-4 lg:p-5">
          {/* Top Question-Specific Answer + Classical Shang Basis */}
          <div className="relative space-y-2 rounded-xl border border-[#FFD97D]/30 bg-[#C8A25A]/[0.09] p-3.5 overflow-hidden">
            <span
              aria-hidden="true"
              className="pointer-events-none select-none absolute top-2.5 right-2.5 border border-[#E04F33]/75 bg-[#9E2B1C]/25 px-1.5 py-0.5 rounded text-[10px] font-serif-cn tracking-widest text-[#FF7A59] animate-seal-stamp"
            >
              卜契
            </span>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#FFD97D] pr-12">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{ui.plainHeader}</span>
            </div>
            <p className="text-sm font-medium leading-relaxed text-[#EDE6D6]">
              {specificVerdict ? specificVerdict.headline : report.plainTakeaway[lang]}
            </p>
            <p className="text-xs leading-relaxed text-[#D7C6A5]">
              {specificVerdict ? specificVerdict.rationale : report.shangBasis[lang]}
            </p>
            <p className="border-t border-[#C8A25A]/20 pt-2 text-[11px] text-[#B8AB91]">
              {getPlainWeatherSummary(weather, city.name, lang)}
            </p>
            {rewardedPassesTotal !== null && (
              <p className="rounded-lg border border-[#FFD97D]/40 bg-[#C8A25A]/15 px-2.5 py-1.5 text-[11px] font-medium text-[#FFD97D]">
                {PASS_REWARD_COPY[lang].awardedDivination(rewardedPassesTotal)}
              </p>
            )}
          </div>

          {/* Primary Shang Crack + Charge Details */}
          <div className="space-y-1.5 text-xs text-[#D7C6A5]">
            <p className="font-serif-cn text-base text-[#E5C986]">
              {report.shangPreface}「{parsedIntent.shangChargeZh}」
            </p>
            <p>
              {report.crackInclination === 'upward'
                ? t.upwardCrack
                : report.crackInclination === 'level'
                  ? t.levelCrack
                  : t.downwardCrack}{' '}
              ({crackAngleDeg}°)
            </p>
            <p className="text-[#A89F8D]">{report.crackReading[lang]}</p>
            <p className="rounded-lg border border-[#C8A25A]/20 bg-black/35 px-2.5 py-1.5 text-[11px] text-[#C8A25A]">
              {t.ritualBasis(
                t.hollowLabels[selectedHollow],
                ((burnDurationMs || 1850) / 1000).toFixed(1),
                heatPauses,
                crackAngleDeg
              )}
            </p>
          </div>

          {/* Secondary Later Bagua Cross-Reference (Explicitly marked as post-Shang companion) */}
          <details className="space-y-2 border-t border-[#C8A25A]/20 pt-3">
            <summary className="cursor-pointer text-[11px] uppercase tracking-wider text-[#C8A25A]">
              {ui.baguaFlowLabel}
            </summary>
            <div className="mt-2.5 space-y-2">
              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <div className="rounded-xl bg-black/45 p-2.5 space-y-1.5">
                  <p className="text-[#A89F8D]">{ui.presentHexLabel}</p>
                  <p className="font-semibold text-[#FFD97D]">
                    #{report.hexagram.number} · {report.hexagram.titles[lang]}
                  </p>
                  {[...TRIGRAMS[report.hexagram.upper].bits, ...TRIGRAMS[report.hexagram.lower].bits].map((yang, i) => (
                    <div key={i} className={`flex gap-1.5 ${6 - i === report.movingLine ? 'text-[#F26B3A]' : 'text-[#E0C17E]'}`}>
                      <span className="h-1 flex-1 rounded bg-current" />
                      {!yang && <span className="h-1 flex-1 rounded bg-current" />}
                    </div>
                  ))}
                </div>
                <div className="rounded-xl bg-black/45 p-2.5 space-y-1.5">
                  <p className="text-[#A89F8D]">{ui.futureHexLabel}</p>
                  <p className="font-semibold text-[#FFD97D]">
                    #{report.transformedHexagram.number} · {report.transformedHexagram.titles[lang]}
                  </p>
                  {[...TRIGRAMS[report.transformedHexagram.upper].bits, ...TRIGRAMS[report.transformedHexagram.lower].bits].map(
                    (yang, i) => (
                      <div key={i} className="flex gap-1.5 text-[#E0C17E]">
                        <span className="h-1 flex-1 rounded bg-current" />
                        {!yang && <span className="h-1 flex-1 rounded bg-current" />}
                      </div>
                    )
                  )}
                </div>
              </div>
              <p className="text-xs font-medium text-[#E5C986]">{report.tiYongLabel[lang]}</p>
              <p className="text-xs leading-relaxed text-[#C7BBA7]">{report.plainBaguaExplain[lang]}</p>
            </div>
          </details>

          <button type="button" onClick={resetAll} className="inline-flex items-center gap-2 text-xs text-[#E0C17E] cursor-pointer">
            <RotateCcw aria-hidden="true" className="h-4 w-4" /> {t.restart}
          </button>
        </section>
      )}

      {/* Historical Museum Reference (YH127 R044284) */}
      <details className="lg:col-span-7 lg:col-start-6 lg:row-start-3 rounded-xl border border-[#C8A25A]/20 p-3 text-xs text-[#BAAD99]">
        <summary className="cursor-pointer text-[#E0C17E]">{t.archiveToggle}</summary>
        <div className="mt-2.5 space-y-2">
          <p className="font-semibold text-[#EDE6D6]">{t.archiveTitle}</p>
          <p lang="zh-Hant" className="font-serif-cn text-[#E0C17E]">辛酉卜，賓貞各化翦。</p>
          <p className="leading-relaxed">{t.archiveNote}</p>
          <button
            type="button"
            className="text-xs text-[#FFD97D] underline cursor-pointer"
            aria-expanded={showModel}
            onClick={() => setShowModel(!showModel)}
          >
            {t.modelTitle}
          </button>
          {showModel && (
            <iframe
              title={t.modelTitle}
              src={MODEL}
              allowFullScreen
              loading="lazy"
              className="aspect-[4/3] w-full rounded-xl border border-[#C8A25A]/25"
            />
          )}
          <a href={ARCHIVE} target="_blank" rel="noreferrer" className="block text-[#B8AB91] underline">
            R044284 · Academia Sinica
          </a>
        </div>
      </details>
    </div>
  );
}
