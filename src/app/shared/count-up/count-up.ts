import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  effect,
  inject,
  input,
  linkedSignal,
} from '@angular/core';

import { I18nService } from '../../core/i18n/i18n.service';
import { injectInView } from '../motion/in-view';
import { MotionService } from '../motion/motion.service';

const DURATION_MS = 1400;

export function countAt(progress: number, target: number): number {
  const eased = 1 - (1 - Math.min(Math.max(progress, 0), 1)) ** 3;
  return Math.round(target * eased);
}

@Component({
  selector: 'app-count-up',
  template: '{{ text() }}',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CountUp {
  readonly value = input.required<number>();

  private readonly motion = inject(MotionService);
  private readonly i18n = inject(I18nService);
  private readonly inView = injectInView();

  private readonly shown = linkedSignal(() => this.value());
  protected readonly text = computed(() =>
    new Intl.NumberFormat(this.i18n.langTag()).format(this.shown()),
  );

  private frame: number | null = null;
  private finished = false;

  constructor() {
    effect(() => {
      const active = this.motion.running() && this.inView();
      if (active && !this.finished && this.frame === null) this.start();
      if (!active && this.frame !== null) this.finish();
    });

    inject(DestroyRef).onDestroy(() => this.stopFrame());
  }

  private start(): void {
    const target = this.value();
    const startedAt = performance.now();
    this.shown.set(0);

    const step = (now: number) => {
      const progress = (now - startedAt) / DURATION_MS;
      if (progress >= 1) {
        this.finish();
        return;
      }
      this.shown.set(countAt(progress, target));
      this.frame = requestAnimationFrame(step);
    };
    this.frame = requestAnimationFrame(step);
  }

  private finish(): void {
    this.stopFrame();
    this.finished = true;
    this.shown.set(this.value());
  }

  private stopFrame(): void {
    if (this.frame !== null) cancelAnimationFrame(this.frame);
    this.frame = null;
  }
}
