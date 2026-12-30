import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, NavigationStart, Router, RouterOutlet } from '@angular/router';

import { I18nService } from '../../core/i18n/i18n.service';
import { Footer } from '../footer/footer';
import { Header } from '../header/header';

function pathOf(url: string): string {
  return url.split(/[?#]/)[0];
}

@Component({
  selector: 'app-shell',
  imports: [Header, Footer, RouterOutlet],
  templateUrl: './shell.html',
  styleUrl: './shell.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Shell {
  private readonly router = inject(Router);
  private readonly root = inject(DOCUMENT).documentElement;
  private readonly content = viewChild.required<ElementRef<HTMLElement>>('content');

  protected readonly t = inject(I18nService).t;
  protected readonly path = signal(pathOf(this.router.url));

  private focusedPath = this.router.navigated ? null : this.path();

  constructor() {
    this.router.events.pipe(takeUntilDestroyed()).subscribe((event) => {
      if (event instanceof NavigationStart) this.smoothAnchorsWithin(pathOf(event.url));
      if (event instanceof NavigationEnd) this.showPage(event.urlAfterRedirects);
    });
  }

  protected focusContent(event: Event): void {
    event.preventDefault();
    this.content().nativeElement.focus();
  }

  private showPage(url: string): void {
    const path = pathOf(url);
    this.path.set(path);
    if (path === this.focusedPath) return;

    this.focusedPath = path;
    if (!url.includes('#')) this.content().nativeElement.focus({ preventScroll: true });
  }

  private smoothAnchorsWithin(target: string): void {
    this.root.classList.toggle('smooth-anchors', target === this.path());
  }
}
