import { useEffect, useRef, useState } from 'react';
import { FastForward, RotateCcw } from 'lucide-react';
import { DIVINATION } from '../data/divinationText';
import { getZhouyiPassage } from '../data/zhouyiPassages';
import { explainYarrowCastPlainly, HEXAGRAMS } from '../data/zhouyi';
import { CityLocation, LangCode, WeatherSnapshot } from '../types/oracle';
import { awardExcavationPass, PASS_REWARD_COPY } from '../utils/calendarArchive';
import { formatDateKey } from '../utils/diaryArchive';
import { getLocationTime, getPlainWeatherSummary, parseIntentToShangCharge } from '../utils/geoAndIntent';
import { countYarrowRound, readYarrowLines, YarrowLine, YarrowRound } from '../utils/yarrowCasting';

const SOURCE = 'https://www.wenlinshe.com/chapter/skqs_jingbu/yuan-ben-zhou-yi-ben-yi/juan-mo-xia.html';
const READING_SOURCE = 'https://www.shidianguji.com/zh/book/HY3251/chapter/1kuow5lzh74m3';
const deterministicSplit = (totalCount: number, qText: string, stepIdx: number) => {
  if (totalCount <= 3) return 1;
  const sig = `${qText.trim()}|${new Date().toISOString().slice(0, 13)}|s${stepIdx}|t${totalCount}`;
  let h = 2166136261;
  for (let i = 0; i < sig.length; i++) {
    h ^= sig.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return 1 + ((h >>> 0) % (totalCount - 2));
};
const actionClass = 'w-full rounded-full bg-[#C8A25A] px-4 py-3 text-sm font-semibold text-[#0B0B0D] disabled:opacity-45';
const panelClass = 'space-y-4 rounded-2xl border border-[#C8A25A]/25 bg-[#151211]/80 p-4';
const assistedLabel: Record<LangCode, string> = {
  zh: '白话释义（古经原文见下）',
  en: 'Plain reading. Classical text below.',
  fr: 'Aide de lecture. Original ci-dessous.',
  de: 'Lesehilfe. Original darunter.',
  es: 'Guía de lectura. Original debajo.',
  ja: '現代語訳（原文は下に表示）',
  ru: 'Краткое пояснение (классический текст ниже).',
};

const quickLabel: Record<LangCode, string> = {
  zh: '快速完成余下各变（保留全部十八变记录）',
  en: 'Quick-cast remaining rounds (keeps all 18 records)',
  fr: 'Compléter rapidement les tours restants (18 tours conservés)',
  de: 'Restliche Runden schnell ziehen (alle 18 protokolliert)',
  es: 'Completar rápido las rondas restantes (18 registradas)',
  ja: '残りの変を一括計算（十八変の記録をすべて保持）',
  ru: 'Быстро завершить оставшиеся круги (сохранив все 18 записей)',
};

type Phase = 'ready' | 'split' | 'hang' | 'count' | 'gather' | 'line';

export function YarrowStage({ lang, city, weather }: { lang: LangCode; city: CityLocation; weather: WeatherSnapshot | null }) {
  const t = DIVINATION[lang];
  const [question, setQuestion] = useState('');
  const [phase, setPhase] = useState<Phase>('ready');
  const [rounds, setRounds] = useState<YarrowRound[]>([]);
  const [lines, setLines] = useState<YarrowLine[]>([]);
  const [left, setLeft] = useState(24);
  const [rewardedPassesTotal, setRewardedPassesTotal] = useState<number | null>(null);
  const rewardGrantedForRun = useRef(false);
  const inLine = rounds.length % 3;
  const total = inLine === 0 ? 49 : rounds[rounds.length - 1].remaining;
  const round = countYarrowRound(total, left);
  const completedLine = phase === 'line' ? rounds[rounds.length - 1].remaining / 4 : null;
  const result = lines.length === 6 ? readYarrowLines(lines) : null;
  const hasResult = Boolean(result);

  useEffect(() => {
    if (!hasResult) {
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
  }, [hasResult, city, weather]);
  const intent = parseIntentToShangCharge(question);
  const primaryPassageRef = result?.passages.find((p) => p.primary) ?? result?.passages[0];
  const primaryClassical = primaryPassageRef
    ? getZhouyiPassage(primaryPassageRef.hexagram, primaryPassageRef.position, lang).classical
    : '';
  const plainReading = result
    ? explainYarrowCastPlainly(
        result.base.number,
        result.next.number,
        result.moving,
        intent.category,
        question,
        weather,
        city.name,
        primaryClassical
      )[lang]
    : null;

  const autoCompleteRemaining = () => {
    const nextRounds = [...rounds];
    const nextLines = [...lines];
    let curLeft = left;
    if (phase === 'line' && completedLine !== null) {
      nextLines.push(completedLine as YarrowLine);
      curLeft = deterministicSplit(49, question, nextRounds.length);
    }
    while (nextLines.length < 6) {
      const mod = nextRounds.length % 3;
      const curTotal = mod === 0 ? 49 : nextRounds[nextRounds.length - 1].remaining;
      const chosenLeft =
        nextRounds.length === rounds.length && phase !== 'line'
          ? curLeft
          : deterministicSplit(curTotal, question, nextRounds.length + nextLines.length * 3);
      const r = countYarrowRound(curTotal, chosenLeft);
      nextRounds.push(r);
      if (nextRounds.length % 3 === 0) {
        nextLines.push((r.remaining / 4) as YarrowLine);
      }
    }
    setRounds(nextRounds);
    setLines(nextLines);
    setPhase('split');
  };

  const advance = () => {
    switch (phase) {
      case 'ready':
        setLeft(deterministicSplit(49, question, 0));
        setPhase('split');
        break;
      case 'split': setPhase('hang'); break;
      case 'hang': setPhase('count'); break;
      case 'count': setPhase('gather'); break;
      case 'gather':
        setRounds([...rounds, round]);
        if (inLine === 2) {
          setPhase('line');
        } else {
          setLeft(deterministicSplit(round.remaining, question, rounds.length + 1));
          setPhase('split');
        }
        break;
      case 'line':
        setLines([...lines, completedLine as YarrowLine]);
        setLeft(deterministicSplit(49, question, rounds.length + 1));
        setPhase('split');
        break;
    }
  };

  return (
    <div className="space-y-4 lg:space-y-0 lg:grid lg:grid-cols-12 lg:gap-x-7 lg:gap-y-4 lg:items-start pb-5 text-sm text-[#EDE6D6]">
      <details className="lg:col-span-12 rounded-xl border border-[#C8A25A]/20 p-3 text-[#A89F8D]">
        <summary className="cursor-pointer text-[#E5C986]">{t.intro}</summary>
        <p className="mt-2 leading-relaxed">{t.ritual}</p>
        <a href={SOURCE} target="_blank" rel="noreferrer" className="mt-2 inline-block underline">《周易本義 · 筮儀》</a>
      </details>

      {phase === 'ready' ? (
        <section className={`${panelClass} lg:col-span-12 lg:max-w-2xl lg:mx-auto lg:w-full`}>
          <label className="block" htmlFor="yarrow-question">{t.question}</label>
          <textarea id="yarrow-question" maxLength={250} rows={3} value={question} onChange={(event) => setQuestion(event.target.value)}
            className="w-full resize-y rounded-xl border border-[#C8A25A]/30 bg-[#080709] p-3" />
          <div aria-hidden="true" className="flex flex-wrap justify-center gap-1 px-4 py-2">
            {Array.from({ length: 50 }, (_, index) => <span key={index} className="h-9 w-0.5 rounded bg-[#A5854A]" />)}
          </div>
          <button type="button" disabled={!question.trim()} className={actionClass} onClick={advance}>{t.begin}</button>
        </section>
      ) : (
        <>
          <p className="lg:col-span-12 whitespace-pre-wrap break-words border-l border-[#C8A25A]/40 pl-3 text-[#D7C6A5]">{question}</p>
          {!result && (
            <section className={`${panelClass} lg:col-span-7 lg:col-start-1`}>
              <div className="flex justify-between gap-2 text-[#E5C986]">
                <span>{t.line} {lines.length + 1} · {t.round} {phase === 'line' ? 3 : inLine + 1}</span>
                <span>{t.progress} {rounds.length}/18</span>
              </div>
              {phase === 'split' && (
                <label className="block space-y-2">
                  <span>{t.piles} · {round.left} / {round.right}</span>
                  <input type="range" min={1} max={total - 2} value={left} onChange={(event) => setLeft(event.target.valueAsNumber)}
                    className="block w-full accent-[#C8A25A]" />
                </label>
              )}
              {(phase === 'hang' || phase === 'count' || phase === 'gather') && (
                <div className="space-y-2 tabular-nums">
                  <p>{t.piles} · {round.left} / {phase === 'hang' ? round.right : round.right - 1}</p>
                  {phase === 'gather' && <p>{t.remainders} · {round.leftRemainder} / {round.rightRemainder} · {t.remaining} {round.remaining}</p>}
                </div>
              )}
              {phase === 'line' && completedLine !== null && (
                <p className="text-xl text-[#FFD97D]">{rounds[rounds.length - 1].remaining} ÷ 4 = {completedLine} · {t.lineNames[completedLine - 6]}</p>
              )}
              <button type="button" className={actionClass} onClick={advance}>
                {{ split: t.split, hang: t.hang, count: t.count, gather: t.setAside, line: t.recordLine }[phase]}
              </button>
              <button
                type="button"
                onClick={autoCompleteRemaining}
                className="flex w-full items-center justify-center gap-1.5 rounded-full border border-[#C8A25A]/35 px-3 py-2 text-xs text-[#E5C986] hover:bg-[#C8A25A]/10 cursor-pointer"
              >
                <FastForward className="h-3.5 w-3.5" aria-hidden="true" />
                {quickLabel[lang]}
              </button>
            </section>
          )}
          {result && (
            <section className={`${panelClass} lg:col-span-8 lg:col-start-1`} aria-labelledby="yarrow-reading">
              <h2 id="yarrow-reading" className="font-display text-xl text-[#FFD97D]">{t.explain}</h2>
              {plainReading && (
                <div className="space-y-2 rounded-xl border border-[#FFD97D]/30 bg-[#C8A25A]/[0.09] p-3.5 text-xs">
                  <p className="font-semibold text-[#FFD97D]">{plainReading.badge}</p>
                  <p className="text-sm font-medium leading-relaxed text-[#EDE6D6]">{plainReading.baguaSummary}</p>
                  <p className="leading-relaxed text-[#D7C6A5]">{plainReading.practicalTip}</p>
                  <p className="leading-relaxed text-[#A89F8D]">{plainReading.basisDetail}</p>
                  <p className="border-t border-[#C8A25A]/20 pt-2 text-[11px] text-[#B8AB91]">
                    {getPlainWeatherSummary(weather, city.name, lang)}
                  </p>
                  {rewardedPassesTotal !== null && (
                    <p className="rounded-lg border border-[#FFD97D]/40 bg-[#C8A25A]/15 px-2.5 py-1.5 text-[11px] font-medium text-[#FFD97D]">
                      {PASS_REWARD_COPY[lang].awardedDivination(rewardedPassesTotal)}
                    </p>
                  )}
                </div>
              )}
              <div className="grid grid-cols-2 gap-3">
                {([
                  [t.original, result.base, result.original],
                  [t.changed, result.next, result.changed],
                ] as const).map(([label, hexagram, bits], column) => {
                  return (
                    <div key={label} className="space-y-2 rounded-xl bg-black/45 p-3">
                      <p className="text-[#D7C6A5]">{label} · {hexagram.number} {hexagram.titles[lang]}</p>
                      {[...bits].reverse().map((yang, index) => {
                        const moving = result.moving.includes(6 - index);
                        return (
                          <div key={index} className="flex items-center gap-1.5 text-[#E0C17E]" aria-label={t.lineNames[lines[5 - index] - 6]}>
                            <span className="w-5 shrink-0 text-xs tabular-nums">{column === 0 ? lines[5 - index] : ''}</span>
                            <span className={`flex flex-1 gap-2 ${moving ? 'text-[#E78D68]' : ''}`}>
                              <span className="h-1.5 flex-1 rounded bg-current" />
                              {!yang && <span className="h-1.5 flex-1 rounded bg-current" />}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  );
                })}
              </div>
              {result.passages.map(({ hexagram, position, primary }) => {
                const passage = getZhouyiPassage(hexagram, position, lang);
                return (
                  <article key={`${hexagram}-${position}`} className="space-y-1.5 border-t border-[#C8A25A]/20 pt-3">
                    <h3 className="text-xs text-[#A89F8D]">{primary ? t.main : t.companion} · {HEXAGRAMS[hexagram - 1].titles[lang]} {position > 0 && position < 7 ? `· ${t.line} ${position}` : ''}</h3>
                    {passage.assisted && <p className="text-[11px] text-[#B8AB91]">{assistedLabel[lang]}</p>}
                    <p className="whitespace-pre-line leading-relaxed">{passage.translation}</p>
                    <p lang="zh-Hant" className="font-serif-cn text-sm text-[#E5C986]">{passage.classical}</p>
                  </article>
                );
              })}
              <a href={READING_SOURCE} target="_blank" rel="noreferrer" className="inline-block text-xs text-[#E5C986] underline">{t.source} · 《易學啓蒙》</a>
            </section>
          )}
          {rounds.length > 0 && (
            <details className="lg:col-span-4 lg:col-start-9 lg:row-start-3 rounded-xl border border-[#C8A25A]/25 p-3">
              <summary className="cursor-pointer text-[#E5C986]">{t.records} · {rounds.length}/18</summary>
              <ol className="mt-3 list-decimal space-y-1 pl-6 text-xs leading-relaxed text-[#D7C6A5]">
                {rounds.map((entry, index) => <li key={index}>{entry.total} → {entry.left} + {entry.right} → {entry.total} − 1 − {entry.leftRemainder} − {entry.rightRemainder} = {entry.remaining}</li>)}
              </ol>
            </details>
          )}
          <button type="button" onClick={() => { setRounds([]); setLines([]); setLeft(24); setPhase('ready'); }}
            className="lg:col-span-4 lg:col-start-9 flex items-center gap-2 rounded-full border border-[#C8A25A]/30 px-4 py-2 text-[#E5C986] cursor-pointer hover:bg-[#C8A25A]/10">
            <RotateCcw aria-hidden="true" className="h-4 w-4" /> {t.restart}
          </button>
        </>
      )}
    </div>
  );
}
