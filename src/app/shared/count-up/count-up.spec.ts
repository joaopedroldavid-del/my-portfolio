import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { MotionService } from '../motion/motion.service';
import { CountUp, countAt } from './count-up';

describe('countAt', () => {
  it('vai de zero ao alvo e não passa dele', () => {
    expect(countAt(0, 1000)).toBe(0);
    expect(countAt(0.5, 1000)).toBeGreaterThan(500);
    expect(countAt(1, 1000)).toBe(1000);
    expect(countAt(1.7, 1000)).toBe(1000);
  });
});

describe('CountUp', () => {
  const running = signal(false);
  let top = 0;

  beforeEach(() => {
    vi.useFakeTimers();
    running.set(false);
    top = 0;
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(
      () => new DOMRect(0, top, 10, 10),
    );
    TestBed.configureTestingModule({
      providers: [{ provide: MotionService, useValue: { running } }],
    });
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  function render() {
    const fixture = TestBed.createComponent(CountUp);
    fixture.componentRef.setInput('value', 1000);
    fixture.detectChanges();
    const advance = (ms: number) => {
      vi.advanceTimersByTime(ms);
      fixture.detectChanges();
      return (fixture.nativeElement as HTMLElement).textContent;
    };
    return { advance };
  }

  it('mostra o valor final enquanto não há animação', () => {
    expect(render().advance(500)).toBe('1,000');
  });

  it('grava o valor final quando a contagem é interrompida', () => {
    const { advance } = render();
    running.set(true);
    advance(0);
    expect(advance(200)).not.toBe('1,000');
    running.set(false);
    expect(advance(0)).toBe('1,000');
  });

  it('não começa fora da tela', () => {
    top = 5000;
    const { advance } = render();
    running.set(true);
    advance(0);
    expect(advance(200)).toBe('1,000');
  });
});
