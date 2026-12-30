import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  DestroyRef,
  ElementRef,
  afterNextRender,
  effect,
  inject,
  input,
  viewChild,
} from '@angular/core';

import { ThemeService } from '../../core/theme/theme.service';
import { injectInView } from '../motion/in-view';
import { MotionService } from '../motion/motion.service';
import { paintField } from './code-canvas';
import {
  POINTER_RADIUS,
  Point,
  Pointer,
  RIPPLE_MS,
  RainFrame,
  RainStrength,
  Ripple,
  rainAt,
} from './code-field';

const FRAME_MS = 1000 / 24;
const POINTER_FRAME_MS = 1000 / 40;
const POINTER_EASE_MS = 140;
const POINTER_GONE = 0.01;

@Component({
  selector: 'app-code-backdrop',
  template: '<canvas #canvas></canvas>',
  styleUrl: './code-backdrop.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class CodeBackdrop {
  readonly strength = input<RainStrength>('soft');

  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly motion = inject(MotionService);
  private readonly theme = inject(ThemeService);
  private readonly inView = injectInView();

  private context: CanvasRenderingContext2D | null = null;
  private frame: number | null = null;
  private singleFrame: number | null = null;
  private lastDraw = 0;
  private mouse: Point | null = null;
  private pointer: Pointer | null = null;
  private ripples: Ripple[] = [];

  constructor() {
    const destroyRef = inject(DestroyRef);
    const root = inject(DOCUMENT).documentElement;

    afterNextRender(() => {
      this.context = this.canvas().nativeElement.getContext('2d');
      this.draw(this.lastDraw);

      window.addEventListener('resize', this.redraw, { passive: true });
      window.addEventListener('pointermove', this.trackMouse, { passive: true });
      window.addEventListener('pointerdown', this.addRipple, { passive: true });
      root.addEventListener('pointerleave', this.forgetMouse, { passive: true });
      destroyRef.onDestroy(() => {
        window.removeEventListener('resize', this.redraw);
        window.removeEventListener('pointermove', this.trackMouse);
        window.removeEventListener('pointerdown', this.addRipple);
        root.removeEventListener('pointerleave', this.forgetMouse);
        this.stop();
        if (this.singleFrame !== null) cancelAnimationFrame(this.singleFrame);
      });
    });

    effect(() => {
      this.theme.resolved();
      if (this.motion.running() && this.inView()) {
        this.start();
      } else {
        this.stop();
        this.redraw();
      }
    });
  }

  private readonly redraw = (): void => {
    if (!this.context || this.frame !== null || this.singleFrame !== null) return;
    this.singleFrame = requestAnimationFrame(() => {
      this.singleFrame = null;
      this.draw(this.lastDraw);
    });
  };

  private readonly trackMouse = (event: PointerEvent): void => {
    if (event.pointerType === 'mouse') this.mouse = { x: event.clientX, y: event.clientY };
  };

  private readonly forgetMouse = (): void => {
    this.mouse = null;
  };

  private readonly addRipple = (event: PointerEvent): void => {
    if (this.frame === null || event.pointerType !== 'mouse') return;
    const box = this.canvas().nativeElement.getBoundingClientRect();
    this.ripples.push({
      x: event.clientX - box.left,
      y: event.clientY - box.top,
      startedAt: this.lastDraw,
    });
  };

  private start(): void {
    if (this.frame !== null) return;
    const step = (now: number) => {
      const interval = this.pointer ? POINTER_FRAME_MS : FRAME_MS;
      if (now - this.lastDraw >= interval) {
        this.pointer = this.easePointer(now - this.lastDraw);
        this.draw(now);
      }
      this.frame = requestAnimationFrame(step);
    };
    this.frame = requestAnimationFrame(step);
  }

  private stop(): void {
    if (this.frame !== null) cancelAnimationFrame(this.frame);
    this.frame = null;
    this.pointer = null;
    this.ripples = [];
  }

  private easePointer(elapsed: number): Pointer | null {
    const target = this.mouseOverCanvas();
    const step = 1 - Math.exp(-elapsed / POINTER_EASE_MS);
    const presence = this.pointer?.presence ?? 0;
    if (target) return { ...target, presence: presence + (1 - presence) * step };
    if (!this.pointer || presence < POINTER_GONE) return null;
    return { ...this.pointer, presence: presence * (1 - step) };
  }

  private mouseOverCanvas(): Point | null {
    if (!this.mouse) return null;
    const box = this.canvas().nativeElement.getBoundingClientRect();
    const x = this.mouse.x - box.left;
    const y = this.mouse.y - box.top;
    const near =
      x > -POINTER_RADIUS &&
      y > -POINTER_RADIUS &&
      x < box.width + POINTER_RADIUS &&
      y < box.height + POINTER_RADIUS;
    return near ? { x, y } : null;
  }

  private draw(time: number): void {
    if (!this.context) return;
    this.lastDraw = time;
    this.ripples = this.ripples.filter((ripple) => time - ripple.startedAt < RIPPLE_MS);

    const frame: RainFrame = {
      time,
      strength: this.strength(),
      pointer: this.pointer,
      ripples: this.ripples,
    };
    paintField(this.context, time, (cell) => rainAt(cell, frame));
  }
}
