import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  afterNextRender,
  inject,
  signal,
} from '@angular/core';
import { AboutComponent } from './components/about/about';
import { ContactComponent } from './components/contact/contact';
import { ExperienceComponent } from './components/experience/experience';
import { FooterComponent } from './components/footer/footer';
import { HeroComponent } from './components/hero/hero';
import { NavbarComponent } from './components/navbar/navbar';
import { ProjectsComponent } from './components/projects/projects';
import { ServicesComponent } from './components/services/services';
import { SkillsComponent } from './components/skills/skills';
import { PROFILE } from './data/profile';
import { LanguageService } from './i18n/language.service';
import { MusicService } from './services/music.service';
import { ThemeService } from './services/theme.service';
import { prefersReducedMotion } from './utils/scroll';

@Component({
  selector: 'app-root',
  imports: [
    NavbarComponent,
    HeroComponent,
    AboutComponent,
    SkillsComponent,
    ProjectsComponent,
    ExperienceComponent,
    ServicesComponent,
    ContactComponent,
    FooterComponent,
  ],
  styleUrl: './app.css',
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App implements OnDestroy {
  readonly theme = inject(ThemeService);
  readonly i18n = inject(LanguageService);
  readonly profile = PROFILE;
  readonly showLoader = signal(true);

  private readonly music = inject(MusicService);
  private loaderTimer = 0;

  constructor() {
    this.music.autoplay();

    afterNextRender(() => {
      if (prefersReducedMotion()) {
        this.showLoader.set(false);
        return;
      }
      this.loaderTimer = window.setTimeout(() => this.showLoader.set(false), 980);
    });
  }

  ngOnDestroy(): void {
    window.clearTimeout(this.loaderTimer);
  }
}
