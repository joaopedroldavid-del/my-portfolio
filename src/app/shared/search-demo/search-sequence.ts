export type SearchPhase = 'result' | 'erasing' | 'typing' | 'searching';

export interface SearchState {
  scenario: number;
  phase: SearchPhase;
  typed: number;
}

const DELAY_MS: Readonly<Record<SearchPhase, number>> = {
  result: 4800,
  erasing: 18,
  typing: 45,
  searching: 1500,
};

export function delayOf(state: SearchState): number {
  return DELAY_MS[state.phase];
}

export function settledState(state: SearchState, lengths: readonly number[]): SearchState {
  return { scenario: state.scenario, phase: 'result', typed: lengths[state.scenario] };
}

export function nextSearchState(state: SearchState, lengths: readonly number[]): SearchState {
  switch (state.phase) {
    case 'result':
      return { ...state, phase: 'erasing' };
    case 'erasing':
      if (state.typed > 0) return { ...state, typed: state.typed - 1 };
      return { scenario: (state.scenario + 1) % lengths.length, phase: 'typing', typed: 0 };
    case 'typing':
      if (state.typed < lengths[state.scenario]) return { ...state, typed: state.typed + 1 };
      return { ...state, phase: 'searching' };
    case 'searching':
      return { ...state, phase: 'result' };
  }
}

export function answersVisible(phase: SearchPhase): boolean {
  return phase === 'result' || phase === 'erasing';
}
