import {
  DOCUMENT,
  Injectable,
  afterNextRender,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';

@Injectable({ providedIn: 'root' })
export class MotionService {
  private readonly doc = inject(DOCUMENT);

  private readonly allowedBySystem = signal(false);
  private readonly tabVisible = signal(false);
  private readonly _paused = signal(false);

  readonly paused = this._paused.asReadonly();
  readonly canPause = this.allowedBySystem.asReadonly();
  readonly running = computed(() => this.allowedBySystem() && this.tabVisible() && !this._paused());

  constructor() {
    effect(() => this.doc.documentElement.classList.toggle('motion-paused', this._paused()));

    afterNextRender(() => {
      const query = matchMedia('(prefers-reduced-motion: no-preference)');
      this.allowedBySystem.set(query.matches);
      query.addEventListener('change', (event) => this.allowedBySystem.set(event.matches));

      const updateVisibility = () => this.tabVisible.set(this.doc.visibilityState === 'visible');
      updateVisibility();
      this.doc.addEventListener('visibilitychange', updateVisibility);
    });
  }

  togglePause(): void {
    this._paused.update((paused) => !paused);
  }
}
