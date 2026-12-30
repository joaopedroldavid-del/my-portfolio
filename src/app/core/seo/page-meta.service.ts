import { DOCUMENT, Injectable, inject } from '@angular/core';

import { OG_LOCALE, SITE_NAME, SITE_URL } from '../site';

export interface PageMeta {
  title: string;
  description: string;
  path: string;
  type: 'profile' | 'article';
}

type MetaAttribute = 'name' | 'property';

@Injectable({ providedIn: 'root' })
export class PageMetaService {
  private readonly doc = inject(DOCUMENT);

  describe(page: PageMeta): void {
    const url = `${SITE_URL}${page.path}`;
    const image = `${SITE_URL}/og/og-en.png`;

    this.doc.querySelector('meta[name="robots"]')?.remove();
    this.setTitle(page.title, page.description);

    this.setLink('canonical', url);

    this.setProperty('og:type', page.type);
    this.setProperty('og:site_name', SITE_NAME);
    this.setProperty('og:locale', OG_LOCALE);
    this.setProperty('og:url', url);
    this.setProperty('og:image', image);
    this.setProperty('og:image:width', '1200');
    this.setProperty('og:image:height', '630');

    this.setName('twitter:card', 'summary_large_image');
    this.setName('twitter:image', image);
  }

  describeNotFound(title: string, description: string): void {
    this.setTitle(title, description);
    this.setName('robots', 'noindex');
    this.doc
      .querySelectorAll('link[rel="canonical"], meta[property="og:url"]')
      .forEach((tag) => tag.remove());
  }

  private setTitle(title: string, description: string): void {
    this.doc.title = title;
    this.setName('description', description);
    this.setProperty('og:title', title);
    this.setProperty('og:description', description);
    this.setName('twitter:title', title);
    this.setName('twitter:description', description);
  }

  private setName(key: string, content: string): void {
    this.metaTag('name', key).setAttribute('content', content);
  }

  private setProperty(key: string, content: string): void {
    this.metaTag('property', key).setAttribute('content', content);
  }

  private metaTag(attribute: MetaAttribute, key: string): HTMLMetaElement {
    const existing = this.doc.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
    if (existing) return existing;

    const tag = this.doc.createElement('meta');
    tag.setAttribute(attribute, key);
    this.doc.head.appendChild(tag);
    return tag;
  }

  private setLink(rel: string, href: string): void {
    const selector = `link[rel="${rel}"]`;
    const tag =
      this.doc.querySelector<HTMLLinkElement>(selector) ??
      this.doc.head.appendChild(this.doc.createElement('link'));
    tag.rel = rel;
    tag.href = href;
  }
}
