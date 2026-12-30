import { describe, expect, it } from 'vitest';

import {
  CELL_HEIGHT,
  CELL_WIDTH,
  POINTER_RADIUS,
  Pointer,
  RING_MS,
  RainFrame,
  rainAt,
  ringAlphaAt,
} from './code-field';

const CELL = { x: 20, y: 10 };
const AT = { x: CELL.x * CELL_WIDTH, y: CELL.y * CELL_HEIGHT };

const frameWith = (pointer: Pointer | null): RainFrame => ({
  time: 1000,
  strength: 'soft',
  pointer,
  ripples: [],
});

describe('rainAt', () => {
  const still = rainAt(CELL, frameWith(null));

  it('afasta e clareia o caractere perto do cursor', () => {
    const near = rainAt(CELL, frameWith({ x: AT.x - 20, y: AT.y, presence: 1 }));

    expect(near.dx).toBeGreaterThan(0);
    expect(near.dy).toBeCloseTo(0);
    expect(near.alpha).toBeGreaterThan(still.alpha);
  });

  it('não mexe em quem está fora do alcance', () => {
    const far = { x: AT.x - POINTER_RADIUS, y: AT.y, presence: 1 };

    expect(rainAt(CELL, frameWith(far))).toEqual(still);
  });

  it('volta ao lugar conforme o cursor perde presença', () => {
    const pushAt = (presence: number) =>
      rainAt(CELL, frameWith({ x: AT.x - 20, y: AT.y, presence })).dx;

    expect(pushAt(0.5)).toBeLessThan(pushAt(1));
    expect(pushAt(0)).toBe(0);
  });
});

describe('ringAlphaAt', () => {
  const size = { width: 1400, height: 800 };
  const brightest = (age: number) => {
    let alpha = 0;
    for (let x = 0; x * CELL_WIDTH < size.width; x++) {
      for (let y = 0; y * CELL_HEIGHT < size.height; y++) {
        alpha = Math.max(alpha, ringAlphaAt({ x, y }, size, age));
      }
    }
    return alpha;
  };

  it('começa e termina com o fundo limpo', () => {
    expect(brightest(0)).toBe(0);
    expect(brightest(RING_MS / 2)).toBeGreaterThan(0.3);
    expect(brightest(RING_MS)).toBeCloseTo(0);
  });
});
