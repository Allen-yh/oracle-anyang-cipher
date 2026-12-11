import { JournalScene } from './journalScene';
import { LangCode, OracleGlyph } from '../types/oracle';

export interface JournalFrame {
  sentence: string;
  scene: JournalScene;
  ganZhi: string;
  dateStr: string;
  cityLabel: string;
  distanceLabel: string;
  lang: LangCode;
}

const cache = new WeakMap<OracleGlyph, Path2D[]>();
export const getJournalFont = (lang: LangCode) => (lang === 'ja' ? 'Anyang Text JP' : 'Anyang Text SC');

const QUADRUPED_ROTATE = new Set(['犬', '馬', '虎', '象', '牛', '羊', '豕']);
const FLAT_ANIMAL = new Set(['鹿', '兔']);
const SKY_BIRD = new Set(['鳥', '鳳', '飛', '燕']);
const RIVER_GLYPH = new Set(['水', '川', '泉']);
const SWIMMER = new Set(['魚', '舟']);
const LANDSCAPE = new Set(['山', '林', '森', '木']);

function drawGlyphPaths(
  ctx: CanvasRenderingContext2D,
  glyph: OracleGlyph,
  cx: number,
  cy: number,
  size: number,
  lead: number,
  opts?: { rotateRad?: number; flipX?: boolean; alpha?: number; color?: string; glow?: string }
) {
  const [x, y, w, h] = glyph.viewBox.trim().split(/\s+/).map(Number);
  const scale = size / Math.max(w || 32, h || 36);
  let paths = cache.get(glyph);
  if (!paths) {
    paths = glyph.paths.map((path) => new Path2D(path));
    cache.set(glyph, paths);
  }
  ctx.save();
  ctx.translate(cx, cy);
  if (opts?.rotateRad) ctx.rotate(opts.rotateRad);
  ctx.scale((opts?.flipX ? -1 : 1) * scale, scale);
  ctx.translate(-x - w / 2, -y - h / 2);
  ctx.globalAlpha = opts?.alpha ?? lead;
  ctx.strokeStyle = opts?.color ?? '#F1CD82';
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.lineWidth = Math.max(1.2, (size * 0.018) / scale);
  if (opts?.glow) {
    ctx.shadowColor = opts.glow;
    ctx.shadowBlur = 10;
  }
  const visibleCount = Math.max(1, Math.ceil(paths.length * lead));
  for (let i = 0; i < visibleCount; i++) {
    ctx.stroke(paths[i]);
  }
  ctx.restore();
}

export function drawJournalFrame(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  t: number,
  frame: JournalFrame
) {
  const font = '"' + getJournalFont(frame.lang) + '", "Noto Serif SC", "Yu Mincho", serif';
  const count = Math.max(1, frame.scene.beats.length);
  const progress = t * count;
  const beatIdx = Math.min(count - 1, Math.floor(progress));
  const beat = frame.scene.beats[beatIdx];
  const local = progress - beatIdx;
  const glyphs = beat?.glyphs ?? [];
  const chars = new Set(glyphs.map((g) => g.glyph.char));

  // Scene mood atmosphere driven directly by matched concepts
  const hasRain = chars.has('雨') || chars.has('雷');
  const hasSnow = chars.has('冬') || chars.has('冰');
  const hasNight = chars.has('月') || chars.has('星') || chars.has('夢') || chars.has('宿');
  const hasWarm = chars.has('日') || chars.has('火') || chars.has('光') || chars.has('旦') || chars.has('暮') || chars.has('喜');
  const hasConflict = chars.has('噪') || chars.has('訊') || chars.has('伐');
  const hasSorrow = chars.has('哭') || chars.has('怨') || chars.has('困');

  const background = ctx.createRadialGradient(width * 0.5, height * 0.42, 0, width / 2, height * 0.5, height * 0.68);
  background.addColorStop(
    0,
    hasConflict ? '#321614' : hasWarm ? '#342414' : hasRain || hasNight || hasSorrow ? '#151B26' : '#261E14'
  );
  background.addColorStop(0.62, '#0E0C0D');
  background.addColorStop(1, '#070709');
  ctx.fillStyle = background;
  ctx.fillRect(0, 0, width, height);

  ctx.lineWidth = 1;
  ctx.strokeStyle = '#644E30';
  ctx.strokeRect(width * 0.04, height * 0.025, width * 0.92, height * 0.95);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#E5BD72';
  ctx.font = '600 ' + Math.round(width * 0.029) + 'px ' + font;
  ctx.fillText(frame.ganZhi + '  ·  ' + frame.dateStr, width * 0.5, height * 0.07);

  // Subtle horizon line for spatial depth when animals/landscape/water appear
  ctx.save();
  ctx.strokeStyle = 'rgba(200, 162, 90, 0.16)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(width * 0.1, height * 0.61);
  ctx.lineTo(width * 0.9, height * 0.61);
  ctx.stroke();
  ctx.restore();

  // Environmental particle layers (Rain curtains / Drifting snow / Stars)
  if (hasNight || chars.has('星')) {
    ctx.save();
    for (let s = 0; s < 14; s++) {
      const sx = width * (0.12 + ((s * 67) % 76) / 100);
      const sy = height * (0.14 + ((s * 43) % 24) / 100);
      const pulse = 0.25 + 0.55 * Math.abs(Math.sin(local * Math.PI * 2 + s));
      ctx.fillStyle = `rgba(255, 224, 150, ${pulse})`;
      ctx.beginPath();
      ctx.arc(sx, sy, s % 3 === 0 ? 1.8 : 1.1, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  if (hasRain) {
    ctx.save();
    ctx.strokeStyle = 'rgba(182, 208, 232, 0.42)';
    ctx.lineWidth = Math.max(1, width * 0.0022);
    for (let r = 0; r < 22; r++) {
      const rx = width * (0.08 + ((r * 37) % 84) / 100);
      const ry = height * (0.12 + (((r * 19) / 100 + local * 0.95) % 0.5));
      const len = height * 0.045;
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx - width * 0.015, ry + len);
      ctx.stroke();
    }
    if (chars.has('雷') && local > 0.3 && local < 0.48) {
      ctx.fillStyle = 'rgba(255, 232, 180, 0.08)';
      ctx.fillRect(width * 0.05, height * 0.05, width * 0.9, height * 0.9);
    }
    ctx.restore();
  }

  if (hasSnow) {
    ctx.save();
    for (let f = 0; f < 18; f++) {
      const fx = width * (0.1 + ((f * 41) % 80) / 100) + Math.sin(local * 4 + f) * width * 0.02;
      const fy = height * (0.12 + (((f * 23) / 100 + local * 0.55) % 0.5));
      ctx.fillStyle = 'rgba(232, 240, 250, 0.6)';
      ctx.beginPath();
      ctx.arc(fx, fy, 1.8, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Acoustic conflict waves when scold/clamor appears (e.g. 噪 / 訊)
  if (hasConflict) {
    ctx.save();
    for (let w = 0; w < 3; w++) {
      const rad = width * (0.1 + ((local * 0.9 + w * 0.33) % 0.35));
      ctx.strokeStyle = `rgba(242, 107, 58, ${0.42 - w * 0.1})`;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(width * 0.45, height * 0.34, rad, 0.15, Math.PI - 0.15);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Soft empathetic mist drops when sorrow/fatigue appears (哭 / 怨 / 困)
  if (hasSorrow && !hasRain) {
    ctx.save();
    ctx.fillStyle = 'rgba(155, 185, 215, 0.35)';
    for (let d = 0; d < 10; d++) {
      const dx = width * (0.2 + ((d * 29) % 60) / 100);
      const dy = height * (0.24 + (((d * 17) / 100 + local * 0.4) % 0.36));
      ctx.beginPath();
      ctx.arc(dx, dy, 1.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Spatial choreography: group background scenery/water, sky, and ground actors
  const spatialGlyphs = glyphs.filter((item) => item.glyph.char !== '雨' || glyphs.length === 1);
  const skyItems = spatialGlyphs.filter(
    (g) =>
      g.glyph.char === '日' ||
      g.glyph.char === '月' ||
      g.glyph.char === '星' ||
      g.glyph.char === '雲' ||
      g.glyph.char === '光' ||
      g.glyph.char === '君' ||
      g.glyph.char === '尹' ||
      SKY_BIRD.has(g.glyph.char)
  );
  const riverItems = spatialGlyphs.filter((g) => RIVER_GLYPH.has(g.glyph.char) || SWIMMER.has(g.glyph.char));
  const landItems = spatialGlyphs.filter((g) => LANDSCAPE.has(g.glyph.char));
  const actorItems = spatialGlyphs.filter(
    (g) => !skyItems.includes(g) && !riverItems.includes(g) && !landItems.includes(g)
  );

  // 1. Landscape backdrop (multi-mountain / forest silhouettes)
  landItems.forEach(({ glyph }, idx) => {
    const lead = Math.max(0.28, Math.min(1, local * 2.8 - idx * 0.04 + 0.28));
    const copies = glyph.char === '山' ? 3 : glyph.char === '林' || glyph.char === '木' ? 2 : 1;
    for (let c = 0; c < copies; c++) {
      const cx = width * (0.28 + c * 0.22 + idx * 0.06);
      const cy = height * (0.44 + (c % 2) * 0.03);
      drawGlyphPaths(ctx, glyph, cx, cy, width * (0.24 - c * 0.025), lead, {
        alpha: 0.72 * lead,
        color: '#C8A25A',
      });
    }
  });

  // 2. River cascade (5 diagonal overlapping water glyphs) & swimming fish/boats
  riverItems.forEach(({ glyph }, idx) => {
    const lead = Math.max(0.28, Math.min(1, local * 2.8 - idx * 0.04 + 0.28));
    if (RIVER_GLYPH.has(glyph.char)) {
      for (let i = 0; i < 5; i++) {
        const flow = (local * 0.35 + i * 0.2) % 1;
        const cx = width * (0.16 + i * 0.17);
        const cy = height * (0.58 - i * 0.018 + Math.sin(flow * Math.PI * 2) * 0.012);
        drawGlyphPaths(ctx, glyph, cx, cy, width * 0.15, lead, {
          rotateRad: -0.28,
          alpha: (0.45 + (i % 2) * 0.25) * lead,
          color: '#A9C8D9',
        });
      }
    } else {
      const swimOffset = (local - 0.5) * width * 0.26;
      const cx = width * (0.48 + (idx % 2 === 0 ? 1 : -1) * 0.05) + swimOffset;
      const cy = height * (0.56 + Math.sin(local * Math.PI * 3 + idx) * 0.015);
      drawGlyphPaths(ctx, glyph, cx, cy, width * 0.18, lead, {
        flipX: glyph.char === '魚',
        color: '#FFD97D',
        glow: 'rgba(200,162,90,0.45)',
      });
    }
  });

  // 3. Sky glyphs (Sun, Moon, Clouds, Flying Birds)
  skyItems.forEach(({ glyph }, idx) => {
    const lead = Math.max(0.28, Math.min(1, local * 2.8 - idx * 0.05 + 0.28));
    const spread = skyItems.length === 1 ? 0.5 : 0.28 + (idx / Math.max(1, skyItems.length - 1)) * 0.44;
    const isBird = SKY_BIRD.has(glyph.char);
    const cx = isBird ? width * (0.25 + local * 0.52) : width * spread;
    const cy = isBird
      ? height * (0.26 - Math.sin(local * Math.PI) * 0.045)
      : height * (0.23 + (idx % 2) * 0.04);
    drawGlyphPaths(ctx, glyph, cx, cy, width * (spatialGlyphs.length === 1 ? 0.3 : 0.19), lead, {
      color: glyph.char === '月' || glyph.char === '日' ? '#FFE29A' : '#F1CD82',
      glow: 'rgba(255, 217, 125, 0.35)',
    });
  });

  // 4. Foreground Actors (Quadrupeds walking horizontally on paws, Vehicles rolling, People/Concepts)
  actorItems.forEach(({ glyph }, idx) => {
    const lead = Math.max(0.28, Math.min(1, local * 2.8 - idx * 0.05 + 0.28));
    const isQuad = QUADRUPED_ROTATE.has(glyph.char);
    const isFlat = FLAT_ANIMAL.has(glyph.char);
    const isCart = glyph.char === '車';

    const stride = isQuad || isFlat || isCart ? (local - 0.5) * width * 0.24 : 0;
    const bob = isQuad || isFlat ? Math.abs(Math.sin(local * Math.PI * 5 + idx)) * height * 0.012 : 0;
    const colPos =
      actorItems.length === 1
        ? 0.5
        : 0.3 + (idx / Math.max(1, actorItems.length - 1)) * 0.4;
    const cx = width * colPos + stride;
    const cy =
      isQuad || isFlat || isCart
        ? height * 0.54 - bob
        : height * (skyItems.length || riverItems.length || landItems.length ? 0.44 : 0.42) + (1 - lead) * height * 0.02;

    const size = width * (spatialGlyphs.length === 1 ? 0.34 : 0.21);
    drawGlyphPaths(ctx, glyph, cx, cy, size, lead, {
      rotateRad: isQuad ? -Math.PI / 2 : 0,
      flipX: isQuad || isFlat,
      color: '#FFD97D',
      glow: 'rgba(232, 122, 62, 0.32)',
    });
  });

  // Subtitle / Beat caption wrapped cleanly for CJK + Latin
  ctx.textAlign = 'center';
  ctx.fillStyle = '#EDE6D6';
  const fontSize = Math.round(width * 0.04);
  ctx.font = '500 ' + fontSize + 'px ' + font;
  const text = beat?.text ?? frame.sentence;
  const lines: string[] = [];
  let line = '';
  for (const char of text) {
    if (line && ctx.measureText(line + char).width > width * 0.82) {
      lines.push(line.trim());
      line = char;
    } else {
      line += char;
    }
  }
  if (line) lines.push(line.trim());
  lines.slice(0, 4).forEach((value, index) =>
    ctx.fillText(value + (index === 3 && lines.length > 4 ? '…' : ''), width / 2, height * 0.74 + index * fontSize * 1.28, width * 0.82)
  );

  ctx.textAlign = 'left';
  ctx.fillStyle = '#B4A48D';
  ctx.font = Math.round(width * 0.025) + 'px ' + font;
  ctx.fillText(frame.cityLabel, width * 0.09, height * 0.9, width * 0.72);
  ctx.fillText(frame.distanceLabel, width * 0.09, height * 0.928, width * 0.82);
}
