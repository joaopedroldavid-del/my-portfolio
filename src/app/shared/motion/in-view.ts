import { DestroyRef, ElementRef, Signal, afterNextRender, inject, signal } from '@angular/core';

export function injectInView(edge = 0): Signal<boolean> {
  const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  const destroyRef = inject(DestroyRef);
  const inView = signal(false);

  const update = () => {
    const box = host.getBoundingClientRect();
    const margin = window.innerHeight * edge;
    inView.set(box.top < window.innerHeight - margin && box.bottom > margin);
  };

  afterNextRender(() => {
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    destroyRef.onDestroy(() => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    });
  });

  return inView.asReadonly();
}
