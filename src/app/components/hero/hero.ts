import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  inject,
} from '@angular/core';
import { PROFILE } from '../../data/profile';
import { LanguageService } from '../../i18n/language.service';
import { prefersReducedMotion, scrollToSection } from '../../utils/scroll';
import { IconComponent } from '../icon/icon';

interface HeroParticle {
  readonly x: number;
  readonly y: number;
  readonly size: number;
  readonly delay: number;
  readonly duration: number;
}

@Component({
  selector: 'app-hero',
  imports: [IconComponent],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroComponent {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  readonly i18n = inject(LanguageService);
  readonly profile = PROFILE;
  readonly roles = computed(() => this.i18n.list(this.profile.roles));
  readonly particles: readonly HeroParticle[] = [
    { x: 8, y: 22, size: 3, delay: 0, duration: 9 },
    { x: 17, y: 66, size: 2, delay: 1.4, duration: 11 },
    { x: 29, y: 14, size: 2, delay: 2.6, duration: 10 },
    { x: 39, y: 82, size: 3, delay: 0.8, duration: 12 },
    { x: 52, y: 9, size: 2, delay: 3.1, duration: 9 },
    { x: 63, y: 74, size: 2, delay: 1.9, duration: 13 },
    { x: 72, y: 18, size: 3, delay: 0.3, duration: 10 },
    { x: 83, y: 58, size: 2, delay: 2.2, duration: 11 },
    { x: 91, y: 31, size: 3, delay: 1.1, duration: 9 },
    { x: 96, y: 78, size: 2, delay: 3.4, duration: 12 },
    { x: 4, y: 46, size: 2, delay: 2.8, duration: 10 },
    { x: 45, y: 48, size: 2, delay: 1.6, duration: 14 },
  ];

  onPointerMove(event: PointerEvent): void {
    if (event.pointerType === 'touch') {
      return;
    }
    if (prefersReducedMotion()) {
      return;
    }

    const rect = this.host.nativeElement.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    const style = this.host.nativeElement.style;

    style.setProperty('--pointer-x', `${(x * 100).toFixed(2)}%`);
    style.setProperty('--pointer-y', `${(y * 100).toFixed(2)}%`);
    style.setProperty('--parallax-x', `${((x - 0.5) * 18).toFixed(2)}px`);
    style.setProperty('--parallax-y', `${((y - 0.5) * 14).toFixed(2)}px`);
  }

  onPointerLeave(): void {
    const style = this.host.nativeElement.style;
    style.setProperty('--pointer-x', '58%');
    style.setProperty('--pointer-y', '42%');
    style.setProperty('--parallax-x', '0px');
    style.setProperty('--parallax-y', '0px');
  }

  scrollTo(event: Event, id: string): void {
    event.preventDefault();
    scrollToSection(id);
  }
}
