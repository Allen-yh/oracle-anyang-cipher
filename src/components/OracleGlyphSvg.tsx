import React from 'react';
import { motion } from 'motion/react';
import { OracleGlyph } from '../types/oracle';

interface OracleGlyphSvgProps {
  glyph: OracleGlyph | null;
  fallbackChar: string;
  showRubbing?: boolean;
  sizeClass?: string;
  glowing?: boolean;
  animateCarve?: boolean;
}

export const OracleGlyphSvg: React.FC<OracleGlyphSvgProps> = ({
  glyph,
  fallbackChar,
  showRubbing = false,
  sizeClass = 'w-28 h-28',
  glowing = true,
  animateCarve = false,
}) => {
  if (showRubbing && glyph?.rubbing) {
    return (
      <div
        data-cursor="loupe"
        className={`${sizeClass} relative flex items-center justify-center rounded-xl overflow-hidden bg-black/90 border border-[#C8A25A]/30`}
      >
        <img
          src={`./rubbings/${glyph.rubbing}`}
          alt={`Oracle rubbing for ${glyph.char}`}
          className="w-full h-full object-contain invert sepia contrast-150 brightness-95 p-2"
        />
        <span className="absolute bottom-1 right-1.5 text-[9px] tracking-wider uppercase px-1.5 py-0.5 rounded bg-black/80 text-[#C8A25A] border border-[#C8A25A]/30">
          Rubbing
        </span>
      </div>
    );
  }

  if (glyph && glyph.paths.length > 0) {
    return (
      <svg
        data-cursor="loupe"
        viewBox={glyph.viewBox}
        className={`${sizeClass} overflow-visible select-none transition-all duration-500`}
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

  return (
    <div className={`${sizeClass} flex items-center justify-center text-5xl text-[#EDE6D6] font-serif-cn`}>
      {fallbackChar}
    </div>
  );
};
