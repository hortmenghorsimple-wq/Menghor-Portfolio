import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-section-heading',
  imports: [RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="section-heading" [class.section-heading--left]="align() === 'left'" appReveal>
      <span class="section-heading__eyebrow">
        <span class="section-heading__line" aria-hidden="true"></span>
        {{ eyebrow() }}
      </span>
      <h2 class="section-heading__title" [attr.id]="headingId() || null">
        {{ title() }}
        @if (accent()) {
          <span class="gradient-text"> {{ accent() }}</span>
        }
      </h2>
      @if (description()) {
        <p class="section-heading__description">{{ description() }}</p>
      }
    </header>
  `,
  styles: `
    :host {
      display: block;
    }

    .section-heading {
      max-width: 740px;
      margin: 0 auto clamp(2.75rem, 6vw, 4.25rem);
      text-align: center;
    }

    .section-heading--left {
      margin-inline: 0;
      text-align: left;
    }

    .section-heading__eyebrow {
      display: inline-flex;
      align-items: center;
      gap: 0.7rem;
      margin-bottom: 1rem;
      color: var(--accent-cyan);
      font-family: var(--font-mono);
      font-size: 0.74rem;
      font-weight: 600;
      letter-spacing: 0.18em;
      text-transform: uppercase;
    }

    .section-heading__line {
      width: 28px;
      height: 1px;
      background: linear-gradient(90deg, transparent, var(--accent-cyan));
    }

    .section-heading__title {
      margin: 0;
      font-family: var(--font-display);
      font-size: clamp(2.05rem, 4.6vw, 3.65rem);
      font-weight: 700;
      line-height: 1.08;
      letter-spacing: -0.04em;
      color: var(--text-primary);
      text-wrap: balance;
    }

    .section-heading__description {
      max-width: 610px;
      margin: 1.2rem auto 0;
      color: var(--text-secondary);
      font-size: clamp(0.98rem, 1.4vw, 1.08rem);
      line-height: 1.75;
      text-wrap: pretty;
    }

    .section-heading--left .section-heading__description {
      margin-inline: 0;
    }
  `,
})
export class SectionHeadingComponent {
  readonly headingId = input<string>('');
  readonly eyebrow = input.required<string>();
  readonly title = input.required<string>();
  readonly accent = input<string>('');
  readonly description = input<string>('');
  readonly align = input<'center' | 'left'>('center');
}
