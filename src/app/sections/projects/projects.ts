import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { CASE_STUDIES, projectOf } from '../../core/data/case-studies';
import { Project } from '../../core/data/projects';
import { I18nService } from '../../core/i18n/i18n.service';
import { ApiExampleCard } from '../../shared/api-example/api-example';
import { BrandMarkTile } from '../../shared/brand-mark/brand-mark';
import { Icon } from '../../shared/icon/icon';
import { ProjectModal } from '../../shared/project-modal/project-modal';
import { Reveal } from '../../shared/reveal/reveal';
import { SectionHeading } from '../../shared/section-heading/section-heading';
import { TechBadge } from '../../shared/tech-badge/tech-badge';
import { ProjectCard } from './project-card/project-card';
import { layoutProjects } from './projects-layout';

@Component({
  selector: 'app-projects',
  imports: [
    ApiExampleCard,
    BrandMarkTile,
    Icon,
    NgTemplateOutlet,
    ProjectCard,
    ProjectModal,
    Reveal,
    RouterLink,
    SectionHeading,
    TechBadge,
  ],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Projects {
  private readonly i18n = inject(I18nService);
  protected readonly t = this.i18n.t;
  protected readonly locale = this.i18n.locale;
  protected readonly layout = layoutProjects(
    CASE_STUDIES.map((study) => ({ study, project: projectOf(study) })),
  );

  private readonly _activeProject = signal<Project | null>(null);
  protected readonly activeProject = this._activeProject.asReadonly();

  /** Guardado para devolver o foco ao botão que abriu o modal. */
  private trigger: HTMLElement | null = null;

  protected open(project: Project, trigger: HTMLElement): void {
    this.trigger = trigger;
    this._activeProject.set(project);
  }

  protected close(): void {
    this._activeProject.set(null);
    this.trigger?.focus();
    this.trigger = null;
  }
}
