import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SKILL_CATEGORIES } from '../../data/skills';
import { RevealDirective } from '../../directives/reveal.directive';
import { LanguageService } from '../../i18n/language.service';
import { IconComponent } from '../icon/icon';
import { SectionHeadingComponent } from '../section-heading/section-heading';

@Component({
  selector: 'app-skills',
  imports: [IconComponent, RevealDirective, SectionHeadingComponent],
  templateUrl: './skills.html',
  styleUrl: './skills.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SkillsComponent {
  readonly i18n = inject(LanguageService);
  readonly categories = SKILL_CATEGORIES;

  padCount(value: number): string {
    return value.toString().padStart(2, '0');
  }
}
