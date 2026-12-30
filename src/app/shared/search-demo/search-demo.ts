import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  effect,
  inject,
  linkedSignal,
  untracked,
} from '@angular/core';

import { SEARCH_SCENARIOS } from '../../core/data/search-scenarios';
import { I18nService } from '../../core/i18n/i18n.service';
import { Icon } from '../icon/icon';
import { injectInView } from '../motion/in-view';
import { MotionService } from '../motion/motion.service';
import {
  SearchState,
  answersVisible,
  delayOf,
  nextSearchState,
  settledState,
} from './search-sequence';

@Component({
  selector: 'app-search-demo',
  imports: [Icon],
  templateUrl: './search-demo.html',
  styleUrl: './search-demo.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class SearchDemo {
  private readonly motion = inject(MotionService);
  private readonly inView = injectInView();
  private readonly i18n = inject(I18nService);
  protected readonly locale = this.i18n.locale;
  protected readonly animated = this.motion.running;
  protected readonly scenarios = SEARCH_SCENARIOS;

  private readonly questions = computed(() =>
    SEARCH_SCENARIOS.map((scenario) => scenario.question[this.locale()]),
  );
  private readonly lengths = computed(() => this.questions().map((question) => question.length));

  protected readonly state = linkedSignal<SearchState>(() => ({
    scenario: 0,
    phase: 'result',
    typed: this.lengths()[0],
  }));

  protected readonly query = computed(() => {
    const { scenario, typed } = this.state();
    return this.questions()[scenario].slice(0, typed);
  });

  protected readonly answered = computed(() => answersVisible(this.state().phase));
  protected readonly status = computed(() =>
    this.answered()
      ? SEARCH_SCENARIOS[this.state().scenario].found[this.locale()]
      : this.i18n.t().hero.searching,
  );

  private timer: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    effect(() => {
      if (this.motion.running() && this.inView()) this.schedule();
      else untracked(() => this.settle());
    });
    inject(DestroyRef).onDestroy(() => this.clearTimer());
  }

  private schedule(): void {
    if (this.timer !== null) return;
    const tick = () => {
      this.state.update((state) => nextSearchState(state, this.lengths()));
      this.timer = setTimeout(tick, delayOf(this.state()));
    };
    this.timer = setTimeout(tick, delayOf(this.state()));
  }

  private settle(): void {
    this.clearTimer();
    this.state.update((state) => settledState(state, this.lengths()));
  }

  private clearTimer(): void {
    if (this.timer !== null) clearTimeout(this.timer);
    this.timer = null;
  }
}
