import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { getScriptFontFallback } from '../data/glyphEvolution';
import { getRadicalDerivation, RADICAL_DISCLOSURE } from '../data/radicalFallback';
import { SIMP_TO_TRAD } from '../data/semanticHub';
import { LangCode, OracleGlyph } from '../types/oracle';

interface OracleGlyphSvgProps {
  glyph: OracleGlyph | null;
  fallbackChar: string;
  showRubbing?: boolean;
  sizeClass?: string;
  glowing?: boolean;
  animateCarve?: boolean;
  corpusMap?: Map<string, OracleGlyph>;
  lang?: LangCode;
}

function renderVectorPaths(
  glyph: OracleGlyph,
  sizeClass: string,
  glowing: boolean,
  animateCarve: boolean,
  dimmed = false
) {
  return (
    <svg
      data-cursor="loupe"
      viewBox={glyph.viewBox}
      className={`${sizeClass} overflow-visible select-none transition-all duration-500 ${dimmed ? 'opacity-25' : ''}`}
      style={{
        filter: glowing
          ? 'drop-shadow(0 0 10px rgba(232, 122, 62, 0.35)) drop-shadow(0 0 3px rgba(255, 217, 125, 0.55))'
          : undefined,
      }}
    >
      <defs>
        <linearGradient id="oracleGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFE9A3" />
          <stop offset="55%" stopColor="#D7AD5B" />
          <stop offset="100%" stopColor="#B87A3D" />
        </linearGradient>
      </defs>
      {glyph.paths.map((d, idx) =>
        animateCarve ? (
          <motion.path
            key={`${glyph.id}-${idx}`}
            d={d}
            fill="none"
            stroke="url(#oracleGoldGrad)"
            strokeWidth={1.35}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0.25 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{
              duration: 0.55,
              delay: idx * 0.09,
              ease: [0.22, 1, 0.36, 1],
            }}
          />
        ) : (
          <path
            key={idx}
            d={d}
            fill="none"
            stroke="url(#oracleGoldGrad)"
            strokeWidth={1.35}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )
      )}
    </svg>
  );
}

export const OracleGlyphSvg: React.FC<OracleGlyphSvgProps> = ({
  glyph,
  fallbackChar,
  showRubbing = false,
  sizeClass = 'w-28 h-28',
  glowing = true,
  animateCarve = false,
  corpusMap,
  lang = 'zh',
}) => {
  const [rubbingState, setRubbingState] = useState<'loading' | 'loaded' | 'error'>('loading');

  useEffect(() => {
    setRubbingState('loading');
  }, [glyph?.rubbing, showRubbing]);

  if (showRubbing && glyph?.rubbing) {
    return (
      <div
        data-cursor="loupe"
        className={`${sizeClass} relative flex items-center justify-center rounded-xl overflow-hidden bg-black/90 border border-[#C8A25A]/30`}
      >
        {rubbingState !== 'loaded' && (
          <div className="absolute inset-0 flex items-center justify-center p-2">
            {glyph.paths.length > 0 && renderVectorPaths(glyph, 'w-full h-full', false, false, rubbingState === 'loading')}
          </div>
        )}
        {rubbingState !== 'error' && (
          <img
            src={`./rubbings/${glyph.rubbing}`}
            alt={`Oracle rubbing for ${glyph.char}`}
            onLoad={() => setRubbingState('loaded')}
            onError={() => setRubbingState('error')}
            className={`w-full h-full object-contain invert sepia contrast-150 brightness-95 p-2 transition-opacity duration-300 ${
              rubbingState === 'loaded' ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}
        <span className="absolute bottom-1 right-1.5 text-[9px] tracking-wider uppercase px-1.5 py-0.5 rounded bg-black/80 text-[#C8A25A] border border-[#C8A25A]/30">
          {rubbingState === 'error'
            ? lang === 'zh'
              ? '拓片未达·矢量'
              : 'Vector'
            : rubbingState === 'loading'
              ? lang === 'zh'
                ? '拓片加载…'
                : 'Loading…'
              : 'Rubbing'}
        </span>
      </div>
    );
  }

  if (glyph && glyph.paths.length > 0) {
    return renderVectorPaths(glyph, sizeClass, glowing, animateCarve);
  }

  // Fallback 1: Attested Oracle Bone glyph from Zdic / Academia Sinica Xiaoxuetang shards (2,103 chars)
  const oracleAtlas = getScriptFontFallback(0, fallbackChar);
  if (oracleAtlas) {
    return (
      <div
        data-cursor="loupe"
        title={oracleAtlas.label[lang]}
        className={`${sizeClass} relative flex items-center justify-center rounded-xl bg-[#E8D3A9] text-[#1D1610] select-none shadow-inner`}
      >
        <span
          className="text-5xl leading-none"
          style={{ fontFamily: oracleAtlas.fontFamily }}
        >
          {oracleAtlas.renderChar}
        </span>
        <span className="absolute bottom-0.5 right-1 text-[8px] px-1 rounded bg-[#1D1610]/75 text-[#E8D3A9]">
          {lang === 'zh' ? '小学堂/汉典' : 'Archive'}
        </span>
      </div>
    );
  }

  // Fallback 2: Explicit radical/semantic decomposition (NEVER falsely labeled as excavated original)
  const tradChar = SIMP_TO_TRAD[fallbackChar] || fallbackChar;
  const derivation = getRadicalDerivation(fallbackChar) || getRadicalDerivation(tradChar);
  if (derivation && derivation.parts.length > 0) {
    const partNodes = derivation.parts.slice(0, 2).map((partChar, idx) => {
      const partNorm = SIMP_TO_TRAD[partChar] || partChar;
      const partGlyph = corpusMap?.get(partNorm) || corpusMap?.get(partChar) || null;
      if (partGlyph && partGlyph.paths.length > 0) {
        return (
          <div key={`${partChar}-${idx}`} className="w-8 h-8 flex items-center justify-center">
            {renderVectorPaths(partGlyph, 'w-full h-full', false, false)}
          </div>
        );
      }
      const atlasPart = getScriptFontFallback(0, partChar);
      if (atlasPart) {
        return (
          <span
            key={`${partChar}-${idx}`}
            className="inline-flex w-8 h-8 items-center justify-center rounded bg-[#E8D3A9] text-[#1D1610] text-2xl leading-none"
            style={{ fontFamily: atlasPart.fontFamily }}
          >
            {atlasPart.renderChar}
          </span>
        );
      }
      return (
        <span key={`${partChar}-${idx}`} className="text-base font-serif-cn text-[#FFD97D]/85">
          {partChar}
        </span>
      );
    });

    return (
      <div
        data-cursor="loupe"
        title={RADICAL_DISCLOSURE[lang].note(derivation.hint)}
        className={`${sizeClass} relative flex flex-col items-center justify-center rounded-xl border border-dashed border-[#E87A3E]/55 bg-[#191512]/90 px-1.5 py-2 select-none`}
      >
        <div className="flex items-center justify-center gap-1">{partNodes}</div>
        <span className="mt-1 rounded bg-[#E87A3E]/20 px-1.5 py-0.5 text-[8px] leading-none text-[#FFB38A] border border-[#E87A3E]/40 whitespace-nowrap">
          {RADICAL_DISCLOSURE[lang].badge}
        </span>
      </div>
    );
  }

  return (
    <div
      className={`${sizeClass} relative flex flex-col items-center justify-center rounded-xl border border-dashed border-[#C8A25A]/30 bg-black/45 px-2 text-center select-none`}
    >
      <span className="text-2xl font-serif-cn text-[#EDE6D6]/70">{fallbackChar}</span>
      <span className="mt-1 text-[8px] leading-tight text-[#A89F8D]">
        {lang === 'zh' ? '后起字·无原字' : 'Post-Shang'}
      </span>
    </div>
  );
};
