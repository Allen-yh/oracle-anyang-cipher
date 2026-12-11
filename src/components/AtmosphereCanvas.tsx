import React, { useEffect, useRef } from 'react';
import { WeatherSnapshot } from '../types/oracle';

interface AtmosphereCanvasProps {
  weather: WeatherSnapshot | null;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseSize: number;
  alpha: number;
  hue: number;
}

interface Ripple {
  x: number;
  y: number;
  r: number;
  alpha: number;
}

export const AtmosphereCanvas: React.FC<AtmosphereCanvasProps> = ({ weather }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const weatherRef = useRef(weather);
  weatherRef.current = weather;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let W = (canvas.width = window.innerWidth);
    let H = (canvas.height = window.innerHeight);

    const onResize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    const count = W < 640 ? 52 : 88;
    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -0.12 - Math.random() * 0.22,
      baseSize: 0.9 + Math.random() * 1.9,
      alpha: 0.15 + Math.random() * 0.45,
      hue: 35 + Math.random() * 14,
    }));

    const ripples: Ripple[] = [];
    const pointer = { x: -9999, y: -9999, active: false };

    const onMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };
    const onDown = (e: PointerEvent) => {
      ripples.push({ x: e.clientX, y: e.clientY, r: 4, alpha: 0.35 });
    };
    const onLeave = () => {
      pointer.active = false;
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerleave', onLeave);

    const tick = () => {
      ctx.clearRect(0, 0, W, H);
      const wSnap = weatherRef.current;
      const isRainy = (wSnap?.rainProb ?? 0) >= 50 || (wSnap?.precipMm ?? 0) > 0;
      const isNight = wSnap ? !wSnap.isDay : true;

      // Ambient solar/weather micro-wash in far background
      const washGrad = ctx.createRadialGradient(W * 0.5, H * 0.22, 20, W * 0.5, H * 0.45, Math.max(W, H) * 0.65);
      if (isRainy) {
        washGrad.addColorStop(0, 'rgba(92, 130, 155, 0.065)');
      } else if (!isNight) {
        washGrad.addColorStop(0, 'rgba(218, 168, 86, 0.075)');
      } else {
        washGrad.addColorStop(0, 'rgba(200, 162, 90, 0.055)');
      }
      washGrad.addColorStop(1, 'rgba(7, 7, 9, 0)');
      ctx.fillStyle = washGrad;
      ctx.fillRect(0, 0, W, H);

      // Update & draw particles (Monet-style cursor repulsion)
      for (const p of particles) {
        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 14400 && distSq > 1) {
            const dist = Math.sqrt(distSq);
            const force = (120 - dist) / 120;
            p.vx += (dx / dist) * force * 0.18;
            p.vy += (dy / dist) * force * 0.18;
          }
        }

        // Gentle damping back to calm upward drift
        p.vx *= 0.96;
        p.vy = p.vy * 0.96 + (isRainy ? 0.02 : -0.012);
        p.x += p.vx;
        p.y += p.vy;

        if (p.y < -10) p.y = H + 10;
        if (p.y > H + 10) p.y = -10;
        if (p.x < -10) p.x = W + 10;
        if (p.x > W + 10) p.x = -10;

        const color = isRainy
          ? `rgba(176, 206, 224, ${p.alpha * 0.8})`
          : `hsla(${p.hue}, 68%, 68%, ${p.alpha})`;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.baseSize, 0, Math.PI * 2);
        ctx.fill();
      }

      // Click bronze ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 2.6;
        rp.alpha *= 0.93;
        if (rp.alpha < 0.015) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.strokeStyle = `rgba(200, 162, 90, ${rp.alpha})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.stroke();
      }

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      aria-hidden="true"
    />
  );
};
