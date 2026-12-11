declare module 'gifenc' {
  export function quantize(rgba: Uint8ClampedArray | Uint8Array, maxColors: number): number[][];
  export function applyPalette(rgba: Uint8ClampedArray | Uint8Array, palette: number[][]): Uint8Array;
  export function GIFEncoder(options?: { initialCapacity?: number; auto?: boolean }): {
    reset: () => void;
    finish: () => void;
    bytes: () => Uint8Array;
    writeFrame: (
      index: Uint8Array,
      width: number,
      height: number,
      opts?: {
        delay?: number;
        palette?: number[][] | null;
        repeat?: number;
      }
    ) => void;
  };
}
