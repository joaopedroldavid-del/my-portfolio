import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import { BrandMark } from '../../core/data/logos';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-brand-mark',
  imports: [Icon],
  templateUrl: './brand-mark.html',
  styleUrl: './brand-mark.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BrandMarkTile {
  readonly mark = input.required<BrandMark>();

  protected readonly icon = computed(() => {
    const mark = this.mark();
    return typeof mark === 'string' ? mark : null;
  });
  protected readonly logo = computed(() => {
    const mark = this.mark();
    return typeof mark === 'string' ? null : mark;
  });
}
