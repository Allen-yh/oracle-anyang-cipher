import { useState } from 'react';
import { createPortal } from 'react-dom';
import { Feather, Lock, Pickaxe, Sparkles, X } from 'lucide-react';
import { motion } from 'motion/react';
import { LangCode, MonthlyHallTheme } from '../types/oracle';
import { playBrushSweep, playChiselTick } from '../utils/audioAndExport';
import { CalendarWalletSnapshot } from '../utils/calendarArchive';

const CONFIRM_COPY: Record<
  LangCode,
  {
    badge: string;
    title: string;
    maskedLabel: string;
    hallPrefix: string;
    walletLine: (total: number, daily: number, bonus: number) => string;
    excavateBtn: string;
    excavatingBtn: string;
    emptyTitle: string;
    emptyBody: string;
    goDivination: string;
    goJournal: string;
    cancel: string;
  }
> = {
  zh: {
    badge: '往期探方 · 封土盲盒',
    title: '拂去尘土，启封这一日的殷契',
    maskedLabel: '封土未掘 · 字形尚在黄土之下',
    hallPrefix: '所属月度展厅',
    walletLine: (t, d, b) => `当前可用补拓签：${t} 枚（今日补给 ${d} · 互动奖励 ${b}）`,
    excavateBtn: '消耗 1 枚补拓签 · 拂尘出土',
    excavatingBtn: '正在拂尘拓印…',
    emptyTitle: '今日补拓签已用尽',
    emptyBody: '当地明晨 00:00 将自动补发 2 枚；你也可以通过一次「灼骨/蓍草问卜」或「刻录日记」立即再获 +1 枚。',
    goDivination: '去问卜领 +1 签',
    goJournal: '去写日记领 +1 签',
    cancel: '暂不开启',
  },
  en: {
    badge: 'Past Trench · Buried Mystery',
    title: 'Brush away the loess to unseal this day',
    maskedLabel: 'Buried beneath Anyang soil — glyph concealed until excavated',
    hallPrefix: 'Exhibition Hall',
    walletLine: (t, d, b) => `Excavation Passes: ${t} (${d} daily · ${b} bonus)`,
    excavateBtn: 'Spend 1 Pass · Excavate & Reveal',
    excavatingBtn: 'Brushing off loess…',
    emptyTitle: 'No Excavation Passes Left Today',
    emptyBody: '2 daily passes refill at local midnight, or complete a Divination reading or save a Journal Scroll to earn +1 right away.',
    goDivination: 'Divine (+1 Pass)',
    goJournal: 'Write Journal (+1 Pass)',
    cancel: 'Keep Sealed',
  },
  fr: {
    badge: 'Carré de Fouille · Mystère Enfouie',
    title: 'Balayez la poussière pour exhumer ce jour',
    maskedLabel: 'Enfoui sous le lœss — caractère caché jusqu’à l’ouverture',
    hallPrefix: 'Salle d’Exposition',
    walletLine: (t, d, b) => `Jetons de fouille : ${t} (${d} du jour · ${b} bonus)`,
    excavateBtn: 'Utiliser 1 jeton · Exhumer',
    excavatingBtn: 'Dépoussiérage en cours…',
    emptyTitle: 'Plus de jetons de fouille aujourd’hui',
    emptyBody: '2 jetons reviennent à minuit locale, ou effectuez une divination / enregistrez un journal pour en gagner +1.',
    goDivination: 'Divination (+1)',
    goJournal: 'Journal (+1)',
    cancel: 'Laisser scellé',
  },
  de: {
    badge: 'Grabungsfeld · Verborgenes Kapitel',
    title: 'Staub abfegen und diesen Tag freilegen',
    maskedLabel: 'Unter Anyangs Löss verborgen — Zeichen bleibt bis zur Grabung geheim',
    hallPrefix: 'Ausstellungssaal',
    walletLine: (t, d, b) => `Grabungsmarken: ${t} (${d} täglich · ${b} Bonus)`,
    excavateBtn: '1 Marke einsetzen · Freilegen',
    excavatingBtn: 'Löss wird abgetragen…',
    emptyTitle: 'Heute keine Grabungsmarken mehr',
    emptyBody: 'Um Mitternacht folgen 2 neue Marken, oder schließe ein Orakel bzw. Tagebuch für sofort +1 Marke ab.',
    goDivination: 'Orakel (+1 Marke)',
    goJournal: 'Tagebuch (+1 Marke)',
    cancel: 'Verschlossen lassen',
  },
  es: {
    badge: 'Cata Antigua · Misterio Enterrado',
    title: 'Despeja el polvo para revelar este día',
    maskedLabel: 'Oculto bajo la tierra de Anyang hasta ser excavado',
    hallPrefix: 'Sala de Exposición',
    walletLine: (t, d, b) => `Pases de excavación: ${t} (${d} diarios · ${b} extra)`,
    excavateBtn: 'Usar 1 pase · Excavar y revelar',
    excavatingBtn: 'Limpiando el polvo…',
    emptyTitle: 'Sin pases de excavación hoy',
    emptyBody: 'A medianoche recibirás 2 pases nuevos, o completa una adivinación o guarda un diario para ganar +1 al instante.',
    goDivination: 'Consultar (+1)',
    goJournal: 'Escribir Diario (+1)',
    cancel: 'Mantener sellado',
  },
  ja: {
    badge: '過去の遺構・封土ミステリー',
    title: '黄土を払い、この日の殷契を発掘する',
    maskedLabel: '未発掘・掘り起こすまで甲骨文字は秘密のままです',
    hallPrefix: '月間展示室',
    walletLine: (t, d, b) => `発掘札：残り ${t} 枚（本日分 ${d}・特典 ${b}）`,
    excavateBtn: '発掘札を 1 枚使って開封',
    excavatingBtn: '黄土を払っています…',
    emptyTitle: '本日の発掘札を使い切りました',
    emptyBody: '現地時間0時に2枚補充されます。また、占いを完了するか日記を保存するとすぐ +1 枚獲得できます。',
    goDivination: '占いで +1 枚獲得',
    goJournal: '日記保存で +1 枚獲得',
    cancel: '封印のままにする',
  },
  ru: {
    badge: 'Прошлый раскоп · Тайна под землёй',
    title: 'Сметите пыль, чтобы открыть этот день',
    maskedLabel: 'Скрыто под слоем лёсса — знак неизвестен до вскрытия',
    hallPrefix: 'Зал экспозиции',
    walletLine: (t, d, b) => `Жетоны раскопок: ${t} (дневных ${d} · бонус ${b})`,
    excavateBtn: 'Потратить 1 жетон · Открыть',
    excavatingBtn: 'Сметаем пыль…',
    emptyTitle: 'Жетоны на сегодня закончились',
    emptyBody: 'В полночь поступят 2 новых жетона, либо завершите гадание или сохраните запись в дневник для +1 жетона.',
    goDivination: 'Гадание (+1)',
    goJournal: 'Дневник (+1)',
    cancel: 'Оставить скрытым',
  },
};

export function ExcavationConfirmModal({
  open,
  lang,
  dateKey,
  ganZhi,
  theme,
  wallet,
  onConfirm,
  onClose,
  onGoDivination,
  onGoJournal,
}: {
  open: boolean;
  lang: LangCode;
  dateKey: string;
  ganZhi: string;
  theme: MonthlyHallTheme;
  wallet: CalendarWalletSnapshot;
  onConfirm: () => void;
  onClose: () => void;
  onGoDivination: () => void;
  onGoJournal?: () => void;
}) {
  const [sweeping, setSweeping] = useState(false);

  if (!open) return null;
  const copy = CONFIRM_COPY[lang];
  const hasPass = wallet.totalPasses > 0;

  const handleExcavate = () => {
    if (!hasPass || sweeping) return;
    playBrushSweep();
    setSweeping(true);
    window.setTimeout(() => {
      setSweeping(false);
      onConfirm();
    }, 480);
  };

  const node = (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={copy.title}
      className="fixed inset-0 z-[110] flex items-center justify-center bg-black/85 px-4 backdrop-blur-md"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="w-full max-w-[380px] rounded-2xl border border-[#C8A25A]/45 bg-[#121114] p-5 text-[#EDE6D6] shadow-2xl space-y-4"
      >
        <div className="flex items-start justify-between gap-2">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1 rounded-full border border-[#C8A25A]/35 bg-[#C8A25A]/10 px-2.5 py-0.5 text-[10px] tracking-wider text-[#FFD97D]">
              <Pickaxe className="h-3 w-3" aria-hidden="true" />
              {copy.badge}
            </span>
            <h3 className="font-display text-base text-[#EDE6D6]">{copy.title}</h3>
          </div>
          <button
            type="button"
            onClick={() => {
              playChiselTick();
              onClose();
            }}
            className="rounded-full p-1 text-[#A89F8D] hover:text-white cursor-pointer"
            aria-label={copy.cancel}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Buried Non-Spoiler Preview Card */}
        <div className="relative overflow-hidden rounded-xl border border-dashed border-[#C8A25A]/35 bg-[#0A090B] p-4 text-center space-y-2">
          <div
            className={`mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-[#C8A25A]/30 bg-[radial-gradient(circle,rgba(200,162,90,0.16),transparent_72%)] transition-transform duration-500 ${
              sweeping ? 'scale-110 rotate-12' : ''
            }`}
          >
            <span className="font-serif-cn text-3xl text-[#C8A25A]/80 select-none">？</span>
          </div>
          <div className="text-xs font-mono tracking-wider text-[#FFD97D]">
            {dateKey} · {ganZhi}
          </div>
          <div className="text-[11px] text-[#9E9382]">{copy.maskedLabel}</div>
          <div className="pt-1 border-t border-[#C8A25A]/15 text-[10px] text-[#C8A25A]/90">
            {copy.hallPrefix}: {theme.title[lang]}
          </div>
        </div>

        <div className="rounded-xl border border-[#C8A25A]/20 bg-black/40 px-3 py-2 text-center text-[11px] text-[#D7C6A5]">
          {copy.walletLine(wallet.totalPasses, wallet.dailyFreeRemaining, wallet.bonusPasses)}
        </div>

        {hasPass ? (
          <div className="space-y-2">
            <button
              type="button"
              disabled={sweeping}
              onClick={handleExcavate}
              className="flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#C8A25A] hover:bg-[#d8b46d] px-4 py-2 text-xs font-semibold tracking-wider text-[#110D0B] cursor-pointer transition-colors disabled:opacity-70"
            >
              <Pickaxe className="h-4 w-4" aria-hidden="true" />
              <span>{sweeping ? copy.excavatingBtn : copy.excavateBtn}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="w-full py-1.5 text-[11px] text-[#8F8778] hover:text-[#EDE6D6] cursor-pointer"
            >
              {copy.cancel}
            </button>
          </div>
        ) : (
          <div className="space-y-3 rounded-xl border border-[#E04F33]/35 bg-[#9E2B1C]/10 p-3 text-center">
            <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-[#FFB39A]">
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{copy.emptyTitle}</span>
            </div>
            <p className="text-[11px] leading-relaxed text-[#D7C6A5]">{copy.emptyBody}</p>
            <div className="flex flex-wrap justify-center gap-2">
              <button
                type="button"
                onClick={() => {
                  playChiselTick();
                  onClose();
                  onGoDivination();
                }}
                className="inline-flex items-center gap-1 rounded-full border border-[#C8A25A]/50 bg-[#C8A25A]/15 hover:bg-[#C8A25A]/25 px-3 py-1.5 text-[11px] font-medium text-[#FFD97D] cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                {copy.goDivination}
              </button>
              {onGoJournal && (
                <button
                  type="button"
                  onClick={() => {
                    playChiselTick();
                    onClose();
                    onGoJournal();
                  }}
                  className="inline-flex items-center gap-1 rounded-full border border-[#C8A25A]/50 bg-[#C8A25A]/15 hover:bg-[#C8A25A]/25 px-3 py-1.5 text-[11px] font-medium text-[#FFD97D] cursor-pointer"
                >
                  <Feather className="h-3.5 w-3.5" aria-hidden="true" />
                  {copy.goJournal}
                </button>
              )}
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );

  if (typeof document === 'undefined') return node;
  return createPortal(node, document.body);
}
