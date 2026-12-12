import { exhibitLabel } from '../data/exhibitLabels';
import { useState } from 'react';
import { BookOpen, Eye, MapPin, X } from 'lucide-react';
import { LangCode, OracleGlyph } from '../types/oracle';
import { playChiselTick } from '../utils/audioAndExport';
import { lookupStandardGlyph } from '../utils/glyphDictionary';
import { OracleGlyphSvg } from './OracleGlyphSvg';

const CARD_LABELS: Record<
  LangCode,
  {
    badge: string;
    standardLabel: string;
    etymologyLabel: string;
    originLabel: string;
    showRubbing: string;
    showVector: string;
    close: string;
  }
> = {
  zh: {
    badge: '甲骨标准释义',
    standardLabel: '标准字义',
    etymologyLabel: '造字本义解析',
    originLabel: '殷墟出土参证',
    showRubbing: '看殷墟拓片',
    showVector: '看矢量刻线',
    close: '收起',
  },
  en: {
    badge: 'Standard Oracle Gloss',
    standardLabel: 'Standard Meaning',
    etymologyLabel: 'Paleographic Etymology',
    originLabel: 'Yinxu Excavation',
    showRubbing: 'View Rubbing',
    showVector: 'View Line Trace',
    close: 'Close',
  },
  fr: {
    badge: 'Définition Oraculaire Standard',
    standardLabel: 'Sens Standard',
    etymologyLabel: 'Origine Graphique',
    originLabel: 'Site de Yinxu',
    showRubbing: 'Estampage',
    showVector: 'Tracé vectoriel',
    close: 'Fermer',
  },
  de: {
    badge: 'Standard-Orakeldeutung',
    standardLabel: 'Standardbedeutung',
    etymologyLabel: 'Schriftentwicklung',
    originLabel: 'Fundort Yinxu',
    showRubbing: 'Abklatsch',
    showVector: 'Vektorlinie',
    close: 'Schließen',
  },
  es: {
    badge: 'Definición Oracular Estándar',
    standardLabel: 'Significado Estándar',
    etymologyLabel: 'Origen Paleográfico',
    originLabel: 'Sitio de Yinxu',
    showRubbing: 'Ver calco',
    showVector: 'Ver trazo',
    close: 'Cerrar',
  },
  ja: {
    badge: '甲骨文字 標準釈義',
    standardLabel: '標準の意味',
    etymologyLabel: '造字の本義',
    originLabel: '殷墟出土情報',
    showRubbing: '拓本を見る',
    showVector: '線描を見る',
    close: '閉じる',
  },
  ru: {
    badge: 'Толкование знака цзягувэнь',
    standardLabel: 'Основное значение',
    etymologyLabel: 'Палеография знака',
    originLabel: 'Раскопки Иньсюй',
    showRubbing: 'Эстампаж',
    showVector: 'Векторный контур',
    close: 'Закрыть',
  },
};

export function GlyphStandardCard({
  char,
  lang,
  corpusMap,
  onClose,
}: {
  char: string;
  lang: LangCode;
  corpusMap: Map<string, OracleGlyph>;
  onClose: () => void;
}) {
  const [showRubbing, setShowRubbing] = useState(false);
  const entry = lookupStandardGlyph(char, lang, corpusMap);
  const labels = CARD_LABELS[lang];

  return (
    <section
      aria-label={labels.badge}
      className="space-y-3 rounded-2xl border border-[#FFD97D]/45 bg-[#161311]/95 p-4 shadow-[0_12px_36px_rgba(0,0,0,0.75)]"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C8A25A]/35 bg-[#C8A25A]/15 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-[#FFD97D]">
          <BookOpen className="h-3 w-3" aria-hidden="true" />
          {labels.badge}
        </span>
        <button
          type="button"
          onClick={() => {
            playChiselTick();
            onClose();
          }}
          aria-label={labels.close}
          className="inline-flex items-center gap-1 rounded-full border border-[#C8A25A]/25 px-2 py-0.5 text-[10px] text-[#C7BBA7] hover:text-[#FFD97D] cursor-pointer"
        >
          <X className="h-3 w-3" />
          {labels.close}
        </button>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex flex-col items-center gap-1.5 shrink-0">
          <div className="rounded-xl border border-[#C8A25A]/30 bg-black/60 p-2.5">
            <OracleGlyphSvg
              glyph={entry.glyph ?? null}
              fallbackChar={entry.char}
              showRubbing={showRubbing}
              sizeClass="w-16 h-16"
              glowing={true}
            />
          </div>
          {entry.glyph?.rubbing && (
            <button
              type="button"
              onClick={() => {
                playChiselTick();
                setShowRubbing((v) => !v);
              }}
              className="inline-flex items-center gap-1 text-[10px] text-[#C8A25A] hover:text-[#FFD97D] cursor-pointer"
            >
              <Eye className="h-3 w-3" />
              {showRubbing ? labels.showVector : labels.showRubbing}
            </button>
          )}
        </div>

        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="flex flex-wrap items-baseline gap-2">
            <span className="font-serif-cn text-2xl font-semibold text-[#FFD97D]">{entry.char}</span>
            {entry.pinyin && <span className="text-xs font-mono text-[#E5C986]">/{entry.pinyin}/</span>}
            {entry.unicode && <span className="text-[10px] font-mono text-[#8F8778]">U+{entry.unicode}</span>}
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-wider text-[#9E9382]">{labels.standardLabel}</p>
            <p className="text-xs font-medium text-[#EDE6D6]">{entry.gloss[lang]}</p>
          </div>
        </div>
      </div>

      <div className="space-y-1 border-t border-[#C8A25A]/15 pt-2.5">
        <p className="text-[10px] uppercase tracking-wider text-[#9E9382]">{labels.etymologyLabel}</p>
        <p className="text-xs leading-relaxed text-[#D7C6A5]">{entry.etymology[lang]}</p>
      </div>

      <p className="flex items-center gap-1.5 text-[10px] text-[#A89F8D]">
        <MapPin className="h-3 w-3 shrink-0 text-[#C8A25A]" aria-hidden="true" />
        <span>
          {labels.originLabel}：{lang === 'zh' ? entry.siteZh : exhibitLabel(entry.siteEn, lang)} · {exhibitLabel(entry.era, lang)}
        </span>
      </p>
    </section>
  );
}
