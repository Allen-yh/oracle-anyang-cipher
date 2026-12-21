import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Player, PlayerRef } from '@remotion/player';
import {
  BookmarkCheck,
  BookmarkPlus,
  CalendarDays,
  Check,
  Download,
  Feather,
  Film,
  HeartHandshake,
  RotateCcw,
  Sparkles,
  X,
} from 'lucide-react';
import { getGanZhiDate } from '../data/dailyCurated';
import { UI_TEXT } from '../data/i18n';
import { getDistanceToAnyangKm } from '../data/semanticHub';
import { OracleScrollComposition } from '../remotion/OracleScrollComposition';
import { CityLocation, LangCode, OracleGlyph, WeatherSnapshot } from '../types/oracle';
import { playChiselTick, playRitualClimax } from '../utils/audioAndExport';
import { awardExcavationPass, PASS_REWARD_COPY } from '../utils/calendarArchive';
import {
  formatDateKey,
  listAllDiaryEntries,
  listDiaryEntriesByDate,
  saveDiaryEntry,
} from '../utils/diaryArchive';
import { getLocationTime } from '../utils/geoAndIntent';
import { exportScrollGif, journalDuration, renderScrollGifBlob } from '../utils/gifExporter';
import { saveCanvasImage } from '../utils/mediaExport';
import { buildJournalScene } from '../utils/journalScene';
import { findGlyphByChar } from '../utils/oracleEngine';
import { analyzeAndBuildOracleReply } from '../utils/oracleReply';
import { drawJournalFrame, getJournalFont } from '../utils/storyChoreography';
import { GlyphStandardCard } from './GlyphStandardCard';
import { JournalCalendarModal } from './JournalCalendarModal';
import { OracleGlyphSvg } from './OracleGlyphSvg';

const INSPIRATION_CHIPS: Record<LangCode, string[]> = {
  zh: [
    '月光下看见一只狗，后来河边下雨了',
    '清晨与朋友喝茶看书，今天好开心！',
    '加班到好晚有点累，想好好睡一觉',
  ],
  en: [
    'I saw a dog under the moon, then it rained by the river',
    'Tea and a good book with a friend—feeling grateful!',
    'Got praised at work today—super happy!',
  ],
  fr: [
    'J’ai vu un chien sous la lune près de la rivière',
    'Thé du matin et livre avec un ami, belle journée !',
  ],
  de: [
    'Im Mondlicht am Fluss einen Hund gesehen',
    'Tee und ein gutes Buch am Morgen mit Freunden!',
  ],
  es: [
    'Vi un perro bajo la luna cerca del río',
    'Té tranquilo y un buen libro hoy, muy feliz',
  ],
  ja: [
    '月明かりの川辺で犬を見た。その後雨が降った',
    '朝お茶を飲み本を読んで、とても穏やかな気分！',
  ],
  ru: [
    'Под луной у реки я увидел собаку, а потом пошёл дождь',
    'Утренний чай и книга с другом — так спокойно и радостно!',
  ],
};

const copyLabels: Record<
  LangCode,
  {
    journalBadge: string;
    calendarBtn: string;
    placeholder: string;
    helperDesc: string;
    inspoPrefix: string;
    blankTitle: string;
    blankSub: string;
    matched: string;
    glossHint: string;
    noMatch: string;
    distance: string;
    replay: string;
    generate: string;
    saveArchive: string;
    savingArchive: (pct: number) => string;
    savedArchive: (count: number) => string;
    viewCalendar: string;
    staleHint: string;
    filterHint: string;
  }
> = {
  zh: {
    journalBadge: '这是你的小小日记',
    calendarBtn: '我的日记历',
    placeholder:
      '这是你的小小日记……写下今天看到的风景、遇到的人，或藏在心里的话（支持中/英/法/德/西/日）',
    helperDesc:
      '随手记下一两句当下心情或见闻，点击下方「刻入今日画卷」，便会化作商代甲骨短片与心境回响，并可永久存入你的日记历。',
    inspoPrefix: '灵感词（轻点可填入试写）：',
    blankTitle: '素简待刻 · 留白待书',
    blankSub: '上方暂无预设内容——你的第一句话，就是今日画卷的第一笔刻痕。',
    matched: '画卷字形校准',
    glossHint: '点击下方任意甲骨字，可查看其标准释义与造字本义。',
    noMatch: '这段仅保留原句字幕（未匹配到实词象形）。',
    distance: '距安阳殷墟',
    replay: '重新播放',
    generate: '刻入今日画卷',
    saveArchive: '存入我的日记历',
    savingArchive: (pct) => `正在封存 GIF 动图 (${pct}%)…`,
    savedArchive: (count) => `已存入今日日历（当日共 ${count} 篇）`,
    viewCalendar: '打开日历回看',
    staleHint: '已修改日记内容，点击下方「刻入今日画卷」重新生成动画',
    filterHint: '现代意象会按语义桥接至商代真迹，绝不造假字。',
  },
  en: {
    journalBadge: 'Your Quiet Pocket Journal',
    calendarBtn: 'Journal Calendar',
    placeholder:
      'This is your quiet journal… write down a fleeting scene, a thought, or how your day truly felt (any supported language)',
    helperDesc:
      'Jot down a sentence or two and engrave your scroll to turn today into an Oracle Bone micro-film and save it with its GIF to your calendar.',
    inspoPrefix: 'Inspiration prompts (tap to draft):',
    blankTitle: 'Blank Bamboo Slip Ready',
    blankSub: 'Nothing pre-scripted—your own words become the very first chisel strokes of today’s scroll.',
    matched: 'Matched Oracle Glyphs',
    glossHint: 'Tap any Oracle Bone character below or above to open its standard gloss & etymology.',
    noMatch: 'This clause stays as a subtitle caption only.',
    distance: 'to Anyang Yinxu',
    replay: 'Replay',
    generate: 'Engrave Scroll Animation',
    saveArchive: 'Save to Journal Calendar',
    savingArchive: (pct) => `Archiving GIF (${pct}%)…`,
    savedArchive: (count) => `Saved to Today (${count} ${count === 1 ? 'entry' : 'entries'})`,
    viewCalendar: 'Open Calendar',
    staleHint: 'Text updated — click "Engrave Scroll Animation" to refresh',
    filterHint: 'Modern words bridge transparently to attested Shang glyphs (zero invented glyphs).',
  },
  fr: {
    journalBadge: 'Votre Petit Journal Intime',
    calendarBtn: 'Mes Journaux',
    placeholder:
      'Voici votre petit journal… écrivez un moment vécu, un paysage ou une émotion du jour…',
    helperDesc:
      'Notez quelques mots puis gravez votre rouleau oraculaire et archivez le GIF animé dans votre calendrier.',
    inspoPrefix: 'Idées de départ (toucher pour essayer) :',
    blankTitle: 'Tablette Vierge à Graver',
    blankSub: 'Aucun texte imposé : vos propres mots tracent la première gravure du jour.',
    matched: 'Graphies oraculaires alignées',
    glossHint: 'Touchez un caractère pour consulter sa définition standard et son origine.',
    noMatch: 'Ce passage reste affiché en sous-titre.',
    distance: 'jusqu’à Anyang Yinxu',
    replay: 'Rejouer',
    generate: 'Graver le Rouleau',
    saveArchive: 'Enregistrer au Calendrier',
    savingArchive: (pct) => `Archivage GIF (${pct}%)…`,
    savedArchive: (count) => `Enregistré (${count} ce jour)`,
    viewCalendar: 'Voir le calendrier',
    staleHint: 'Texte modifié — cliquez sur « Graver le Rouleau »',
    filterHint: 'Les mots modernes sont reliés aux graphies Shang attestées.',
  },
  de: {
    journalBadge: 'Dein Kleines Tagebuch',
    calendarBtn: 'Tagebuch-Kalender',
    placeholder:
      'Das ist dein kleines Tagebuch… schreib auf, was du heute gesehen oder gefühlt hast…',
    helperDesc:
      'Halte ein, zwei Sätze fest und präge daraus deine Orakel-Schriftrolle samt gespeichertem GIF für den Kalender.',
    inspoPrefix: 'Schreibimpulse (zum Ausfüllen tippen):',
    blankTitle: 'Leere Bambusrolle Bereit',
    blankSub: 'Keine Vorgabe — deine eigenen Worte setzen den ersten Meißelstrich des Tages.',
    matched: 'Zugeordnete Orakelzeichen',
    glossHint: 'Tippe auf ein Zeichen für seine Standardbedeutung und Herkunft.',
    noMatch: 'Dieser Abschnitt erscheint als Untertitel.',
    distance: 'bis Anyang Yinxu',
    replay: 'Wiedergeben',
    generate: 'Schriftrolle prägen',
    saveArchive: 'Im Kalender speichern',
    savingArchive: (pct) => `GIF wird archiviert (${pct}%)…`,
    savedArchive: (count) => `Heute gespeichert (${count})`,
    viewCalendar: 'Kalender öffnen',
    staleHint: 'Text geändert — auf „Schriftrolle prägen“ klicken',
    filterHint: 'Moderne Begriffe werden transparent auf belegte Shang-Zeichen abgebildet.',
  },
  es: {
    journalBadge: 'Tu Pequeño Diario',
    calendarBtn: 'Mi Calendario',
    placeholder:
      'Este es tu pequeño diario… escribe lo que viste hoy o lo que llevas dentro…',
    helperDesc:
      'Escribe un par de frases para grabarlas en escritura oracular y guardar el GIF en tu calendario.',
    inspoPrefix: 'Ideas para empezar (pulsa para probar):',
    blankTitle: 'Tablilla en Blanco Lista',
    blankSub: 'Sin textos predefinidos: tus propias palabras abren el primer trazo de hoy.',
    matched: 'Grafías oraculares alineadas',
    glossHint: 'Pulsa cualquier carácter oracular para ver su definición estándar y origen.',
    noMatch: 'Este fragmento aparece como subtítulo.',
    distance: 'hasta Anyang Yinxu',
    replay: 'Volver a reproducir',
    generate: 'Grabar Animación',
    saveArchive: 'Guardar en Calendario',
    savingArchive: (pct) => `Guardando GIF (${pct}%)…`,
    savedArchive: (count) => `Guardado hoy (${count})`,
    viewCalendar: 'Abrir calendario',
    staleHint: 'Texto editado — pulsa «Grabar Animación» para actualizar',
    filterHint: 'Las palabras modernas se enlazan con grafías Shang reales sin inventar signos.',
  },
  ja: {
    journalBadge: 'あなたの小さな日記',
    calendarBtn: '日記カレンダー',
    placeholder:
      'これはあなたの小さな日記です……今日見た景色や出来事、今の気持ちを自由に書いてみてください',
    helperDesc:
      '一、二文を綴って「今日の絵巻に刻む」を押すと、甲骨アニメと殷契の回響が生まれ、GIF付きでカレンダーに保存できます。',
    inspoPrefix: '書くヒント（タップで入力欄へ）：',
    blankTitle: '白紙の木簡・刻み待ち',
    blankSub: '事前の例文はありません。あなた自身の言葉が、今日の最初の刻みになります。',
    matched: '照合できた甲骨文字',
    glossHint: '下の各甲骨文字をタップすると、標準的な意味と造字の由来を確認できます。',
    noMatch: 'この箇所は原文の字幕を表示します。',
    distance: '安陽殷墟まで',
    replay: 'もう一度再生',
    generate: '今日の絵巻に刻む',
    saveArchive: '日記カレンダーに保存',
    savingArchive: (pct) => `GIFを保存中 (${pct}%)…`,
    savedArchive: (count) => `今日の日記に保存済み（本日 ${count}件）`,
    viewCalendar: 'カレンダーで振り返る',
    staleHint: '文章を変更しました。「今日の絵巻に刻む」を押して更新してください',
    filterHint: '現代語は商代の実在字形へ意味橋渡しし、創作文字は一切使いません。',
  },
  ru: {
    journalBadge: 'Ваш тихий карманный дневник',
    calendarBtn: 'Календарь дневника',
    placeholder:
      'Это ваш тихий дневник… запишите мимолётную сцену дня, мысль или своё настроение (поддерживается 7 языков)',
    helperDesc:
      'Напишите пару строк и нажмите «Выгравировать свиток» — день превратится в мини-фильм на костях с откликом оракула и сохранится в календарь с GIF.',
    inspoPrefix: 'Идеи для начала (нажмите, чтобы подставить):',
    blankTitle: 'Чистая бамбуковая дощечка готова',
    blankSub: 'Без шаблонов — ваши собственные слова станут первыми чертами сегодняшнего свитка.',
    matched: 'Подобранные знаки цзягувэнь',
    glossHint: 'Нажмите на любой древний знак, чтобы открыть его значение и происхождение.',
    noMatch: 'Этот фрагмент останется только в титрах.',
    distance: 'до Иньсюй в Аньяне',
    replay: 'Повторить',
    generate: 'Выгравировать свиток',
    saveArchive: 'Сохранить в календарь',
    savingArchive: (pct) => `Создание GIF (${pct}%)…`,
    savedArchive: (count) => `Сохранено за сегодня (${count})`,
    viewCalendar: 'Открыть календарь',
    staleHint: 'Текст изменён — нажмите «Выгравировать свиток»',
    filterHint: 'Современные слова бережно сопоставляются с подлинными знаками Шан без выдуманных форм.',
  },
};

const btn =
  'min-h-10 rounded-full border border-[#C8A25A]/35 px-3 text-xs text-[#FFD97D] disabled:opacity-40 cursor-pointer hover:bg-[#C8A25A]/10 transition-colors';

export function ScrollJournalStage({
  lang,
  city,
  weather,
  corpusMap,
  openCalendarDate,
  onConsumeOpenDate,
}: {
  lang: LangCode;
  city: CityLocation;
  weather: WeatherSnapshot | null;
  corpusMap: Map<string, OracleGlyph>;
  openCalendarDate?: string | null;
  onConsumeOpenDate?: () => void;
}) {
  const t = UI_TEXT[lang];
  const labels = copyLabels[lang];
  const [rawEntry, setRawEntry] = useState<string>('');
  const [generatedSentence, setGeneratedSentence] = useState<string>('');
  const [excludedChars, setExcludedChars] = useState<Set<string>>(() => new Set());
  const [inspectChar, setInspectChar] = useState<string | null>(null);
  const [exporting, setExporting] = useState(false);
  const [archiving, setArchiving] = useState(false);
  const [archiveProgress, setArchiveProgress] = useState(0);
  const [savedFlagForCurrent, setSavedFlagForCurrent] = useState(false);
  const [rewardedPassesTotal, setRewardedPassesTotal] = useState<number | null>(null);
  const [todayCount, setTodayCount] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [calendarTargetDate, setCalendarTargetDate] = useState<string | null>(null);

  const composingRef = useRef(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const playerRef = useRef<PlayerRef>(null);

  const locTime = useMemo(() => getLocationTime(city, weather), [city, weather]);
  const todayDateKey = formatDateKey(locTime.year, locTime.month - 1, locTime.day);
  const cal = useMemo(() => getGanZhiDate(locTime.localDate), [locTime.localDate]);

  const refreshArchiveStats = useCallback(async () => {
    const [todayRows, allRows] = await Promise.all([
      listDiaryEntriesByDate(todayDateKey),
      listAllDiaryEntries(),
    ]);
    setTodayCount(todayRows.length);
    setTotalCount(allRows.length);
  }, [todayDateKey]);

  useEffect(() => {
    refreshArchiveStats();
  }, [refreshArchiveStats]);

  useEffect(() => {
    if (openCalendarDate) {
      setCalendarTargetDate(openCalendarDate);
      setCalendarOpen(true);
      onConsumeOpenDate?.();
    }
  }, [openCalendarDate, onConsumeOpenDate]);

  const baseScene = useMemo(
    () => (generatedSentence ? buildJournalScene(generatedSentence, lang, corpusMap) : { beats: [] }),
    [generatedSentence, lang, corpusMap]
  );

  const oracleReply = useMemo(
    () => (generatedSentence ? analyzeAndBuildOracleReply(generatedSentence, lang) : null),
    [generatedSentence, lang]
  );

  const scene = useMemo(
    () => ({
      beats: baseScene.beats.map((b) => ({
        text: b.text,
        glyphs: b.glyphs.filter((g) => !excludedChars.has(g.glyph.char)),
      })),
    }),
    [baseScene, excludedChars]
  );

  const distanceLabel =
    getDistanceToAnyangKm(city.lat, city.lng).toLocaleString(lang) + ' km · ' + labels.distance;
  const dateStr = new Intl.DateTimeFormat(lang, { month: 'short', day: 'numeric' }).format(
    locTime.localDate
  );

  const frame = useMemo(
    () => ({
      sentence: generatedSentence,
      scene,
      ganZhi: cal.ganZhi,
      dateStr,
      cityLabel: city.name,
      distanceLabel,
      lang,
    }),
    [generatedSentence, scene, cal.ganZhi, dateStr, city.name, distanceLabel, lang]
  );

  const handleGenerate = () => {
    const clean = rawEntry.trim();
    if (!clean) return;
    playRitualClimax();
    setExcludedChars(new Set());
    setInspectChar(null);
    setSavedFlagForCurrent(false);
    setRewardedPassesTotal(null);
    setGeneratedSentence(clean);
    window.setTimeout(() => {
      playerRef.current?.seekTo(0);
      playerRef.current?.play();
    }, 60);
  };

  const handleReplay = () => {
    playChiselTick();
    playerRef.current?.seekTo(0);
    playerRef.current?.play();
  };

  const handleSaveToArchive = async () => {
    if (!generatedSentence || archiving) return;
    playChiselTick();
    setArchiving(true);
    setArchiveProgress(5);
    try {
      const hasGlyphs = scene.beats.some((beat) => beat.glyphs.length > 0);
      const gifBlob = hasGlyphs
        ? await renderScrollGifBlob(frame, (pct) => setArchiveProgress(pct))
        : undefined;
      const nowTime = getLocationTime(city, weather);
      const saveDateKey = formatDateKey(nowTime.year, nowTime.month - 1, nowTime.day);
      await saveDiaryEntry({
        dateKey: saveDateKey,
        createdAt: Date.now(),
        timeLabel: nowTime.timeStr,
        ganZhi: cal.ganZhi,
        cityLabel: city.name,
        distanceLabel,
        lang,
        sentence: generatedSentence,
        scene,
        replyCategory: oracleReply?.category ?? 'calm_mindful',
        gifBlob,
      });
      setSavedFlagForCurrent(true);
      const rewardRes = awardExcavationPass('journal', saveDateKey);
      if (rewardRes.awarded) {
        setRewardedPassesTotal(rewardRes.wallet.totalPasses);
      }
      await refreshArchiveStats();
    } finally {
      setArchiving(false);
    }
  };

  const saveGif = async () => {
    if (!scene.beats.some((beat) => beat.glyphs.length)) return;
    setExporting(true);
    try {
      await exportScrollGif({ ...frame, filename: 'anyang-oracle-scroll.gif' });
    } finally {
      setExporting(false);
    }
  };

  const savePng = async () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1920;
    try {
      await document.fonts?.load('500 18px "' + getJournalFont(lang) + '"');
    } catch {
      // continue with loaded fallback font
    }
    const beat = scene.beats.findIndex((event) => event.glyphs.length > 0);
    drawJournalFrame(
      canvas.getContext('2d')!,
      canvas.width,
      canvas.height,
      (Math.max(0, beat) + 0.72) / Math.max(1, scene.beats.length),
      frame
    );
    await saveCanvasImage(canvas, 'anyang-oracle-scroll.png', 'image/png');
  };

  const toggleExclude = (char: string) => {
    playChiselTick();
    setSavedFlagForCurrent(false);
    setExcludedChars((prev) => {
      const next = new Set(prev);
      if (next.has(char)) next.delete(char);
      else next.add(char);
      return next;
    });
  };

  const toggleInspect = (char: string) => {
    playChiselTick();
    setInspectChar((prev) => (prev === char ? null : char));
  };

  const isDirty = Boolean(generatedSentence) && rawEntry.trim() !== generatedSentence && rawEntry.trim().length > 0;
  const bridgeNotes = Array.from(
    new Map(
      scene.beats
        .flatMap((b) => b.glyphs)
        .filter((g) => g.bridgeNote)
        .map((g) => [g.glyph.char, `${g.word} → ${g.glyph.char}：${g.bridgeNote![lang]}`])
    ).values()
  );

  return (
    <div className="space-y-4 lg:space-y-0 lg:grid lg:grid-cols-12 lg:gap-x-7 lg:gap-y-4 lg:items-start pb-6">
      {/* Top Pocket Journal Bar + My Journal Calendar Entry */}
      <div className="lg:col-span-12 flex items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-[#FFD97D]">
            <Feather className="h-3.5 w-3.5 text-[#C8A25A]" aria-hidden="true" />
            <span>{labels.journalBadge}</span>
          </p>
          <p className="truncate text-[10px] text-[#9E9382]">
            {cal.ganZhi} · {dateStr} · {locTime.timeStr}
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            playChiselTick();
            setCalendarTargetDate(todayDateKey);
            setCalendarOpen(true);
          }}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#C8A25A]/40 bg-[#C8A25A]/10 hover:bg-[#C8A25A]/20 px-3 py-1.5 text-[11px] font-medium text-[#FFD97D] cursor-pointer transition-colors"
        >
          <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{labels.calendarBtn}</span>
          {totalCount > 0 && (
            <span className="rounded-full bg-[#C8A25A] px-1.5 py-0.2 text-[10px] font-semibold text-[#110D0B]">
              {totalCount}
            </span>
          )}
        </button>
      </div>

      {/* Diary Input Box + Description & Optional Inspiration Prompts below */}
      <div className="lg:col-span-6 lg:col-start-1 lg:row-start-2 space-y-2.5 lg:rounded-2xl lg:border lg:border-[#C8A25A]/20 lg:bg-[#111013]/85 lg:p-5">
        <textarea
          ref={textareaRef}
          rows={3}
          maxLength={320}
          value={rawEntry}
          onChange={(e) => {
            setRawEntry(e.target.value);
          }}
          onCompositionStart={() => {
            composingRef.current = true;
          }}
          onCompositionEnd={(e) => {
            composingRef.current = false;
            setRawEntry(e.currentTarget.value);
          }}
          aria-label={labels.placeholder}
          placeholder={labels.placeholder}
          className="w-full rounded-xl border border-[#C8A25A]/30 focus:border-[#FFD97D] bg-black/65 p-3 text-sm text-[#EDE6D6] placeholder:text-[#7E7466] outline-none"
        />

        <div className="space-y-2 rounded-xl border border-[#C8A25A]/15 bg-white/[0.02] px-3 py-2.5">
          <p className="text-[11px] leading-relaxed text-[#BAAD99]">{labels.helperDesc}</p>
          <div className="space-y-1">
            <span className="block text-[10px] text-[#8F8778]">{labels.inspoPrefix}</span>
            <div className="flex flex-wrap gap-1.5">
              {INSPIRATION_CHIPS[lang].map((prompt, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    playChiselTick();
                    setRawEntry(prompt);
                    textareaRef.current?.focus();
                  }}
                  className="rounded-full border border-[#C8A25A]/25 bg-black/40 hover:bg-[#C8A25A]/15 px-2.5 py-1 text-[11px] text-[#C7BBA7] hover:text-[#FFD97D] transition-colors cursor-pointer truncate max-w-[230px]"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={handleGenerate}
          disabled={!rawEntry.trim()}
          className="flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#C8A25A] hover:bg-[#d8b46d] px-4 py-2 text-xs font-semibold tracking-wider text-[#110D0B] disabled:opacity-45 cursor-pointer transition-colors"
        >
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          {labels.generate}
        </button>

        {isDirty && <p className="text-center text-[11px] text-[#FFD97D]">{labels.staleHint}</p>}
      </div>

      {/* Empty Blank Slip State vs Generated Scroll Micro-Cinema */}
      {!generatedSentence ? (
        <div className="lg:col-span-6 lg:col-start-7 lg:row-start-2 lg:min-h-[360px] lg:flex lg:flex-col lg:justify-center rounded-2xl border border-dashed border-[#C8A25A]/25 bg-[#110E0B]/70 px-5 py-9 text-center space-y-2">
          <p className="font-serif-cn text-2xl text-[#C8A25A]/70">册 · 记</p>
          <h3 className="text-xs font-semibold tracking-wider text-[#E5C986]">{labels.blankTitle}</h3>
          <p className="text-[11px] leading-relaxed text-[#8F8778]">{labels.blankSub}</p>
        </div>
      ) : (
        <>
          <div className="lg:col-span-6 lg:col-start-7 lg:row-start-2 lg:row-span-2 lg:space-y-3 space-y-4">
            <div data-cursor="loupe" className="relative mx-auto aspect-[9/16] w-full max-w-[300px] lg:max-w-[330px] overflow-hidden rounded-2xl border border-[#C8A25A]/30 bg-black shadow-[0_18px_45px_rgba(0,0,0,0.75)]">
              <Player
                ref={playerRef}
                component={OracleScrollComposition}
                inputProps={frame}
                durationInFrames={Math.max(45, Math.round(journalDuration(scene) * 30))}
                fps={30}
                compositionWidth={450}
                compositionHeight={800}
                loop
                autoPlay
                controls
                style={{ width: '100%', height: '100%' }}
              />
            </div>

            {/* Archive + Export Actions */}
            <div className="space-y-2">
              <button
                type="button"
                onClick={handleSaveToArchive}
                disabled={archiving}
                className="flex min-h-10 w-full items-center justify-center gap-2 rounded-full border border-[#FFD97D]/55 bg-[#C8A25A]/15 hover:bg-[#C8A25A]/25 px-4 py-2 text-xs font-semibold text-[#FFD97D] disabled:opacity-60 cursor-pointer transition-colors"
              >
                {archiving ? (
                  <span>{labels.savingArchive(archiveProgress)}</span>
                ) : savedFlagForCurrent ? (
                  <>
                    <BookmarkCheck className="h-4 w-4" aria-hidden="true" />
                    <span>{labels.savedArchive(todayCount)}</span>
                  </>
                ) : (
                  <>
                    <BookmarkPlus className="h-4 w-4" aria-hidden="true" />
                    <span>{labels.saveArchive}</span>
                  </>
                )}
              </button>

              {savedFlagForCurrent && (
                <div className="space-y-1.5 text-center">
                  {rewardedPassesTotal !== null && (
                    <p className="rounded-lg border border-[#FFD97D]/40 bg-[#C8A25A]/15 px-2.5 py-1 text-[11px] font-medium text-[#FFD97D]">
                      {PASS_REWARD_COPY[lang].awardedJournal(rewardedPassesTotal)}
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      playChiselTick();
                      setCalendarTargetDate(todayDateKey);
                      setCalendarOpen(true);
                    }}
                    className="inline-flex items-center gap-1 text-[11px] text-[#E5C986] underline cursor-pointer"
                  >
                    <Check className="h-3 w-3" />
                    {labels.viewCalendar}
                  </button>
                </div>
              )}

              <div className="flex flex-wrap justify-center gap-2">
                <button type="button" className={btn} onClick={handleReplay}>
                  <RotateCcw className="mr-1 inline h-3.5 w-3.5" />
                  {labels.replay}
                </button>
                <button
                  type="button"
                  className={btn}
                  onClick={saveGif}
                  disabled={exporting || !scene.beats.some((beat) => beat.glyphs.length)}
                >
                  <Film className="mr-1 inline h-3.5 w-3.5" />
                  {exporting ? t.scrollExporting : t.scrollExportGif}
                </button>
                <button type="button" className={btn} onClick={savePng}>
                  <Download className="mr-1 inline h-3.5 w-3.5" />
                  {t.scrollExportPoster}
                </button>
              </div>
            </div>
          </div>

          {/* Contextual Oracle Bone Auto-Reply */}
          {oracleReply && (
            <section className="lg:col-span-6 lg:col-start-1 lg:row-start-3 relative overflow-hidden space-y-3 rounded-2xl border border-[#C8A25A]/35 bg-[#121114]/90 p-4">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#FFD97D]">
                  <HeartHandshake className="h-4 w-4 text-[#C8A25A]" aria-hidden="true" />
                  <span>{oracleReply.heading[lang]}</span>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="rounded-full border border-[#C8A25A]/25 bg-[#C8A25A]/10 px-2 py-0.5 text-[10px] text-[#E5C986]">
                    {lang === 'zh'
                      ? '自动判读'
                      : lang === 'ja'
                        ? '自動判定'
                        : lang === 'fr'
                          ? 'Auto-détecté'
                          : lang === 'de'
                            ? 'Auto-erkannt'
                            : lang === 'es'
                              ? 'Auto-detectado'
                              : lang === 'ru'
                                ? 'Автоотклик'
                                : 'Auto-Matched'}
                  </span>
                  <span
                    aria-hidden="true"
                    className="border border-[#E04F33]/75 bg-[#9E2B1C]/25 px-1.5 py-0.5 rounded text-[10px] font-serif-cn tracking-widest text-[#FF7A59] animate-seal-stamp"
                  >
                    殷契
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 py-1">
                {oracleReply.chars.map((ch) => {
                  const g = findGlyphByChar(corpusMap, ch);
                  const active = inspectChar === ch;
                  return (
                    <button
                      key={ch}
                      type="button"
                      onClick={() => toggleInspect(ch)}
                      aria-pressed={active}
                      className={`flex flex-col items-center gap-1 rounded-xl border px-3 py-2 cursor-pointer transition-colors ${
                        active
                          ? 'border-[#FFD97D] bg-[#C8A25A]/20'
                          : 'border-[#C8A25A]/20 bg-black/45 hover:border-[#C8A25A]/60'
                      }`}
                    >
                      <OracleGlyphSvg glyph={g} fallbackChar={ch} sizeClass="w-12 h-12" glowing={active} corpusMap={corpusMap} lang={lang} />
                      <span className="text-[10px] font-serif-cn text-[#FFD97D]">
                        {ch}
                        {g ? ` · #${g.id}` : ''}
                      </span>
                    </button>
                  );
                })}
              </div>

              <p className="text-xs leading-relaxed text-[#EDE6D6]">{oracleReply.replyText[lang]}</p>
              <p className="text-[10px] text-[#9E9382]">
                {oracleReply.contextNote[lang]}
                {oracleReply.reasonKeywords.length > 0 ? ` · 「${oracleReply.reasonKeywords.join(' / ')}」` : ''}
              </p>
            </section>
          )}

          {/* Glyph Calibration + Clickable Standard Gloss */}
          {baseScene.beats.length > 0 && (
            <section className="lg:col-span-12 lg:row-start-4 space-y-2.5 rounded-xl border border-[#C8A25A]/20 p-3 lg:p-4 text-xs text-[#BAAD99]">
              <div className="space-y-0.5">
                <h2 className="text-sm font-semibold text-[#E5C986]">{labels.matched}</h2>
                <p className="text-[11px] text-[#8F8778]">{labels.filterHint}</p>
                <p className="text-[11px] text-[#C8A25A]">{labels.glossHint}</p>
              </div>
              {bridgeNotes.length > 0 && (
                <ul className="space-y-1 rounded-lg bg-[#C8A25A]/[0.07] p-2 text-[11px] text-[#E5C986]">
                  {bridgeNotes.map((note, idx) => (
                    <li key={idx}>· {note}</li>
                  ))}
                </ul>
              )}
              {baseScene.beats.map((beat, index) => (
                <div key={index} className="space-y-1.5 border-t border-[#C8A25A]/15 pt-2">
                  <p className="break-words text-[#D7C6A5]">{beat.text}</p>
                  {beat.glyphs.length ? (
                    <ul className="flex flex-wrap gap-1.5">
                      {beat.glyphs.map(({ word, glyph }) => {
                        const hidden = excludedChars.has(glyph.char);
                        const active = inspectChar === glyph.char;
                        return (
                          <li
                            key={`${index}-${glyph.id}`}
                            className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 transition-colors ${
                              active
                                ? 'border-[#FFD97D] bg-[#C8A25A]/20'
                                : 'border-[#C8A25A]/30 bg-black/40 hover:border-[#C8A25A]/60'
                            }`}
                          >
                            <button
                              type="button"
                              onClick={() => toggleInspect(glyph.char)}
                              aria-pressed={active}
                              className={`${
                                hidden ? 'line-through text-[#756E61]' : 'text-[#FFD97D]'
                              } cursor-pointer text-left`}
                            >
                              {word} · {glyph.char}
                            </button>
                            <button
                              type="button"
                              onClick={() => toggleExclude(glyph.char)}
                              aria-label={`Toggle ${glyph.char}`}
                              className="ml-0.5 rounded-full p-0.5 text-[#9E9382] hover:text-white cursor-pointer"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  ) : (
                    <p>{labels.noMatch}</p>
                  )}
                </div>
              ))}
            </section>
          )}

          {/* Standard Oracle Bone Gloss Card when user taps any glyph */}
          {inspectChar && (
            <div className="lg:col-span-12">
              <GlyphStandardCard
                char={inspectChar}
                lang={lang}
                corpusMap={corpusMap}
                onClose={() => setInspectChar(null)}
              />
            </div>
          )}
        </>
      )}

      {/* Journal Calendar Modal */}
      <JournalCalendarModal
        open={calendarOpen}
        lang={lang}
        city={city}
        weather={weather}
        initialDateKey={calendarTargetDate}
        onClose={() => setCalendarOpen(false)}
        onArchiveChanged={refreshArchiveStats}
      />
    </div>
  );
}
