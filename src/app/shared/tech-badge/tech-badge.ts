import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  computed,
  input,
} from '@angular/core';

import { techIconHref } from '../../core/data/tech-icons';

@Component({
  selector: 'app-tech-badge',
  templateUrl: './tech-badge.html',
  styleUrl: './tech-badge.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class.large]': 'large()' },
})
export class TechBadge {
  readonly name = input.required<string>();
  readonly large = input(false, { transform: booleanAttribute });

  protected readonly iconHref = computed(() => techIconHref(this.name()));
}
