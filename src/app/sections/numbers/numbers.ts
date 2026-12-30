import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { METRICS } from '../../core/data/numbers';
import { I18nService } from '../../core/i18n/i18n.service';
import { CountUp } from '../../shared/count-up/count-up';
import { Icon } from '../../shared/icon/icon';
import { Reveal } from '../../shared/reveal/reveal';
import { SectionHeading } from '../../shared/section-heading/section-heading';

@Component({
  selector: 'app-numbers',
  imports: [CountUp, Icon, Reveal, SectionHeading],
  templateUrl: './numbers.html',
  styleUrl: './numbers.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Numbers {
  private readonly i18n = inject(I18nService);
  protected readonly t = this.i18n.t;
  protected readonly locale = this.i18n.locale;
  protected readonly metrics = METRICS;
}
