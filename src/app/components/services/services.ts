import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SERVICES } from '../../data/services';
import { RevealDirective } from '../../directives/reveal.directive';
import { scrollToSection } from '../../utils/scroll';
import { IconComponent } from '../icon/icon';
import { SectionHeadingComponent } from '../section-heading/section-heading';

@Component({
  selector: 'app-services',
  imports: [IconComponent, RevealDirective, SectionHeadingComponent],
  templateUrl: './services.html',
  styleUrl: './services.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ServicesComponent {
  readonly services = SERVICES;

  scrollTo(event: Event, id: string): void {
    event.preventDefault();
    scrollToSection(id);
  }
}
