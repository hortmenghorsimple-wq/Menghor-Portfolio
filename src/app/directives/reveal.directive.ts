import { AfterViewInit, Directive, ElementRef, Input, OnDestroy, inject } from '@angular/core';
import { prefersReducedMotion } from '../utils/scroll';

/**
 * Adds a lightweight, IntersectionObserver-driven scroll reveal.
 * Usage: <div [appReveal]="120" revealFrom="left">...</div>
 * or:    <div appReveal [revealDelay]="120">...</div>
 */
@Directive({
  selector: '[appReveal]',
})
export class RevealDirective implements AfterViewInit, OnDestroy {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private observer?: IntersectionObserver;

  @Input() revealFrom: 'up' | 'left' | 'right' | 'zoom' | 'fade' = 'up';

  @Input('appReveal')
  set revealDelay(value: number | string | null | undefined) {
    this.applyDelay(value);
  }

  @Input('revealDelay')
  set revealDelayInput(value: number | string | null | undefined) {
    this.applyDelay(value);
  }

  private applyDelay(value: number | string | null | undefined): void {
    const delay = Number(value ?? 0);
    this.host.nativeElement.style.setProperty(
      '--reveal-delay',
      `${Number.isFinite(delay) ? delay : 0}ms`,
    );
  }

  ngAfterViewInit(): void {
    const element = this.host.nativeElement;
    element.classList.add('reveal', `reveal--${this.revealFrom}`);

    const reduceMotion = prefersReducedMotion();

    if (reduceMotion || typeof IntersectionObserver === 'undefined') {
      element.classList.add('is-visible');
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            continue;
          }
          element.classList.add('is-visible');
          this.observer?.unobserve(element);
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    );

    this.observer.observe(element);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
