import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Project } from '../../../core/data/projects';
import { I18nService } from '../../../core/i18n/i18n.service';
import { ApiExampleCard } from '../../../shared/api-example/api-example';
import { BrandMarkTile } from '../../../shared/brand-mark/brand-mark';
import { Icon } from '../../../shared/icon/icon';
import { TechBadge } from '../../../shared/tech-badge/tech-badge';

@Component({
  selector: 'app-project-card',
  imports: [ApiExampleCard, BrandMarkTile, Icon, RouterLink, TechBadge],
  templateUrl: './project-card.html',
  styleUrl: './project-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[attr.data-tone]': 'project().tone' },
})
export class ProjectCard {
  readonly project = input.required<Project>();

  private readonly i18n = inject(I18nService);
  protected readonly t = this.i18n.t;
  protected readonly locale = this.i18n.locale;
}
