import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { CONTACT } from '../../core/data/contact';
import { I18nService } from '../../core/i18n/i18n.service';
import { CodeBackdrop } from '../../shared/code-backdrop/code-backdrop';
import { Icon } from '../../shared/icon/icon';
import { SearchDemo } from '../../shared/search-demo/search-demo';

@Component({
  selector: 'app-hero',
  imports: [CodeBackdrop, Icon, RouterLink, SearchDemo],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Hero {
  private readonly i18n = inject(I18nService);

  protected readonly t = this.i18n.t;

  protected readonly resumeHref = CONTACT.resume;
}
