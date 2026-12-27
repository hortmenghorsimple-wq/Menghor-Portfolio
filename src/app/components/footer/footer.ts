import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NAV_ITEMS, PROFILE } from '../../data/profile';
import { LanguageService } from '../../i18n/language.service';
import { prefersReducedMotion, scrollToSection } from '../../utils/scroll';
import { IconComponent } from '../icon/icon';

@Component({
  selector: 'app-footer',
  imports: [IconComponent],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FooterComponent {
  readonly i18n = inject(LanguageService);
  readonly profile = PROFILE;
  readonly navItems = NAV_ITEMS;
  readonly year = new Date().getFullYear();

  navigate(event: Event, id: string): void {
    event.preventDefault();
    scrollToSection(id);
  }

  scrollToTop(event: Event): void {
    event.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
    window.history.replaceState(null, '', '#home');
  }
}
