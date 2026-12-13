import React, { useMemo, useState } from 'react';
import { BookOpen, Download, Eye, Layers } from 'lucide-react';
import { UI_TEXT } from '../data/i18n';
import { getDistanceToAnyangKm } from '../data/semanticHub';
import { CityLocation, DecodedToken, LangCode, OracleGlyph } from '../types/oracle';
import { exportMuseumPoster, playChiselTick } from '../utils/audioAndExport';
import { decodeNameToOracle, decodePhraseToOracle } from '../utils/oracleEngine';
import { OracleGlyphSvg } from './OracleGlyphSvg';
import { COMMON_COPY } from '../data/commonCopy';
import { EVOLUTION_REFERENCES, getEvolutionSpecimen, getScriptFontFallback, YANG_BRONZE_VARIANT } from '../data/glyphEvolution';
import { getRadicalDerivation, RADICAL_DISCLOSURE } from '../data/radicalFallback';
import { SIMP_TO_TRAD } from '../data/semanticHub';

interface DecoderStageProps {
  lang: LangCode;
  corpusMap: Map<string, OracleGlyph>;
  city: CityLocation;
}

const SAMPLES = ['Aurora', 'Lucas', 'Sophia', 'Chloe', '安阳', '日月'];
const phraseSamples = {
  zh: ['太阳 雨 龙', '咖啡'], en: ['sun rain dragon', 'coffee'], fr: ['soleil pluie dragon', 'café'],
  de: ['Sonne Regen Drache', 'Kaffee'], es: ['sol lluvia dragón', 'café'], ja: ['太陽 雨 竜', 'コーヒー'],
  ru: ['солнце дождь дракон', 'кофе'],
};
const comparisonText: Record<LangCode, [string, string]> = {
  zh: ['现代字形', '字形对照'],
  en: ['Modern form', 'Compare recorded forms'],
  fr: ['Forme moderne', 'Comparer les graphies'],
  de: ['Moderne Form', 'Belegte Formen vergleichen'],
  es: ['Forma moderna', 'Comparar las grafías'],
  ja: ['現代字形', '字形の比較'],
  ru: ['Современная форма', 'Сравнить известные начертания'],
};

function SpecimenThumb({
  file,
  alt,
  className,
  fallback,
}: {
  file: string;
  alt: string;
  className: string;
  fallback: React.ReactNode;
}) {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>('loading');
  if (status === 'error') return <>{fallback}</>;
  return (
    <div className="relative h-full w-full flex items-center justify-center">
      {status !== 'loaded' && (
        <div className="absolute inset-0 flex items-center justify-center">{fallback}</div>
      )}
      <img
        src={`./evolution/${file}`}
        alt={alt}
        onLoad={() => setStatus('loaded')}
        onError={() => setStatus('error')}
        className={`${className} transition-opacity duration-300 ${status === 'loaded' ? 'opacity-100' : 'opacity-0'}`}
      />
    </div>
  );
}

export const DecoderStage: React.FC<DecoderStageProps> = ({ lang, corpusMap, city }) => {
  const t = UI_TEXT[lang];
  const [mode, setMode] = useState<'name' | 'phrase'>('name');
  const [input, setInput] = useState('Aurora');
  const [submitted, setSubmitted] = useState('Aurora');
  const [evoStage, setEvoStage] = useState(0);
  const [showRubbing, setShowRubbing] = useState(false);
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [carveKey, setCarveKey] = useState(1);

  const distKm = useMemo(() => getDistanceToAnyangKm(city.lat, city.lng), [city]);

  const result = useMemo(() => {
    if (mode === 'name' || /^(?:安阳|安陽)$/.test(submitted)) {
      return decodeNameToOracle(submitted, lang, corpusMap);
    }
    const tokens = decodePhraseToOracle(submitted, lang, corpusMap);
    return {
      displayName: submitted,
      origin: 'Semantic Oracle Mapping',
      meaning: tokens[0]?.compoundLabel || tokens.map((x) => x.concept.gloss[lang]).join(' · '),
      blessing: tokens[0]?.concept.etymology[lang] || '',
      tokens,
    };
  }, [mode, submitted, lang, corpusMap]);

  const activeToken: DecodedToken | undefined = result.tokens[selectedIdx] || result.tokens[0];
  const [modernLabel, comparisonLabel] = comparisonText[lang];
  const stageLabels = [t.stageOracle, t.stageBronze, t.stageSeal, t.stageClerical, modernLabel];
  const selectedChar = activeToken?.concept.char;
  const showCorpusRubbing = showRubbing && evoStage === 0 && Boolean(activeToken?.glyph?.rubbing);
  const selectedSpecimen = selectedChar && !showCorpusRubbing ? getEvolutionSpecimen(selectedChar, evoStage) : null;
  const selectedFontFallback = !selectedSpecimen && selectedChar ? getScriptFontFallback(evoStage, selectedChar) : null;
  const activeDerivation =
    selectedChar && !activeToken?.glyph && !selectedSpecimen && !getScriptFontFallback(0, selectedChar)
      ? getRadicalDerivation(selectedChar) || getRadicalDerivation(SIMP_TO_TRAD[selectedChar] || selectedChar)
      : null;
  const reference = selectedChar ? EVOLUTION_REFERENCES[selectedChar] : undefined;

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    playChiselTick();
    setSelectedIdx(0);
    setCarveKey((k) => k + 1);
    setSubmitted(input.trim() || 'Aurora');
  };

  return (
    <div className="space-y-6 lg:space-y-0 lg:grid lg:grid-cols-12 lg:gap-x-7 lg:gap-y-5 lg:items-start pb-6">
      {/* Clean Minimal Input Strip (No Clunky Boxes) */}
      <div className="pt-2 lg:pt-5 lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:rounded-2xl lg:border lg:border-[#C8A25A]/20 lg:bg-[#111013]/85 lg:p-5">
        <div className="flex items-center justify-center gap-6 mb-4 text-xs tracking-widest uppercase">
          <button
            type="button"
            onClick={() => {
              playChiselTick();
              setMode('name');
            }}
            className={`pb-1 border-b transition-colors cursor-pointer ${
              mode === 'name'
                ? 'border-[#FFD97D] text-[#FFD97D]'
                : 'border-transparent text-[#756E61] hover:text-[#D6CEBE]'
            }`}
          >
            {t.modeName}
          </button>
          <button
            type="button"
            onClick={() => {
              playChiselTick();
              setMode('phrase');
            }}
            className={`pb-1 border-b transition-colors cursor-pointer ${
              mode === 'phrase'
                ? 'border-[#FFD97D] text-[#FFD97D]'
                : 'border-transparent text-[#756E61] hover:text-[#D6CEBE]'
            }`}
          >
            {t.modePhrase}
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex items-center gap-2 border-b border-[#C8A25A]/30 pb-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t.inputPlaceholder}
            className="flex-1 bg-transparent text-sm text-[#EDE6D6] placeholder:text-[#5B5449] outline-none py-1"
          />
          <button
            type="submit"
            data-cursor="carve"
            className="px-4 py-1.5 rounded-full bg-[#C8A25A]/20 hover:bg-[#C8A25A]/35 border border-[#C8A25A]/50 text-xs text-[#FFD97D] tracking-wider uppercase cursor-pointer transition-colors"
          >
            {t.btnDecode}
          </button>
        </form>

        <div className="mt-2.5 flex flex-wrap gap-1.5 justify-center">
          {[...SAMPLES, ...phraseSamples[lang]].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => {
                playChiselTick();
                const isPhrase = s.includes(' ') || phraseSamples[lang].includes(s);
                setMode(isPhrase ? 'phrase' : 'name');
                setInput(s);
                setSubmitted(s);
                setSelectedIdx(0);
                setCarveKey((k) => k + 1);
              }}
              className="px-2.5 py-0.5 rounded-full text-[11px] text-[#8F8778] hover:text-[#FFD97D] bg-white/[0.02] hover:bg-[#C8A25A]/10 transition-colors cursor-pointer"
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Hero Seal Exhibition Space (Generous Breathing Room) */}
      <div className="py-2 lg:py-6 lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:row-span-2 lg:rounded-2xl lg:border lg:border-[#C8A25A]/20 lg:bg-[#100F13]/80 lg:px-6 flex flex-col items-center text-center">
        <div className="text-[10px] tracking-[0.26em] uppercase text-[#C8A25A]/80">
          {mode === 'name' ? COMMON_COPY[lang].nameImagery : COMMON_COPY[lang].phraseImagery}
        </div>
        <h2 className="font-display text-2xl lg:text-3xl text-[#EDE6D6] mt-1">{result.displayName}</h2>

        <div className="my-6 flex flex-wrap items-center justify-center gap-6">
          {result.tokens.map((tk, i) => {
            const active = i === selectedIdx;
            const char = tk.concept.char;
            const useRubbing = evoStage === 0 && showRubbing && Boolean(tk.glyph?.rubbing);
            const specimen = !useRubbing && getEvolutionSpecimen(char, evoStage);
            const stageFont = !specimen ? getScriptFontFallback(evoStage, char) : null;
            return (
              <button
                key={`${carveKey}-${tk.concept.id}-${i}`}
                type="button"
                data-cursor="loupe"
                onClick={() => {
                  playChiselTick();
                  setSelectedIdx(i);
                }}
                className={`relative overflow-hidden flex flex-col items-center p-3 rounded-2xl transition-all cursor-pointer ${
                  active
                    ? 'bg-[#C8A25A]/[0.07] ring-1 ring-[#FFD97D]/45'
                    : 'opacity-70 hover:opacity-100'
                }`}
              >
                <span
                  key={`sweep-${evoStage}-${carveKey}`}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-[#FFD97D]/25 to-transparent animate-oracle-sweep"
                />
                {specimen ? (
                  <div className="w-24 h-24 rounded-xl bg-[#E8D3A9] p-2.5 flex items-center justify-center">
                    <SpecimenThumb
                      key={specimen.file}
                      file={specimen.file}
                      alt={`${char} · ${stageLabels[evoStage]}`}
                      className="h-full w-full object-contain mix-blend-multiply"
                      fallback={
                        evoStage === 0 && tk.glyph ? (
                          <OracleGlyphSvg
                            glyph={tk.glyph}
                            fallbackChar={char}
                            sizeClass="w-full h-full"
                            glowing={false}
                            corpusMap={corpusMap}
                            lang={lang}
                          />
                        ) : stageFont ? (
                          <span
                            className="text-5xl text-[#1D1610] select-none font-serif-cn"
                            style={{ fontFamily: stageFont.fontFamily }}
                          >
                            {stageFont.renderChar}
                          </span>
                        ) : (
                          <span className="px-1 text-center text-[10px] leading-tight text-[#5E4A2D]">
                            {t.evolutionMissing}
                          </span>
                        )
                      }
                    />
                  </div>
                ) : evoStage === 0 ? (
                  <OracleGlyphSvg
                    glyph={tk.glyph}
                    fallbackChar={char}
                    showRubbing={useRubbing}
                    animateCarve={!useRubbing && Boolean(tk.glyph)}
                    sizeClass="w-24 h-24"
                    corpusMap={corpusMap}
                    lang={lang}
                  />
                ) : evoStage === 4 ? (
                  <span className="w-24 h-24 flex items-center justify-center text-5xl font-serif-cn">{char}</span>
                ) : stageFont ? (
                  <span
                    className="w-24 h-24 rounded-xl bg-[#E8D3A9] text-[#1D1610] flex items-center justify-center text-6xl select-none shadow-inner"
                    style={{ fontFamily: stageFont.fontFamily }}
                  >
                    {stageFont.renderChar}
                  </span>
                ) : (
                  <span className="w-24 h-24 rounded-xl border border-dashed border-[#C8A25A]/30 bg-black/35 px-2 flex flex-col items-center justify-center gap-1 text-center">
                    <span className="text-lg font-serif-cn text-[#A89F8D]/60">{char}</span>
                    <span className="text-[10px] leading-tight text-[#A89F8D]">{t.evolutionMissing}</span>
                  </span>
                )}
                <span className="mt-2.5 text-xs font-serif-cn text-[#FFD97D]">
                  {char}
                  {evoStage === 0 && tk.glyph && !specimen ? ` · #${tk.glyph.id}` : ''}
                </span>
              </button>
            );
          })}
        </div>

        <p className="text-xs sm:text-sm text-[#C7BFAE] leading-relaxed px-2 max-w-[360px] lg:max-w-[580px]">
          {result.meaning}
        </p>
        {result.blessing && (
          <p className="mt-2 font-editorial italic text-base text-[#FFD97D]/90 px-4">
            “{result.blessing}”
          </p>
        )}
      </div>

      <div className="px-2 lg:px-5 lg:py-5 lg:col-span-7 lg:col-start-6 lg:row-start-3 lg:rounded-2xl lg:border lg:border-[#C8A25A]/20 lg:bg-[#100F13]/80 space-y-4">
        <div>
          <div className="flex items-center justify-between text-[11px] mb-1.5">
            <span className="flex items-center gap-1.5 text-[#C8A25A] uppercase tracking-wider">
              <Layers className="w-3.5 h-3.5" />
              {comparisonLabel}{selectedChar ? ` · ${selectedChar}` : ''}
            </span>
            <span className="text-[#FFD97D]">{stageLabels[evoStage]}</span>
          </div>
          {selectedChar && (
            <div className="grid grid-cols-5 gap-1.5">
              {stageLabels.map((label, stage) => {
                const specimen = getEvolutionSpecimen(selectedChar, stage);
                const cellFont = !specimen ? getScriptFontFallback(stage, selectedChar) : null;
                return (
                  <button key={stage} type="button" aria-label={label} aria-pressed={evoStage === stage}
                    onClick={() => { playChiselTick(); setEvoStage(stage); }}
                    className={`flex min-h-[5.2rem] flex-col items-center justify-between gap-1 rounded-lg border p-1.5 text-[10px] cursor-pointer ${evoStage === stage ? 'border-[#E5C986] bg-[#C8A25A]/10 text-[#FFD97D]' : 'border-[#C8A25A]/20 text-[#D7C6A5]'}`}>
                    <span className="leading-tight text-center">{label}</span>
                    {specimen ? (
                      <SpecimenThumb
                        key={specimen.file}
                        file={specimen.file}
                        alt=""
                        className="h-10 w-10 rounded bg-[#E8D3A9] object-contain p-1"
                        fallback={
                          stage === 0 && activeToken?.glyph ? (
                            <OracleGlyphSvg glyph={activeToken.glyph} fallbackChar={selectedChar} sizeClass="w-10 h-10" glowing={false} corpusMap={corpusMap} lang={lang} />
                          ) : cellFont ? (
                            <span
                              className="h-10 w-10 rounded bg-[#E8D3A9] text-[#1D1610] flex items-center justify-center text-2xl leading-none font-serif-cn"
                              style={{ fontFamily: cellFont.fontFamily }}
                            >
                              {cellFont.renderChar}
                            </span>
                          ) : (
                            <span className="text-[9px] leading-tight text-[#A89F8D]">{lang === 'zh' ? '暂缺' : 'N/A'}</span>
                          )
                        }
                      />
                    ) : stage === 0 && (activeToken?.glyph || cellFont) ? (
                      <OracleGlyphSvg glyph={activeToken?.glyph || null} fallbackChar={selectedChar} sizeClass="w-10 h-10" glowing={false} corpusMap={corpusMap} lang={lang} />
                    ) : stage === 4 ? (
                      <span className="font-serif-cn text-2xl leading-none h-10 flex items-center justify-center">{selectedChar}</span>
                    ) : cellFont ? (
                      <span
                        className="h-10 w-10 rounded bg-[#E8D3A9] text-[#1D1610] flex items-center justify-center text-2xl leading-none"
                        style={{ fontFamily: cellFont.fontFamily }}
                      >
                        {cellFont.renderChar}
                      </span>
                    ) : (
                      <span className="h-10 flex items-center text-[9px] leading-tight text-[#8F8778]">{lang === 'zh' ? '暂无字形' : 'Unrecorded'}</span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {selectedSpecimen && (
          <div className="space-y-1 text-center text-xs text-[#A89F8D]">
            <a href={selectedSpecimen.source} target="_blank" rel="noreferrer" className="text-[#FFD97D] underline">
              {t.evolutionSource} · {lang === 'zh' ? selectedSpecimen.labelZh : lang === 'en' ? selectedSpecimen.label :
                selectedSpecimen.file === 'yang-bronze-10173.png' ? ({ fr: 'Bassin de Guo Ji Zi Bai', de: 'Becken des Guo Ji Zi Bai', es: 'Cuenca de Guo Ji Zi Bai', ja: '虢季子白盤', ru: 'Бронзовый таз Го Цзи Цзыбай' }[lang] + ' · Jicheng 10173') :
                [selectedSpecimen.label.split(' · ')[0], stageLabels[evoStage]].join(' · ')}
            </a>
            {reference && reference !== selectedSpecimen.source && (
              <a href={reference} target="_blank" rel="noreferrer" className="block underline">{t.evolutionReference}</a>
            )}
          </div>
        )}
        {!selectedSpecimen && selectedFontFallback && (
          <div className="text-center text-xs text-[#A89F8D]">
            <a href={selectedFontFallback.source} target="_blank" rel="noreferrer" className="text-[#E5C986] underline">
              {selectedFontFallback.label[lang]}
            </a>
          </div>
        )}
        {showRubbing && evoStage === 0 && activeToken && !activeToken.glyph?.rubbing && (
          <p className="text-center text-[11px] text-[#A89F8D]">
            {lang === 'zh'
              ? `「${activeToken.concept.char}」暂未收录原拓片，已保持矢量/档案字形`
              : `No rubbing scan attached for "${activeToken.concept.char}"; showing attested form`}
          </p>
        )}
        {selectedChar === '陽' && evoStage === 1 && (
          <a href={YANG_BRONZE_VARIANT.source} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 text-xs text-[#D7C6A5] underline">
            <img src={`./evolution/${YANG_BRONZE_VARIANT.file}`} alt="" className="w-12 h-12 rounded bg-[#E8D3A9] object-contain" />
            {{ zh: YANG_BRONZE_VARIANT.labelZh, en: YANG_BRONZE_VARIANT.label, fr: 'Tripode de Nangong Liu · Jicheng 02805', de: 'Dreifuß des Nangong Liu · Jicheng 02805', es: 'Trípode de Nangong Liu · Jicheng 02805', ja: '南宮柳鼎 · 殷周金文集成 02805', ru: 'Треножник Наньгун Лю · Jicheng 02805' }[lang]}
          </a>
        )}

        <div className="flex items-center justify-center gap-3 pt-1">
          {result.tokens.some((token) => token.glyph?.rubbing) && evoStage === 0 && (
            <button
              type="button"
              onClick={() => {
                playChiselTick();
                setShowRubbing((v) => !v);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs border border-[#C8A25A]/35 text-[#FFD97D] bg-[#C8A25A]/10 cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
              {showRubbing ? t.vectorToggle : t.rubbingToggle}
            </button>
          )}
          <button
            type="button"
            onClick={() =>
              exportMuseumPoster({
                title: result.displayName,
                subtitle: result.meaning,
                footerNote: result.blessing,
                tokens: result.tokens,
                distanceKm: distKm,
                lang,
                filename: `oracle-seal-${result.displayName.replace(/\s+/g, '-')}.png`,
              })
            }
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs border border-[#C8A25A]/40 text-[#EDE6D6] hover:border-[#FFD97D] cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-[#C8A25A]" />
            {t.sealCardBtn}
          </button>
        </div>
      </div>

      {/* Minimal Scholarly Provenance Footer */}
      {activeToken && (
        <div className="pt-4 lg:pt-5 lg:col-span-5 lg:col-start-1 lg:row-start-2 border-t border-[#C8A25A]/15 lg:border lg:border-[#C8A25A]/20 lg:rounded-2xl lg:bg-[#111013]/85 lg:p-5 text-xs text-[#8F8778] space-y-1.5 px-1">
          <div className="flex items-center justify-between text-[#C8A25A]">
            <span className="flex items-center gap-1.5 uppercase tracking-wider text-[10px]">
              <BookOpen className="w-3.5 h-3.5" />
              {activeToken.concept.gloss[lang]}
            </span>
            {evoStage === 0 && !selectedSpecimen && activeToken.glyph && (
              <a href="https://github.com/aylqs2025/oracle-bone-jgw-1203" target="_blank" rel="noreferrer" className="font-mono text-[10px] underline">
                jgw-{String(activeToken.glyph.id).padStart(4, '0')}
              </a>
            )}
          </div>
          <p className="text-[#A89F8D] leading-relaxed">
            {activeDerivation ? RADICAL_DISCLOSURE[lang].note(activeDerivation.hint) : activeToken.concept.etymology[lang]}
          </p>
          <p className="text-[10px] text-[#756E61]">
            {distKm.toLocaleString(lang)} {t.kmFromAnyang}
          </p>
        </div>
      )}
    </div>
  );
};
