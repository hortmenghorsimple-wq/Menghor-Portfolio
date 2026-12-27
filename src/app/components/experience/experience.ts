import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TIMELINE_ENTRIES } from '../../data/timeline';
import { RevealDirective } from '../../directives/reveal.directive';
import { LanguageService } from '../../i18n/language.service';
import { IconComponent } from '../icon/icon';
import { SectionHeadingComponent } from '../section-heading/section-heading';

@Component({
  selector: 'app-experience',
  imports: [IconComponent, RevealDirective, SectionHeadingComponent],
  templateUrl: './experience.html',
  styleUrl: './experience.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExperienceComponent {
  readonly i18n = inject(LanguageService);
  readonly entries = TIMELINE_ENTRIES;
}
