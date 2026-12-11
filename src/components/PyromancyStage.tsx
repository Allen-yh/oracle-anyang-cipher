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
import { getPlainWeatherSummary, parseIntentToShangCharge } from '../utils/geoAndIntent';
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
  }
> = {
  zh: {
    dustHint: '用手指或鼠标在龟甲上来回擦拭，拂去安阳三千年黄土',
    dustPct: '清尘进度',
    skipDust: '跳过拂尘',
    chargeTitle: '刻下你想占问的事（支持任意问题）',
    chargePlaceholder: '例如：今天出门顺利吗？今晚会下雨吗？接下来的决定可行吗？',
    chargePresets: ['今日出门与晴雨如何？', '近期事业抉择能顺遂吗？', '辛酉日问事吉凶如何？'],
    carveBtn: '执刀刻辞于甲，翻至背面',
    flipToBack: '翻至背面双联钻凿',
    emberPrompt: '拖起下方红热炭棒，按住任意一处「浅凿钻穴」不放，蓄热至 900℃ 裂骨！',
    emberHoldHint: '松手会降温 · 亦可直接长按任意钻穴施灼',
    tempLabel: '灼穴温度',
    inkPrompt: '翻回正面：请用手指/鼠标沿着虚暗「卜」字裂纹反复涂抹，完成「施朱致墨」显兆！',
    inkDoneHint: '致墨完成进度',
    flipFrontBtn: '翻回正面看卜兆',
    restart: '另请一甲重新施灼',
    archiveToggle: '对照馆藏真迹 R044284（小屯 YH127）',
    archiveTitle: '殷墟小屯 YH127 · R044284 馆藏实证',
    archiveNote: '商王问一件事常于甲面左右「正反双贞」各灼五次对比裂纹强弱。此处既可体验个人问卜，也可旋转查看中研院馆藏 3D 实物模型。',
    modelTitle: '馆藏三维模型',
    demo: '钻凿施灼交互模拟 · 依据殷墟 YH127 双联钻凿礼制',
    upwardCrack: '兆枝昂扬（主进取有成）',
    levelCrack: '兆枝平舒（主稳中求进）',
    downwardCrack: '兆枝沉敛（宜蓄力再行）',
  },
  en: {
    dustHint: 'Rub back and forth across the shell to brush away 3,200 years of Anyang loess',
    dustPct: 'Dust cleared',
    skipDust: 'Skip brushing',
    chargeTitle: 'Carve Your Question Onto the Plastron',
    chargePlaceholder: 'Ask freely—e.g. Will my trip go smoothly today? Should I launch this project?',
    chargePresets: ['Will my plans go smoothly today?', 'Will it rain where I am?', 'What does this week hold for work?'],
    carveBtn: 'Inscribe & Turn to Back Hollows',
    flipToBack: 'Turn to Back',
    emberPrompt: 'Drag the glowing ember rod onto any of the 4 shallow drill hollows & HOLD until 900°C to crack!',
    emberHoldHint: 'Releasing cools the pit · Or press & hold directly on any hollow',
    tempLabel: 'Pit Temperature',
    inkPrompt: 'Turned to front: rub along the faint oracle crack to ink it with vermilion cinnabar!',
    inkDoneHint: 'Vermilion inking',
    flipFrontBtn: 'Turn to Front & Inspect Crack',
    restart: 'Prepare a New Plastron',
    archiveToggle: 'Compare Excavated Relic R044284 (Pit YH127)',
    archiveTitle: 'Yinxu Pit YH127 · Museum Relic R044284',
    archiveNote: 'Shang diviners carved both positive and negative phrasings across the shell to compare crack poise. Inspect the 3D museum specimen below.',
    modelTitle: 'Museum 3D model',
    demo: 'Interactive Pit-Drilling & Firing Ritual · Yinxu YH127',
    upwardCrack: 'Rising branch (favorable upward momentum)',
    levelCrack: 'Level branch (steady equilibrium)',
    downwardCrack: 'Downward branch (pause and prepare)',
  },
  fr: {
    dustHint: 'Frottez la carapace pour balayer 3 200 ans de poussière d’Anyang',
    dustPct: 'Poussière retirée',
    skipDust: 'Passer',
    chargeTitle: 'Gravez votre question sur la carapace',
    chargePlaceholder: 'ex. Mon voyage se passera-t-il bien ? Pleuvra-t-il ce soir ?',
    chargePresets: ['Ma journée sera-t-elle favorable ?', 'Va-t-il pleuvoir aujourd’hui ?', 'Mon projet avancera-t-il ?'],
    carveBtn: 'Graver & Retourner vers les cavités',
    flipToBack: 'Retourner au verso',
    emberPrompt: 'Glissez la braise sur l’une des 4 fosses et MAINTENEZ jusqu’à 900 °C !',
    emberHoldHint: 'Relâcher refroidit la fosse · Maintenez aussi directement une fosse',
    tempLabel: 'Température',
    inkPrompt: 'Au recto : frottez le long de la fissure pour l’encrer au cinabre !',
    inkDoneHint: 'Encrage cinabre',
    flipFrontBtn: 'Voir la fissure au recto',
    restart: 'Nouvelle carapace',
    archiveToggle: 'Comparer la relique R044284 (Fosse YH127)',
    archiveTitle: 'Yinxu Fosse YH127 · Relique R044284',
    archiveNote: 'Les devins Shang comparaient les fissures en positif et négatif. Explorez le modèle 3D conservé.',
    modelTitle: 'Modèle 3D du musée',
    demo: 'Simulation de forage et pyroscapulimancie · Yinxu YH127',
    upwardCrack: 'Branche ascendante (élan favorable)',
    levelCrack: 'Branche horizontale (équilibre stable)',
    downwardCrack: 'Branche descendante (prudence)',
  },
  de: {
    dustHint: 'Wische über den Panzer, um 3.200 Jahre Staub fortzubürsten',
    dustPct: 'Staub entfernt',
    skipDust: 'Überspringen',
    chargeTitle: 'Ritze deine eigene Frage in den Panzer',
    chargePlaceholder: 'z. B. Gelingt meine Reise heute? Regnet es noch?',
    chargePresets: ['Läuft mein Tag heute gut?', 'Wird es bei mir regnen?', 'Gelingt mein nächster Schritt?'],
    carveBtn: 'Einritzen & zur Rückseite drehen',
    flipToBack: 'Zur Rückseite drehen',
    emberPrompt: 'Ziehe die Glut auf eine der 4 Bohrmulden und HALTE sie bis 900 °C gedrückt!',
    emberHoldHint: 'Loslassen kühlt ab · Oder direkt eine Mulde gedrückt halten',
    tempLabel: 'Temperatur',
    inkPrompt: 'Vorderseite: Streiche entlang des Risses, um ihn mit Zinnober einzutreiben!',
    inkDoneHint: 'Zinnober-Tusche',
    flipFrontBtn: 'Riss auf Vorderseite ansehen',
    restart: 'Neuen Panzer vorbereiten',
    archiveToggle: 'Sammlungsstück R044284 (Grube YH127) vergleichen',
    archiveTitle: 'Yinxu Grube YH127 · Fundstück R044284',
    archiveNote: 'Shang-Seher ritzten positive und negative Fragen paarweise. Betrachte unten das 3D-Museumsmodell.',
    modelTitle: '3D-Modell des Museums',
    demo: 'Interaktives Bohr- & Brandorakel · Yinxu YH127',
    upwardCrack: 'Aufsteigender Riss (Aufwind)',
    levelCrack: 'Waagerechter Riss (Gleichgewicht)',
    downwardCrack: 'Absteigender Riss (Vorsicht)',
  },
  es: {
    dustHint: 'Frota sobre el caparazón para limpiar 3.200 años de polvo de Anyang',
    dustPct: 'Polvo limpiado',
    skipDust: 'Saltar',
    chargeTitle: 'Talla tu propia pregunta en el hueso',
    chargePlaceholder: 'ej. ¿Saldrá bien mi viaje hoy? ¿Lloverá esta tarde?',
    chargePresets: ['¿Irá bien mi día hoy?', '¿Lloverá en mi ciudad?', '¿Avanzará mi proyecto?'],
    carveBtn: 'Tallar y girar hacia las cavidades',
    flipToBack: 'Girar al reverso',
    emberPrompt: 'Arrastra la brasa sobre una de las 4 cavidades y MANTÉN pulsado hasta 900 °C!',
    emberHoldHint: 'Soltar enfría · También puedes mantener pulsada una cavidad',
    tempLabel: 'Temperatura',
    inkPrompt: 'Anverso: desliza el dedo por la grieta para entintarla con cinabrio!',
    inkDoneHint: 'Entintado',
    flipFrontBtn: 'Volver al anverso',
    restart: 'Nuevo caparazón',
    archiveToggle: 'Comparar pieza real R044284 (Fosa YH127)',
    archiveTitle: 'Yinxu Fosa YH127 · Pieza R044284',
    archiveNote: 'Los adivinos Shang comparaban grietas en forma afirmativa y negativa. Explora el modelo 3D abajo.',
    modelTitle: 'Modelo 3D del museo',
    demo: 'Simulación interactiva de cavidades y fuego · Yinxu YH127',
    upwardCrack: 'Grieta ascendente (impulso positivo)',
    levelCrack: 'Grieta equilibrada (calma)',
    downwardCrack: 'Grieta descendente (cautela)',
  },
  ja: {
    dustHint: '甲羅の上を何度もこすって、三千年前の黄土を払い落としてください',
    dustPct: '清拭',
    skipDust: '省略',
    chargeTitle: '亀甲にあなたの問いを刻む',
    chargePlaceholder: '例：今日の外出は順調ですか？今夜雨は降りますか？',
    chargePresets: ['今日の運気と天気はどうですか？', '仕事や計画は順調に進みますか？', '旅や移動は安全ですか？'],
    carveBtn: '問いを刻み、裏面のくぼみへ返す',
    flipToBack: '裏面へ返す',
    emberPrompt: '下の燃える木炭を4つのくぼみの1つに重ねて長押しし、900℃でひびを走らせてください！',
    emberHoldHint: '離すと冷めます・くぼみを直接長押ししても施灼できます',
    tempLabel: '加熱温度',
    inkPrompt: '表面：かすかなひびの上を指でなぞり、朱墨で兆紋を浮かび上がらせてください！',
    inkDoneHint: '朱墨入れ',
    flipFrontBtn: '表面へ返して兆紋を見る',
    restart: '新しい甲片で占う',
    archiveToggle: '所蔵実物 R044284（小屯 YH127）と比較',
    archiveTitle: '殷墟小屯 YH127 · R044284 所蔵資料',
    archiveNote: '商代の占いは肯定・否定を左右に刻み比較しました。下から実際の3Dモデルを確認できます。',
    modelTitle: '博物館の3Dモデル',
    demo: '双連くぼみ・灼骨儀式の再現 · 殷墟 YH127',
    upwardCrack: '上向きの兆紋（上昇の吉兆）',
    levelCrack: '水平の兆紋（安定した均衡）',
    downwardCrack: '下向きの兆紋（慎重な準備）',
  },
};

type Phase = 'dust' | 'charge' | 'back' | 'cracked' | 'inking' | 'report';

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
  const [phase, setPhase] = useState<Phase>('dust');
  const [dustCleared, setDustCleared] = useState(0); // 0..100
  const [question, setQuestion] = useState('');
  const [selectedHollow, setSelectedHollow] = useState<number>(0);
  const [heat, setHeat] = useState(0); // 0..100
  const [heatingActive, setHeatingActive] = useState(false);
  const [draggingEmber, setDraggingEmber] = useState(false);
  const [emberPos, setEmberPos] = useState<{ x: number; y: number } | null>(null);
  const [inkProgress, setInkProgress] = useState(0); // 0..100
  const [crackSeed, setCrackSeed] = useState(() => Math.floor(Math.random() * 10000));
  const [showModel, setShowModel] = useState(false);

  const shellRef = useRef<HTMLDivElement>(null);
  const lastBrushTick = useRef(0);
  const lastSizzleTick = useRef(0);
  const reverse = phase === 'back' || phase === 'cracked';

  // Physical ember heating & cooling loop (requires genuine holding!)
  useEffect(() => {
    if (phase !== 'back') return;
    const timer = window.setInterval(() => {
      setHeat((prev) => {
        if (heatingActive) {
          const next = Math.min(100, prev + 3.2);
          const now = Date.now();
          if (now - lastSizzleTick.current > 240) {
            lastSizzleTick.current = now;
            playEmberSizzle(next / 100);
          }
          if (next >= 100) {
            setHeatingActive(false);
            setDraggingEmber(false);
            setEmberPos(null);
            playBoneCrackSound();
            playRitualClimax();
            setPhase('cracked');
          }
          return next;
        }
        return prev > 0 ? Math.max(0, prev - 2.2) : 0;
      });
    }, 60);
    return () => window.clearInterval(timer);
  }, [phase, heatingActive]);

  const parsedIntent = useMemo(
    () => parseIntentToShangCharge(question || t.chargePresets[0]),
    [question, t.chargePresets]
  );

  const crackAngleDeg = useMemo(() => {
    const raw = 22 + ((crackSeed + selectedHollow * 19) % 52);
    return raw;
  }, [crackSeed, selectedHollow]);

  const report = useMemo(() => {
    if (phase !== 'report') return null;
    return castCompleteOracle({
      name: city.name.split(',')[0],
      birthDate: new Date().toISOString().slice(0, 10),
      lat: city.lat,
      lng: city.lng,
      question: question.trim() || t.chargePresets[0],
      category: parsedIntent.category,
      hollowIndex: selectedHollow,
      crackAngleDeg,
      crackSeed,
    });
  }, [phase, city, question, t.chargePresets, parsedIntent.category, selectedHollow, crackAngleDeg, crackSeed]);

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
        setPhase('charge');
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
    setPhase('dust');
    setDustCleared(0);
    setHeat(0);
    setHeatingActive(false);
    setDraggingEmber(false);
    setEmberPos(null);
    setInkProgress(0);
    setCrackSeed(Math.floor(Math.random() * 10000));
  };

  const tempC = Math.round(28 + (heat / 100) * 872);

  return (
    <div className="space-y-4 pb-6 text-sm text-[#EDE6D6]">
      <figure className="relative mx-auto max-w-sm overflow-hidden rounded-2xl border border-[#C8A25A]/30 bg-[#131013]">
        <AmbientVideoLayer src="./videos/pyromancy-ember.mp4" opacityClass={heatingActive ? 'opacity-55' : 'opacity-25'} />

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
            src="./assets/tortoise-plastron.jpg"
            alt=""
            draggable={false}
            className={`absolute inset-0 h-full w-full object-contain p-7 transition duration-500 ${
              reverse ? 'scale-x-[-1] brightness-70' : 'brightness-95'
            }`}
          />

          {/* Act 1: Loess dust layer scrubbed away dynamically */}
          {phase === 'dust' && (
            <div
              className="absolute inset-[12%] rounded-[44%] bg-[radial-gradient(circle,#a6855d_20%,#785a3a_75%,transparent_100%)] blur-lg transition-opacity cursor-grab active:cursor-grabbing"
              style={{ opacity: Math.max(0.05, (1 - dustCleared / 100) * 0.85) }}
            />
          )}

          {/* Inscribed Charge Text watermark during charge / front */}
          {!reverse && phase !== 'dust' && (question.trim() || phase === 'report') && (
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

          {/* Act 4 & 5: Front Crack — faint ash first, then inked vermilion/gold as user strokes */}
          {(phase === 'inking' || phase === 'report') && (
            <svg aria-hidden="true" viewBox="0 0 120 140" className="pointer-events-none absolute inset-0 h-full w-full">
              {/* Pale base crack fissure */}
              <path
                d={`M60 36 L59 54 L61 72 L58 92 L60 104 M61 72 L${72 + Math.round((crackAngleDeg - 20) * 0.25)} ${64 - Math.round((crackAngleDeg - 20) * 0.25)}`}
                fill="none"
                stroke="rgba(220,210,195,0.45)"
                strokeWidth="1.6"
                strokeDasharray="2 2"
              />
              {/* Vermilion cinnabar inked overlay progressive draw */}
              <motion.path
                d={`M60 36 L59 54 L61 72 L58 92 L60 104 M61 72 L${72 + Math.round((crackAngleDeg - 20) * 0.25)} ${64 - Math.round((crackAngleDeg - 20) * 0.25)}`}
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

        <figcaption className="relative border-t border-[#C8A25A]/20 bg-[#0A090A]/90 px-3 py-2 flex items-center justify-between text-[11px] text-[#B8AB91]">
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
        <div className="space-y-2 rounded-xl border border-[#C8A25A]/25 bg-black/40 p-3 text-center">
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
                setPhase('charge');
              }}
              className="underline hover:text-[#FFD97D] cursor-pointer"
            >
              {t.skipDust} →
            </button>
          </div>
        </div>
      )}

      {phase === 'charge' && (
        <div className="space-y-3 rounded-2xl border border-[#C8A25A]/25 bg-[#121114]/80 p-4">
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
          <button
            type="button"
            onClick={() => {
              playChiselTick();
              setPhase('back');
            }}
            className="flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#C8A25A] px-4 py-2 font-semibold text-[#110D0B] cursor-pointer"
          >
            <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
            {t.carveBtn}
          </button>
        </div>
      )}

      {phase === 'back' && (
        <div className="space-y-3 rounded-2xl border border-[#C8A25A]/30 bg-[#141112]/90 p-3.5 text-center">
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
          className="flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#C8A25A] px-4 py-2 font-semibold text-[#110D0B] cursor-pointer"
        >
          <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
          {t.flipFrontBtn}
        </button>
      )}

      {phase === 'inking' && (
        <div className="space-y-2 rounded-xl border border-[#F26B3A]/40 bg-[#1a1110]/85 p-3.5 text-center">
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
        <section className="space-y-4 rounded-2xl border border-[#C8A25A]/25 bg-[#121114]/90 p-4">
          {/* Top Plain-Language Takeaway ("说人话") */}
          <div className="space-y-2 rounded-xl border border-[#FFD97D]/30 bg-[#C8A25A]/[0.09] p-3.5">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#FFD97D]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{ui.plainHeader}</span>
            </div>
            <p className="text-sm font-medium leading-relaxed text-[#EDE6D6]">{report.plainTakeaway[lang]}</p>
            <p className="text-xs leading-relaxed text-[#D7C6A5]">{report.topicAdvice[lang]}</p>
            <p className="border-t border-[#C8A25A]/20 pt-2 text-[11px] text-[#B8AB91]">
              {getPlainWeatherSummary(weather, city.name, lang)}
            </p>
          </div>

          {/* Crack + Shang Charge Details */}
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
          </div>

          {/* Authentic Bagua Transformation (本卦 -> 之卦 + 体用五行) */}
          <div className="space-y-2 border-t border-[#C8A25A]/20 pt-3">
            <p className="text-[11px] uppercase tracking-wider text-[#C8A25A]">{ui.baguaFlowLabel}</p>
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

          <button type="button" onClick={resetAll} className="inline-flex items-center gap-2 text-xs text-[#E0C17E] cursor-pointer">
            <RotateCcw aria-hidden="true" className="h-4 w-4" /> {t.restart}
          </button>
        </section>
      )}

      {/* Historical Museum Reference (YH127 R044284) */}
      <details className="rounded-xl border border-[#C8A25A]/20 p-3 text-xs text-[#BAAD99]">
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
