import { describe, expect, it } from 'vitest';

import { nextHeaderPosition } from './header-visibility';

describe('nextHeaderPosition', () => {
  it('recolhe ao descer e volta ao subir', () => {
    const down = nextHeaderPosition({ y: 200, hidden: false }, 260);
    expect(down).toEqual({ y: 260, hidden: true });
    expect(nextHeaderPosition(down, 240)).toEqual({ y: 240, hidden: false });
  });

  it('fica visível perto do topo mesmo descendo', () => {
    expect(nextHeaderPosition({ y: 0, hidden: false }, 79).hidden).toBe(false);
  });

  it('soma passos pequenos em vez de descartá-los', () => {
    let position = { y: 200, hidden: false };
    position = nextHeaderPosition(position, 204);
    expect(position).toEqual({ y: 200, hidden: false });
    expect(nextHeaderPosition(position, 207).hidden).toBe(true);
  });
});
