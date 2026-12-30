import { describe, expect, it } from 'vitest';

import { SEARCH_SCENARIOS } from '../../core/data/search-scenarios';
import { SearchState, answersVisible, nextSearchState, settledState } from './search-sequence';

const LENGTHS = [3, 2];

function advance(state: SearchState, steps: number): SearchState {
  let current = state;
  for (let i = 0; i < steps; i++) current = nextSearchState(current, LENGTHS);
  return current;
}

describe('nextSearchState', () => {
  const start: SearchState = { scenario: 0, phase: 'result', typed: 3 };

  it('apaga a pergunta inteira antes de digitar a próxima', () => {
    expect(advance(start, 1)).toEqual({ scenario: 0, phase: 'erasing', typed: 3 });
    expect(advance(start, 4)).toEqual({ scenario: 0, phase: 'erasing', typed: 0 });
    expect(advance(start, 5)).toEqual({ scenario: 1, phase: 'typing', typed: 0 });
  });

  it('digita, busca e mostra o resultado, sem passar do tamanho da pergunta', () => {
    expect(advance(start, 7)).toEqual({ scenario: 1, phase: 'typing', typed: 2 });
    expect(advance(start, 8)).toEqual({ scenario: 1, phase: 'searching', typed: 2 });
    expect(advance(start, 9)).toEqual({ scenario: 1, phase: 'result', typed: 2 });
  });

  it('volta à primeira pergunta depois da última', () => {
    const last: SearchState = { scenario: 1, phase: 'erasing', typed: 0 };
    expect(nextSearchState(last, LENGTHS).scenario).toBe(0);
  });
});

describe('settledState', () => {
  it.each(['erasing', 'typing', 'searching'] as const)(
    'pausada em %s, mostra a pergunta inteira com o resultado dela',
    (phase) => {
      expect(settledState({ scenario: 1, phase, typed: 1 }, LENGTHS)).toEqual({
        scenario: 1,
        phase: 'result',
        typed: 2,
      });
    },
  );
});

describe('answersVisible', () => {
  it('mantém as respostas até a pergunta terminar de ser apagada', () => {
    expect((['result', 'erasing', 'typing', 'searching'] as const).map(answersVisible)).toEqual([
      true,
      true,
      false,
      false,
    ]);
  });
});

describe('cenários da busca', () => {
  it('têm três perguntas com três respostas e não citam a empresa atual', () => {
    expect(SEARCH_SCENARIOS.map((scenario) => scenario.results.length)).toEqual([3, 3, 3]);
    expect(JSON.stringify(SEARCH_SCENARIOS)).not.toMatch(/cassol/i);
  });
});
