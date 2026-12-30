import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { CONTACT } from '../../core/data/contact';
import { EN } from '../../core/i18n/en';
import { CodeBackdrop } from '../../shared/code-backdrop/code-backdrop';
import { Reveal } from '../../shared/reveal/reveal';
import { Contact } from './contact';

describe('cópia do e-mail', () => {
  const writeText = vi.fn<(text: string) => Promise<void>>();
  let fixture: ComponentFixture<Contact>;

  const copy = async () => {
    const button = (fixture.nativeElement as HTMLElement).querySelector<HTMLElement>('.ct__copy');
    button?.click();
    await fixture.whenStable();
    return button?.textContent?.trim();
  };

  beforeEach(async () => {
    vi.stubGlobal('navigator', { clipboard: { writeText } });
    TestBed.overrideComponent(Contact, {
      remove: { imports: [CodeBackdrop, Reveal] },
      add: { schemas: [CUSTOM_ELEMENTS_SCHEMA] },
    });
    fixture = TestBed.createComponent(Contact);
    await fixture.whenStable();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    writeText.mockReset();
  });

  it('confirma quando o navegador aceita', async () => {
    writeText.mockResolvedValue();

    expect(await copy()).toBe(EN.contact.emailCopied);
    expect(writeText).toHaveBeenCalledWith(CONTACT.email);
  });

  it('não confirma quando o navegador recusa', async () => {
    writeText.mockRejectedValue(new Error('recusado'));

    expect(await copy()).toBe(EN.contact.copyEmail);
  });
});
