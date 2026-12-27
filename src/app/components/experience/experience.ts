import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TIMELINE_ENTRIES } from '../../data/timeline';
import { RevealDirective } from '../../directives/reveal.directive';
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
  readonly entries = TIMELINE_ENTRIES;
}
