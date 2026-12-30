const ALWAYS_VISIBLE_UNTIL = 80;
const MIN_SCROLL = 6;

export interface HeaderPosition {
  y: number;
  hidden: boolean;
}

export function nextHeaderPosition(current: HeaderPosition, y: number): HeaderPosition {
  if (y < ALWAYS_VISIBLE_UNTIL) return { y, hidden: false };
  if (Math.abs(y - current.y) < MIN_SCROLL) return current;
  return { y, hidden: y > current.y };
}
