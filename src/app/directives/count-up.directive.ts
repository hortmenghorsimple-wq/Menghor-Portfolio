import { AfterViewInit, Directive, ElementRef, Input, OnDestroy, inject } from '@angular/core';
import { prefersReducedMotion } from '../utils/scroll';

/** Animates a number from 0 to its target when it scrolls into view. */
@Directive({
  selector: '[appCountUp]',
})
export class CountUpDirective implements AfterViewInit, OnDestroy {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private observer?: IntersectionObserver;
  private frameId = 0;
  private target = 0;
  private duration = 1400;
  private started = false;

  @Input()
  set appCountUp(value: number | string) {
    const parsed = Number(value);
    this.target = Number.isFinite(parsed) ? parsed : 0;
  }

  @Input()
  set countDuration(value: number | string) {
    const parsed = Number(value);
    this.duration = Number.isFinite(parsed) && parsed > 0 ? parsed : 1400;
  }

  ngAfterViewInit(): void {
    const element = this.host.nativeElement;
    const reduceMotion = prefersReducedMotion();

    if (reduceMotion || typeof IntersectionObserver === 'undefined') {
      element.textContent = String(this.target);
      return;
    }

    element.textContent = '0';
    this.observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting) || this.started) {
          return;
        }
        this.started = true;
        this.observer?.disconnect();
        this.animate();
      },
      { threshold: 0.5 },
    );

    this.observer.observe(element);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    cancelAnimationFrame(this.frameId);
  }

  private animate(): void {
    const element = this.host.nativeElement;
    const startTime = performance.now();

    const tick = (now: number): void => {
      const progress = Math.min((now - startTime) / this.duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = String(Math.round(this.target * eased));
      if (progress < 1) {
        this.frameId = requestAnimationFrame(tick);
      }
    };

    this.frameId = requestAnimationFrame(tick);
  }
}
