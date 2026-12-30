import { describe, expect, it } from 'vitest';

import { CASE_STUDIES, nextCaseStudy, projectOf } from './case-studies';
import { MAIN_EXPERIENCE, SIDE_EXPERIENCE } from './experience';
import { PROJECTS } from './projects';

describe('cases', () => {
  it('existe um case para cada projeto, com o mesmo slug', () => {
    expect(CASE_STUDIES.map((study) => study.slug)).toEqual(PROJECTS.map((project) => project.id));
    CASE_STUDIES.forEach((study) => expect(projectOf(study).id).toBe(study.slug));
  });

  it('todo link da trajetória aponta para um case existente', () => {
    const slugs = CASE_STUDIES.map((study) => study.slug);
    const linked = [...MAIN_EXPERIENCE, ...SIDE_EXPERIENCE].flatMap((org) => org.caseSlug ?? []);
    expect(linked.length).toBeGreaterThan(0);
    linked.forEach((slug) => expect(slugs).toContain(slug));
  });

  it('os textos têm o mesmo número de parágrafos nos dois idiomas', () => {
    for (const { problem, status, hardPart } of CASE_STUDIES) {
      for (const text of [problem, status, hardPart.paragraphs]) {
        expect(text.pt.length).toBeGreaterThan(0);
        expect(text.en.length).toBe(text.pt.length);
      }
    }
  });

  it('o próximo case nunca é o próprio', () => {
    CASE_STUDIES.forEach((study) => expect(nextCaseStudy(study)).not.toBe(study));
  });
});
