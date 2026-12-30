import { describe, expect, it } from 'vitest';

import { emphasizeFigures } from './emphasis';

const strongOf = (text: string) =>
  emphasizeFigures(text)
    .filter((part) => part.strong)
    .map((part) => part.text);

describe('emphasizeFigures', () => {
  it('destaca milhares nos dois idiomas e percentuais', () => {
    expect(strongOf('mais de 1.000 clientes por dia')).toEqual(['1.000']);
    expect(strongOf('more than 1,000 customers per day')).toEqual(['1,000']);
    expect(strongOf('cerca de 95% de cobertura')).toEqual(['95%']);
  });

  it('não destaca versões de tecnologia', () => {
    expect(strongOf('React 18 + TypeScript, Pydantic v2')).toEqual([]);
  });

  it('preserva o texto original', () => {
    const text = '95% de cobertura e 1.000 clientes';
    expect(
      emphasizeFigures(text)
        .map((part) => part.text)
        .join(''),
    ).toBe(text);
  });
});
