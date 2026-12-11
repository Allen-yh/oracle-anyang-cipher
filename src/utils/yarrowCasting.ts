import { HEXAGRAMS, TRIGRAMS } from '../data/zhouyi';

export type YarrowLine = 6 | 7 | 8 | 9;

export interface YarrowRound {
  total: number;
  left: number;
  right: number;
  leftRemainder: number;
  rightRemainder: number;
  remaining: number;
}

export function countYarrowRound(total: number, left: number): YarrowRound {
  if (!Number.isInteger(left) || left < 1 || left > total - 2) {
    throw new RangeError('Leave at least one stalk in each pile after setting one aside from the right.');
  }
  const right = total - left;
  const leftRemainder = left % 4 || 4;
  const rightRemainder = (right - 1) % 4 || 4;
  return { total, left, right, leftRemainder, rightRemainder, remaining: total - 1 - leftRemainder - rightRemainder };
}

export interface ReadingPassage {
  hexagram: number;
  position: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7; // 0: judgment; 7: Use Nine or Use Six
  primary: boolean;
}

export function readYarrowLines(lines: readonly YarrowLine[]) {
  const moving = lines.map((line, index) => line === 6 || line === 9 ? index + 1 : 0).filter(Boolean);
  const stable = lines.map((_, index) => index + 1).filter((index) => !moving.includes(index));
  const original = lines.map((line) => line % 2 === 1);
  const changed = original.map((yang, index) => moving.includes(index + 1) ? !yang : yang);

  const base = HEXAGRAMS.find(({ upper, lower }) =>
    [...TRIGRAMS[upper].bits, ...TRIGRAMS[lower].bits].every((bit, index) => bit === original[5 - index]),
  )!;
  const next = HEXAGRAMS.find(({ upper, lower }) =>
    [...TRIGRAMS[upper].bits, ...TRIGRAMS[lower].bits].every((bit, index) => bit === changed[5 - index]),
  )!;

  const passages: ReadingPassage[] = [];
  const add = (hexagram: number, position: number, primary = true) =>
    passages.push({ hexagram, position: position as ReadingPassage['position'], primary });

  switch (moving.length) {
    case 0: add(base.number, 0); break;
    case 1: add(base.number, moving[0]); break;
    case 2:
      add(base.number, moving[1]);
      add(base.number, moving[0], false);
      break;
    case 3:
      // The first ten triplets in the transmitted diagram contain the bottom line.
      add(base.number, 0, moving[0] === 1);
      add(next.number, 0, moving[0] !== 1);
      break;
    case 4:
      add(next.number, stable[0]);
      add(next.number, stable[1], false);
      break;
    case 5: add(next.number, stable[0]); break;
    case 6:
      if (base.number === 1 || base.number === 2) add(base.number, 7);
      else add(next.number, 0);
      break;
  }

  return { base, next, original, changed, moving, passages };
}
