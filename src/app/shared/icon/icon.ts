import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import { UiIcon } from '../../core/data/ui-icon';

@Component({
  selector: 'app-icon',
  template: '<svg aria-hidden="true"><use [attr.href]="href()" /></svg>',
  styleUrl: './icon.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Icon {
  readonly name = input.required<UiIcon>();
  protected readonly href = computed(() => `/icons/ui.svg#${this.name()}`);
}
