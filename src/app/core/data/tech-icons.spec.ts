/// <reference types="node" />
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

import { CASE_STUDIES } from './case-studies';
import { MAIN_EXPERIENCE, SIDE_EXPERIENCE } from './experience';
import { PROJECTS } from './projects';
import { SKILL_GROUPS } from './skills';
import { TECH_ICONS, techIconHref } from './tech-icons';
import { UI_ICONS } from './ui-icon';

function symbolIds(file: string): string[] {
  const svg = readFileSync(`public/icons/${file}`, 'utf8');
  return [...svg.matchAll(/<symbol id="([^"]+)"/g)].map((match) => match[1]).sort();
}

describe('ícones de tecnologia', () => {
  it('toda tecnologia exibida no site tem ícone', () => {
    const roles = [...MAIN_EXPERIENCE, ...SIDE_EXPERIENCE].flatMap((org) => org.roles);
    const names = [
      ...SKILL_GROUPS.flatMap((group) => group.items),
      ...[...roles, ...PROJECTS, ...CASE_STUDIES].flatMap((item) => item.tech),
    ];

    expect(names.filter((name) => !techIconHref(name))).toEqual([]);
  });

  it('os arquivos SVG têm exatamente os ícones declarados', () => {
    expect(symbolIds('ui.svg')).toEqual([...UI_ICONS].sort());
    expect(symbolIds('tech.svg')).toEqual([...new Set(Object.values(TECH_ICONS))].sort());
  });

  it('usa a marca quando existe e o ícone genérico quando não existe', () => {
    expect(techIconHref('Java')).toBe('/icons/tech.svg#openjdk');
    expect(techIconHref('Oracle')).toBe('/icons/ui.svg#database');
    expect(techIconHref('Inexistente')).toBeNull();
  });
});
