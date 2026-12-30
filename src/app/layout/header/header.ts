import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink } from '@angular/router';

import { CONTACT } from '../../core/data/contact';
import { I18nService } from '../../core/i18n/i18n.service';
import { ThemeService } from '../../core/theme/theme.service';
import { Icon } from '../../shared/icon/icon';
import { MotionService } from '../../shared/motion/motion.service';
import { HeaderPosition, nextHeaderPosition } from './header-visibility';

const WIDE_SCREEN = '(min-width: 1024px)';

type SectionId = 'about' | 'experience' | 'projects' | 'skills' | 'contact';

@Component({
  selector: 'app-header',
  imports: [Icon, NgTemplateOutlet, RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown.escape)': 'closeMenuAndFocus()',
    '(window:resize)': 'closeMenuOnWideScreen()',
  },
})
export class Header {
  private readonly i18n = inject(I18nService);
  private readonly theme = inject(ThemeService);
  private readonly menuButton = viewChild.required<ElementRef<HTMLElement>>('menuButton');
  protected readonly motion = inject(MotionService);

  protected readonly t = this.i18n.t;
  protected readonly themeChoice = this.theme.choice;
  protected readonly resumeHref = CONTACT.resume;

  protected readonly sections: readonly SectionId[] = [
    'about',
    'experience',
    'projects',
    'skills',
    'contact',
  ];

  private readonly position = signal<HeaderPosition>({ y: 0, hidden: false });
  protected readonly menuOpen = signal(false);
  protected readonly scrolled = computed(() => this.position().y > 8);
  protected readonly hidden = computed(() => this.position().hidden && !this.menuOpen());

  /** Rótulo do estado atual do tema — o ciclo tem três estados e o botão
      precisa comunicar qual está ativo. */
  protected readonly themeLabel = computed(
    () => `${this.t().a11y.themeLabel}: ${this.t().theme[this.themeChoice()]}`,
  );

  protected readonly motionLabel = computed(() =>
    this.motion.paused() ? this.t().a11y.resumeMotion : this.t().a11y.pauseMotion,
  );

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const update = () =>
        this.position.update((position) => nextHeaderPosition(position, window.scrollY));
      update();
      window.addEventListener('scroll', update, { passive: true });
      destroyRef.onDestroy(() => window.removeEventListener('scroll', update));
    });
  }

  protected toggleTheme(): void {
    this.theme.toggle();
  }

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }

  protected closeMenuOnWideScreen(): void {
    if (this.menuOpen() && matchMedia(WIDE_SCREEN).matches) this.closeMenu();
  }

  protected closeMenuAndFocus(): void {
    if (!this.menuOpen()) return;
    this.closeMenu();
    this.menuButton().nativeElement.focus();
  }
}
