import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  effect,
  inject,
  viewChild,
} from '@angular/core';

import { paintField, sizeOf } from '../code-backdrop/code-canvas';
import { RING_MS, ringAlphaAt } from '../code-backdrop/code-field';
import { injectInView } from '../motion/in-view';
import { MotionService } from '../motion/motion.service';

@Component({
  selector: 'app-code-ring',
  template: '<canvas #canvas></canvas>',
  styleUrl: '../code-backdrop/code-backdrop.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class CodeRing {
  private static played = false;

  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly motion = inject(MotionService);
  private readonly inView = injectInView(0.4);

  private frame: number | null = null;

  constructor() {
    effect(() => {
      if (!this.motion.running()) this.stop();
      else if (this.inView() && !CodeRing.played) this.play();
    });
    inject(DestroyRef).onDestroy(() => this.stop());
  }

  private play(): void {
    const context = this.canvas().nativeElement.getContext('2d');
    if (!context) return;

    CodeRing.played = true;
    let startedAt: number | null = null;
    const step = (now: number) => {
      startedAt ??= now;
      const age = now - startedAt;
      const size = sizeOf(context);
      paintField(context, now, (cell) => ({ alpha: ringAlphaAt(cell, size, age), dx: 0, dy: 0 }));
      this.frame = age < RING_MS ? requestAnimationFrame(step) : null;
    };
    this.frame = requestAnimationFrame(step);
  }

  private stop(): void {
    if (this.frame === null) return;
    cancelAnimationFrame(this.frame);
    this.frame = null;
    const { nativeElement: canvas } = this.canvas();
    canvas.getContext('2d')?.clearRect(0, 0, canvas.width, canvas.height);
  }
}
