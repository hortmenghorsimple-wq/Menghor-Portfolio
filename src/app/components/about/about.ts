import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { PROFILE } from '../../data/profile';
import { CountUpDirective } from '../../directives/count-up.directive';
import { RevealDirective } from '../../directives/reveal.directive';
import { LanguageService } from '../../i18n/language.service';
import { scrollToSection } from '../../utils/scroll';
import { IconComponent } from '../icon/icon';

@Component({
  selector: 'app-about',
  imports: [IconComponent, RevealDirective, CountUpDirective],
  templateUrl: './about.html',
  styleUrl: './about.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutComponent {
  readonly i18n = inject(LanguageService);
  readonly profile = PROFILE;

  scrollTo(event: Event, id: string): void {
    event.preventDefault();
    scrollToSection(id);
  }
}
