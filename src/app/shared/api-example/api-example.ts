import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';

import { ApiExample } from '../../core/data/projects';
import { I18nService } from '../../core/i18n/i18n.service';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-api-example',
  imports: [Icon],
  templateUrl: './api-example.html',
  styleUrl: './api-example.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ApiExampleCard {
  readonly example = input.required<ApiExample>();
  protected readonly t = inject(I18nService).t;
}
