import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { CalendarDays, ChevronLeft, ChevronRight, Download, Lock, Trash2, X } from 'lucide-react';
import { CityLocation, LangCode, WeatherSnapshot } from '../types/oracle';
import { playChiselTick } from '../utils/audioAndExport';
import {
  deleteDiaryEntry,
  DiaryArchiveEntry,
  formatDateKey,
  listDiaryEntriesByDate,
  listMonthEntryCounts,
} from '../utils/diaryArchive';
import { getLocationTime } from '../utils/geoAndIntent';
import { downloadGifBlob } from '../utils/gifExporter';
import { getOracleReplyTemplate } from '../utils/oracleReply';

const MODAL_COPY: Record<
  LangCode,
  {
    title: string;
    subtitle: string;
    backToday: string;
    emptyDay: string;
    sealedDay: string;
    downloadGif: string;
    deleteEntry: string;
    entriesCount: (n: number) => string;
    weekdays: string[];
  }
> = {
  zh: {
    title: '我的殷契日记历',
    subtitle: '点击带金印标记的日期，回看当日日记文字、心境回响与生成的 GIF 动图（同一天支持保存多条）。',
    backToday: '回到今日',
    emptyDay: '这一天尚未刻录过日记，写下一两句话保存后便会留在日历里。',
    sealedDay: '未来时辰尚未启封。',
    downloadGif: '下载此 GIF',
    deleteEntry: '删除',
    entriesCount: (n) => `当日共 ${n} 篇记录`,
    weekdays: ['日', '一', '二', '三', '四', '五', '六'],
  },
  en: {
    title: 'My Oracle Journal Calendar',
    subtitle: 'Tap any gold-marked day to revisit your diary entries, Oracle replies, and saved GIFs.',
    backToday: 'Today',
    emptyDay: 'No diary entries saved on this day yet.',
    sealedDay: 'Upcoming dates remain sealed until local midnight.',
    downloadGif: 'Download GIF',
    deleteEntry: 'Delete',
    entriesCount: (n) => `${n} ${n === 1 ? 'entry' : 'entries'} on this day`,
    weekdays: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'],
  },
  fr: {
    title: 'Calendrier de mes Journaux',
    subtitle: 'Touchez un jour doré pour revoir vos notes, réponses oraculaires et GIF enregistrés.',
    backToday: 'Aujourd’hui',
    emptyDay: 'Aucune entrée enregistrée ce jour-là.',
    sealedDay: 'Les jours à venir restent scellés jusqu’à minuit.',
    downloadGif: 'Télécharger GIF',
    deleteEntry: 'Supprimer',
    entriesCount: (n) => `${n} entrée${n > 1 ? 's' : ''}`,
    weekdays: ['Di', 'Lu', 'Ma', 'Me', 'Je', 'Ve', 'Sa'],
  },
  de: {
    title: 'Mein Tagebuch-Kalender',
    subtitle: 'Tippe auf ein golden markiertes Datum für Einträge, Orakel-Antwort und gespeicherte GIFs.',
    backToday: 'Heute',
    emptyDay: 'Für diesen Tag gibt es noch keinen Eintrag.',
    sealedDay: 'Zukünftige Tage bleiben bis Mitternacht versiegelt.',
    downloadGif: 'GIF laden',
    deleteEntry: 'Löschen',
    entriesCount: (n) => `${n} Einträge an diesem Tag`,
    weekdays: ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'],
  },
  es: {
    title: 'Calendario de mi Diario',
    subtitle: 'Pulsa un día dorado para revivir tus notas, respuestas oraculares y GIF guardados.',
    backToday: 'Hoy',
    emptyDay: 'Aún no hay entradas guardadas en este día.',
    sealedDay: 'Los días futuros permanecen sellados hasta medianoche.',
    downloadGif: 'Descargar GIF',
    deleteEntry: 'Eliminar',
    entriesCount: (n) => `${n} registro${n > 1 ? 's' : ''} en este día`,
    weekdays: ['Do', 'Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá'],
  },
  ja: {
    title: '私の殷契日記カレンダー',
    subtitle: '金色の印がある日付をタップすると、その日の日記・回響・保存済みGIFを振り返れます。',
    backToday: '今日へ',
    emptyDay: 'この日はまだ日記が保存されていません。',
    sealedDay: '未来の日付は現地時間の0時まで封印されています。',
    downloadGif: 'GIFを保存',
    deleteEntry: '削除',
    entriesCount: (n) => `この日の記録 ${n}件`,
    weekdays: ['日', '月', '火', '水', '木', '金', '土'],
  },
  ru: {
    title: 'Календарь моего дневника',
    subtitle: 'Нажмите на золотой день, чтобы перечитать заметки, отклик оракула и сохранённый GIF.',
    backToday: 'Сегодня',
    emptyDay: 'За этот день пока нет сохранённых записей.',
    sealedDay: 'Будущие дни остаются запечатанными до местной полуночи.',
    downloadGif: 'Скачать GIF',
    deleteEntry: 'Удалить',
    entriesCount: (n) => `Записей за день: ${n}`,
    weekdays: ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'],
  },
};

function GifPreviewCard({ blob, alt }: { blob?: Blob; alt: string }) {
  const [url, setUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!blob) {
      setUrl(null);
      return;
    }
    const objUrl = URL.createObjectURL(blob);
    setUrl(objUrl);
    return () => {
      URL.revokeObjectURL(objUrl);
    };
  }, [blob]);

  if (!url) return null;
  return (
    <img
      src={url}
      alt={alt}
      className="mx-auto aspect-[9/16] w-full max-w-[200px] rounded-xl border border-[#C8A25A]/30 bg-black object-cover"
    />
  );
}

export function JournalCalendarModal({
  open,
  lang,
  city,
  weather,
  initialDateKey,
  onClose,
  onArchiveChanged,
}: {
  open: boolean;
  lang: LangCode;
  city: CityLocation;
  weather: WeatherSnapshot | null;
  initialDateKey?: string | null;
  onClose: () => void;
  onArchiveChanged?: () => void;
}) {
  const locTime = useMemo(() => getLocationTime(city, weather), [city, weather]);
  const todayKey = formatDateKey(locTime.year, locTime.month - 1, locTime.day);

  const [viewYear, setViewYear] = useState(locTime.year);
  const [viewMonth0, setViewMonth0] = useState(locTime.month - 1);
  const [selectedKey, setSelectedKey] = useState(initialDateKey || todayKey);
  const [monthCounts, setMonthCounts] = useState<Record<string, number>>({});
  const [dayEntries, setDayEntries] = useState<DiaryArchiveEntry[]>([]);
  const [loadingDay, setLoadingDay] = useState(false);

  const labels = MODAL_COPY[lang];

  useEffect(() => {
    if (!open) return;
    if (initialDateKey) {
      const [y, m] = initialDateKey.split('-').map(Number);
      if (y && m) {
        setViewYear(y);
        setViewMonth0(m - 1);
      }
      setSelectedKey(initialDateKey);
    } else {
      setViewYear(locTime.year);
      setViewMonth0(locTime.month - 1);
      setSelectedKey(todayKey);
    }
  }, [open, initialDateKey, locTime.year, locTime.month, todayKey]);

  const refreshMonth = async (y: number, m0: number) => {
    const counts = await listMonthEntryCounts(y, m0);
    setMonthCounts(counts);
  };

  const refreshDay = async (dKey: string) => {
    setLoadingDay(true);
    try {
      const rows = await listDiaryEntriesByDate(dKey);
      setDayEntries(rows);
    } finally {
      setLoadingDay(false);
    }
  };

  useEffect(() => {
    if (!open) return;
    refreshMonth(viewYear, viewMonth0);
  }, [open, viewYear, viewMonth0]);

  useEffect(() => {
    if (!open) return;
    refreshDay(selectedKey);
  }, [open, selectedKey]);

  if (!open) return null;

  const firstWeekday = new Date(viewYear, viewMonth0, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth0 + 1, 0).getDate();
  const monthLabel = new Intl.DateTimeFormat(lang, { year: 'numeric', month: 'long' }).format(
    new Date(viewYear, viewMonth0, 1)
  );

  const canNextMonth =
    viewYear < locTime.year || (viewYear === locTime.year && viewMonth0 < locTime.month - 1);

  const shiftMonth = (delta: number) => {
    playChiselTick();
    const d = new Date(viewYear, viewMonth0 + delta, 1);
    setViewYear(d.getFullYear());
    setViewMonth0(d.getMonth());
  };

  const handleDelete = async (id: string) => {
    playChiselTick();
    await deleteDiaryEntry(id);
    await Promise.all([refreshDay(selectedKey), refreshMonth(viewYear, viewMonth0)]);
    onArchiveChanged?.();
  };

  const content = (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={labels.title}
      style={{
        paddingTop: 'max(0.75rem, env(safe-area-inset-top, 0px))',
        paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom, 0px))',
      }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/82 px-3 backdrop-blur-md"
    >
      <div className="flex max-h-[88dvh] w-full max-w-[400px] lg:max-w-[680px] flex-col overflow-hidden rounded-2xl border border-[#C8A25A]/45 bg-[#121114] text-[#EDE6D6] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#C8A25A]/20 px-4 py-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#FFD97D]">
            <CalendarDays className="h-4 w-4 text-[#C8A25A]" aria-hidden="true" />
            <span>{labels.title}</span>
          </div>
          <button
            type="button"
            onClick={() => {
              playChiselTick();
              onClose();
            }}
            className="rounded-full p-1 text-[#A89F8D] hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Calendar + Entries */}
        <div className="flex-1 space-y-4 overflow-y-auto p-4">
          <p className="text-[11px] leading-relaxed text-[#A89F8D]">{labels.subtitle}</p>

          {/* Month Navigation */}
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => shiftMonth(-1)}
              className="rounded-full border border-[#C8A25A]/25 p-1.5 text-[#C8A25A] hover:bg-[#C8A25A]/15 cursor-pointer"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-[#E5C986]">{monthLabel}</span>
              {selectedKey !== todayKey && (
                <button
                  type="button"
                  onClick={() => {
                    playChiselTick();
                    setViewYear(locTime.year);
                    setViewMonth0(locTime.month - 1);
                    setSelectedKey(todayKey);
                  }}
                  className="text-[10px] text-[#FFD97D] underline cursor-pointer"
                >
                  {labels.backToday}
                </button>
              )}
            </div>
            <button
              type="button"
              disabled={!canNextMonth}
              onClick={() => shiftMonth(1)}
              className="rounded-full border border-[#C8A25A]/25 p-1.5 text-[#C8A25A] hover:bg-[#C8A25A]/15 disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* 7-column Grid */}
          <div className="grid grid-cols-7 gap-1 text-center text-[10px]">
            {labels.weekdays.map((w) => (
              <div key={w} className="py-1 text-[#8F8778]">
                {w}
              </div>
            ))}
            {Array.from({ length: firstWeekday }).map((_, i) => (
              <div key={`blank-${i}`} />
            ))}
            {Array.from({ length: daysInMonth }, (_, idx) => {
              const d = idx + 1;
              const dKey = formatDateKey(viewYear, viewMonth0, d);
              const isFuture = dKey > todayKey;
              const isSelected = dKey === selectedKey;
              const count = monthCounts[dKey] ?? 0;
              return (
                <button
                  key={dKey}
                  type="button"
                  disabled={isFuture}
                  onClick={() => {
                    if (isFuture) return;
                    playChiselTick();
                    setSelectedKey(dKey);
                  }}
                  className={`relative flex h-9 flex-col items-center justify-center rounded-lg border text-xs transition-colors ${
                    isFuture
                      ? 'border-transparent text-[#554E43] opacity-50 cursor-not-allowed'
                      : isSelected
                        ? 'border-[#FFD97D] bg-[#C8A25A]/25 text-[#FFD97D] font-semibold cursor-pointer'
                        : count > 0
                          ? 'border-[#C8A25A]/45 bg-[#C8A25A]/10 text-[#EDE6D6] hover:bg-[#C8A25A]/20 cursor-pointer'
                          : 'border-white/[0.06] bg-white/[0.02] text-[#A89F8D] hover:bg-white/[0.06] cursor-pointer'
                  }`}
                >
                  <span>{d}</span>
                  {isFuture ? (
                    <Lock className="h-2 w-2 text-[#6F6659]" aria-hidden="true" />
                  ) : count > 0 ? (
                    <span className="mt-0.5 flex items-center gap-0.5 text-[8px] leading-none text-[#FFD97D]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#FFD97D]" />
                      {count > 1 && <span>{count}</span>}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>

          {/* Selected Day Header & Entries */}
          <div className="space-y-3 border-t border-[#C8A25A]/20 pt-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#E5C986]">{selectedKey}</span>
              {dayEntries.length > 0 && (
                <span className="text-[11px] text-[#9E9382]">{labels.entriesCount(dayEntries.length)}</span>
              )}
            </div>

            {loadingDay ? (
              <p className="py-4 text-center text-xs text-[#9E9382]">…</p>
            ) : dayEntries.length === 0 ? (
              <p className="rounded-xl border border-[#C8A25A]/15 bg-black/35 p-4 text-center text-xs text-[#8F8778]">
                {selectedKey > todayKey ? labels.sealedDay : labels.emptyDay}
              </p>
            ) : (
              <div className="space-y-3">
                {dayEntries.map((entry) => {
                  const replyTpl = getOracleReplyTemplate(entry.replyCategory);
                  return (
                    <article
                      key={entry.id}
                      className="space-y-2.5 rounded-xl border border-[#C8A25A]/30 bg-black/50 p-3"
                    >
                      <div className="flex items-center justify-between text-[10px] text-[#C8A25A]">
                        <span>
                          {entry.timeLabel} · {entry.ganZhi} · {entry.cityLabel}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleDelete(entry.id)}
                          aria-label={`${labels.deleteEntry} ${entry.timeLabel}`}
                          className="inline-flex items-center gap-1 text-[#9E9382] hover:text-red-300 cursor-pointer"
                        >
                          <Trash2 className="h-3 w-3" />
                          {labels.deleteEntry}
                        </button>
                      </div>

                      <p className="text-xs leading-relaxed text-[#EDE6D6]">“{entry.sentence}”</p>

                      {entry.gifBlob && <GifPreviewCard blob={entry.gifBlob} alt={entry.sentence} />}

                      <div className="rounded-lg bg-[#C8A25A]/[0.08] px-2.5 py-1.5 text-[11px] text-[#E5C986]">
                        {replyTpl.heading[lang]} · {replyTpl.classicalSeal}
                      </div>

                      {entry.gifBlob && (
                        <button
                          type="button"
                          onClick={() => {
                            playChiselTick();
                            downloadGifBlob(entry.gifBlob!, `oracle-diary-${entry.dateKey}-${entry.timeLabel.replace(':', '')}.gif`);
                          }}
                          className="flex w-full items-center justify-center gap-1.5 rounded-full border border-[#C8A25A]/35 py-1.5 text-[11px] text-[#FFD97D] hover:bg-[#C8A25A]/15 cursor-pointer"
                        >
                          <Download className="h-3.5 w-3.5" />
                          {labels.downloadGif}
                        </button>
                      )}
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  if (typeof document === 'undefined') return content;
  return createPortal(content, document.body);
}
