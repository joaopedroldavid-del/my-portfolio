export const CELL_WIDTH = 14;
export const CELL_HEIGHT = 20;
export const RIPPLE_MS = 1600;
export const RING_MS = 1500;
export const POINTER_RADIUS = 100;

const GLYPHS = '01{}[]()<>/;:=+*$#';
const POINTER_PUSH = 26;
const POINTER_GLOW = 0.4;
const RIPPLE_SPEED = 0.45;
const RIPPLE_WIDTH = 60;
const RING_WIDTH = 130;
const MAX_ALPHA = 0.6;

export type RainStrength = 'soft' | 'strong';

const RAIN: Readonly<Record<RainStrength, { floor: number; swing: number }>> = {
  soft: { floor: 0.1, swing: 1 },
  strong: { floor: 0.24, swing: 0.55 },
};

export interface Point {
  x: number;
  y: number;
}

export interface Size {
  width: number;
  height: number;
}

export interface Pointer extends Point {
  presence: number;
}

export interface Ripple extends Point {
  startedAt: number;
}

export interface CellPaint {
  alpha: number;
  dx: number;
  dy: number;
}

export interface RainFrame {
  time: number;
  strength: RainStrength;
  pointer: Pointer | null;
  ripples: readonly Ripple[];
}

function cellSeed(column: number, row: number): number {
  const value = Math.sin(column * 127.1 + row * 311.7) * 43758.5453;
  return value - Math.floor(value);
}

export function glyphAt(cell: Point, time: number): string {
  const seed = cellSeed(cell.x, cell.y);
  const turn = Math.floor(time / 1800 + seed * 40);
  return GLYPHS[Math.floor(seed * GLYPHS.length + turn) % GLYPHS.length];
}

export function rainAt(cell: Point, frame: RainFrame): CellPaint {
  const x = cell.x * CELL_WIDTH;
  const y = cell.y * CELL_HEIGHT;
  const seed = cellSeed(cell.x, cell.y);
  const { floor, swing } = RAIN[frame.strength];

  const wave =
    Math.sin(x * 0.006 + frame.time * 0.0006) * Math.cos(y * 0.009 - frame.time * 0.0004);
  const paint: CellPaint = {
    alpha: floor + swing * Math.max(0, wave * 0.5 + 0.35) * (0.3 + 0.5 * seed),
    dx: 0,
    dy: 0,
  };

  if (frame.pointer) {
    const awayX = x - frame.pointer.x;
    const awayY = y - frame.pointer.y;
    const distance = Math.hypot(awayX, awayY);
    const pull = Math.max(0, 1 - distance / POINTER_RADIUS) * frame.pointer.presence;
    const push = (pull * POINTER_PUSH) / Math.max(distance, 1);
    paint.dx = awayX * push;
    paint.dy = awayY * push;
    paint.alpha += pull * POINTER_GLOW;
  }

  for (const ripple of frame.ripples) {
    const age = frame.time - ripple.startedAt;
    const front = Math.abs(Math.hypot(x - ripple.x, y - ripple.y) - age * RIPPLE_SPEED);
    paint.alpha +=
      Math.max(0, 1 - front / RIPPLE_WIDTH) * Math.max(0, 1 - age / RIPPLE_MS) * 0.4 * seed;
  }

  paint.alpha = Math.min(paint.alpha, MAX_ALPHA);
  return paint;
}

export function ringAlphaAt(cell: Point, size: Size, age: number): number {
  const centerX = size.width / 2;
  const centerY = size.height / 2;
  const reach = Math.hypot(centerX, centerY) + 2 * RING_WIDTH;
  const radius = (age / RING_MS) * reach - RING_WIDTH;
  const distance = Math.hypot(cell.x * CELL_WIDTH - centerX, cell.y * CELL_HEIGHT - centerY);
  const closeness = Math.max(0, 1 - Math.abs(distance - radius) / RING_WIDTH);
  return closeness * (0.35 + 0.65 * cellSeed(cell.x, cell.y)) * MAX_ALPHA;
}
