import { applyPalette, GIFEncoder, quantize } from 'gifenc';
import { drawJournalFrame, getJournalFont, JournalFrame } from './storyChoreography';
import { JournalScene } from './journalScene';

export const journalDuration = (scene: JournalScene) => Math.min(20, 2.4 * Math.max(1, scene.beats.length));

export async function renderScrollGifBlob(
  params: JournalFrame,
  onProgress?: (pct: number) => void
): Promise<Blob> {
  const W = 450;
  const H = 800;
  const FPS = 10;
  const frameCount = Math.max(12, Math.round(journalDuration(params.scene) * FPS));
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!;
  await document.fonts.load('500 18px "' + getJournalFont(params.lang) + '"');

  const gif = GIFEncoder();
  for (let frame = 0; frame < frameCount; frame++) {
    drawJournalFrame(ctx, W, H, frame / (frameCount - 1), params);
    const pixels = ctx.getImageData(0, 0, W, H).data;
    const palette = quantize(pixels, 64);
    const indices = applyPalette(pixels, palette);
    gif.writeFrame(indices, W, H, { palette, delay: 1000 / FPS, repeat: 0 });
    if (frame % 4 === 0) {
      onProgress?.(Math.round(((frame + 1) / frameCount) * 100));
      await new Promise((resolve) => setTimeout(resolve, 0));
    }
  }
  gif.finish();
  onProgress?.(100);
  return new Blob([gif.bytes().buffer as ArrayBuffer], { type: 'image/gif' });
}

export async function exportScrollGif(params: JournalFrame & { filename: string }): Promise<void> {
  const blob = await renderScrollGifBlob(params);
  downloadGifBlob(blob, params.filename);
}

export function downloadGifBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.download = filename;
  link.href = url;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 3000);
}
