import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { findCaseStudy, nextCaseStudy, projectOf } from '../../core/data/case-studies';
import { formatYearMonth } from '../../core/data/content.model';
import { I18nService } from '../../core/i18n/i18n.service';
import { PageMetaService } from '../../core/seo/page-meta.service';
import { Contact } from '../../sections/contact/contact';
import { ApiExampleCard } from '../../shared/api-example/api-example';
import { BrandMarkTile } from '../../shared/brand-mark/brand-mark';
import { Icon } from '../../shared/icon/icon';
import { TechBadge } from '../../shared/tech-badge/tech-badge';

@Component({
  selector: 'app-case-study-page',
  imports: [ApiExampleCard, BrandMarkTile, Contact, Icon, RouterLink, TechBadge],
  templateUrl: './case-study.html',
  styleUrl: './case-study.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CaseStudyPage {
  private readonly i18n = inject(I18nService);
  protected readonly t = this.i18n.t;
  protected readonly locale = this.i18n.locale;

  protected readonly study = findCaseStudy(inject(ActivatedRoute).snapshot.data['slug']);
  protected readonly project = projectOf(this.study);
  protected readonly next = nextCaseStudy(this.study);
  protected readonly nextProject = projectOf(this.next);

  protected readonly period = computed(() => {
    const { start } = this.study;
    if (!start) return null;
    return `${formatYearMonth(start, this.locale())} — ${this.t().experience.presentLabel}`;
  });

  constructor() {
    inject(PageMetaService).describe({
      title: `${this.project.name} — João Pedro Lourenço David`,
      description: this.study.summary[this.locale()],
      path: `/work/${this.study.slug}`,
      type: 'article',
    });
  }
}
