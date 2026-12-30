import { Injectable, signal } from '@angular/core';

import { EN } from './en';
import { DEFAULT_LOCALE, LANG_TAG } from './locale.model';
import { Dict } from './pt';

@Injectable({ providedIn: 'root' })
export class I18nService {
  readonly locale = signal(DEFAULT_LOCALE).asReadonly();
  readonly langTag = signal(LANG_TAG[DEFAULT_LOCALE]).asReadonly();

  /** Os templates leem UM signal, `{{ t().nav.about }}`, em vez de uma função por binding. */
  readonly t = signal<Dict>(EN).asReadonly();
}
