import { describe, expect, it } from 'vitest';

import { layoutProjects } from './projects-layout';

describe('layoutProjects', () => {
  it('mantém todos em faixa enquanto houver até dois projetos', () => {
    expect(layoutProjects(['a'])).toEqual({ bands: ['a'], grid: [] });
    expect(layoutProjects(['a', 'b'])).toEqual({ bands: ['a', 'b'], grid: [] });
  });

  it('com três ou mais, destaca o primeiro e leva os outros para a grade', () => {
    expect(layoutProjects(['a', 'b', 'c'])).toEqual({ bands: ['a'], grid: ['b', 'c'] });
  });
});
