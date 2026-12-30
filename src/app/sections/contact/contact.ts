import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  inject,
  signal,
} from '@angular/core';

import { CONTACT } from '../../core/data/contact';
import { I18nService } from '../../core/i18n/i18n.service';
import { CodeBackdrop } from '../../shared/code-backdrop/code-backdrop';
import { Icon } from '../../shared/icon/icon';
import { Reveal } from '../../shared/reveal/reveal';
import { SectionHeading } from '../../shared/section-heading/section-heading';

const COPIED_FEEDBACK_MS = 2000;
const PROTOCOL = /^https:\/\/(www\.)?/;
const ADDRESS_BREAK = /(?=@)|(?<=\/)(?=[^/]*$)/;

@Component({
  selector: 'app-contact',
  imports: [CodeBackdrop, Icon, Reveal, SectionHeading],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Contact {
  private readonly i18n = inject(I18nService);
  protected readonly t = this.i18n.t;
  protected readonly contact = CONTACT;
  protected readonly emailParts = this.addressParts(CONTACT.email);
  protected readonly linkedinParts = this.addressParts(CONTACT.linkedin);
  protected readonly githubParts = this.addressParts(CONTACT.github);

  protected readonly resumeHref = CONTACT.resume;
  protected readonly copied = signal(false);

  private timer: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    inject(DestroyRef).onDestroy(() => this.clearTimer());
  }

  protected async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
    } catch {
      return;
    }
    this.copied.set(true);
    this.clearTimer();
    this.timer = setTimeout(() => this.copied.set(false), COPIED_FEEDBACK_MS);
  }

  private addressParts(address: string): string[] {
    return address.replace(PROTOCOL, '').split(ADDRESS_BREAK);
  }

  private clearTimer(): void {
    if (this.timer !== null) clearTimeout(this.timer);
    this.timer = null;
  }
}
