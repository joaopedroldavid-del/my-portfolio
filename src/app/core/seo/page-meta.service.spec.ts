import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';

import { SITE_URL } from '../site';
import { PageMetaService } from './page-meta.service';

const href = (selector: string) => document.head.querySelector(selector)?.getAttribute('href');

describe('PageMetaService', () => {
  let meta: PageMetaService;

  beforeEach(() => {
    meta = TestBed.inject(PageMetaService);
    meta.describe({
      title: 'Case',
      description: 'Resumo',
      path: '/work/ita-calcados',
      type: 'article',
    });
  });

  it('aponta canonical para o case, sem prefixo de idioma', () => {
    expect(href('link[rel="canonical"]')).toBe(`${SITE_URL}/work/ita-calcados`);
  });

  it('retira canonical e pede noindex no 404, e desfaz isso na página seguinte', () => {
    meta.describeNotFound('404', 'Não existe');
    expect(href('link[rel="canonical"]')).toBeUndefined();
    expect(document.head.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe(
      'noindex',
    );

    meta.describe({ title: 'Home', description: 'Início', path: '/', type: 'profile' });
    expect(href('link[rel="canonical"]')).toBe(`${SITE_URL}/`);
    expect(document.head.querySelector('meta[name="robots"]')).toBeNull();
    expect(document.title).toBe('Home');
  });
});
