import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-section-heading',
  templateUrl: './section-heading.html',
  styleUrl: './section-heading.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SectionHeading {
  readonly label = input.required<string>();
  readonly heading = input.required<string>();
  readonly accent = input.required<string>();
  readonly lead = input<string>();
}
