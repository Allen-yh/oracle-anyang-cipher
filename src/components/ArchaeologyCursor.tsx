import React, { useEffect, useRef } from 'react';

export const ArchaeologyCursor: React.FC = () => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia('(pointer: fine)').matches) {
      return;
    }

    let rafId = 0;
    let targetX = -100;
    let targetY = -100;
    let visible = false;
    let lastMode: 'default' | 'loupe' | 'carve' | 'burn' = 'default';

    const applyFrame = () => {
      rafId = 0;
      const wrap = wrapRef.current;
      if (!wrap) return;
      wrap.style.opacity = visible ? '1' : '0';
      wrap.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
    };

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      visible = true;

      const target = e.target as HTMLElement | null;
      const attr = target?.closest('[data-cursor]')?.getAttribute('data-cursor');
      const nextMode: 'default' | 'loupe' | 'carve' | 'burn' =
        attr === 'loupe' || attr === 'carve' || attr === 'burn' ? attr : 'default';

      if (nextMode !== lastMode && ringRef.current && labelRef.current) {
        lastMode = nextMode;
        const expanded = nextMode !== 'default';
        ringRef.current.className = expanded
          ? '-translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-300 flex items-center justify-center w-20 h-20 border border-[#FFD97D]/60 bg-[radial-gradient(circle,rgba(255,217,125,0.14)_0%,rgba(200,162,90,0.03)_60%,transparent_100%)]'
          : '-translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-300 flex items-center justify-center w-6 h-6 border border-[#C8A25A]/55 bg-[#C8A25A]/[0.05]';
        labelRef.current.textContent = expanded ? nextMode : '';
        labelRef.current.style.display = expanded ? 'block' : 'none';
      }

      if (!rafId) {
        rafId = window.requestAnimationFrame(applyFrame);
      }
    };

    const onLeave = () => {
      visible = false;
      if (!rafId) rafId = window.requestAnimationFrame(applyFrame);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className="fixed top-0 left-0 pointer-events-none z-50 hidden md:block opacity-0"
      style={{ transform: 'translate3d(-100px, -100px, 0)' }}
      aria-hidden="true"
    >
      <div
        ref={ringRef}
        className="-translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-300 flex items-center justify-center w-6 h-6 border border-[#C8A25A]/55 bg-[#C8A25A]/[0.05]"
      >
        <div className="w-1 h-1 rounded-full bg-[#FFD97D]" />
        <span
          ref={labelRef}
          style={{ display: 'none' }}
          className="absolute -bottom-5 text-[9px] tracking-[0.22em] uppercase text-[#FFD97D]/90 font-medium"
        />
      </div>
    </div>
  );
};
