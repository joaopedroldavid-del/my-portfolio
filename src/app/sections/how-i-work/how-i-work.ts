import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { I18nService } from '../../core/i18n/i18n.service';
import { CodeRing } from '../../shared/code-ring/code-ring';
import { Icon } from '../../shared/icon/icon';

@Component({
  selector: 'app-how-i-work',
  imports: [CodeRing, Icon],
  templateUrl: './how-i-work.html',
  styleUrl: './how-i-work.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HowIWork {
  protected readonly t = inject(I18nService).t;
}
