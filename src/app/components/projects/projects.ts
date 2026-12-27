import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  ViewChild,
  computed,
  inject,
  signal,
} from '@angular/core';
import { PROFILE } from '../../data/profile';
import { PROJECTS } from '../../data/projects';
import { LanguageService } from '../../i18n/language.service';
import { LocalizedText } from '../../i18n/localized';
import { Project } from '../../models/portfolio.models';
import { scrollToSection } from '../../utils/scroll';
import { IconComponent } from '../icon/icon';
import { SectionHeadingComponent } from '../section-heading/section-heading';

interface ProjectFilter {
  readonly key: string;
  readonly label?: LocalizedText;
}

@Component({
  selector: 'app-projects',
  imports: [IconComponent, SectionHeadingComponent],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectsComponent {
  @ViewChild('projectDialog') private dialogRef?: ElementRef<HTMLDialogElement>;

  readonly i18n = inject(LanguageService);
  readonly profile = PROFILE;
  readonly projects = PROJECTS;
  readonly filters: readonly ProjectFilter[] = [
    { key: 'all' },
    ...Array.from(
      new Map(PROJECTS.map((project) => [project.category.en, project.category])).values(),
    ).map((category) => ({ key: category.en, label: category })),
  ];
  readonly activeFilter = signal<string>('all');
  readonly selectedProject = signal<Project | null>(null);

  readonly filteredProjects = computed<readonly Project[]>(() => {
    const filter = this.activeFilter();
    return filter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category.en === filter);
  });

  private lastTrigger: HTMLElement | null = null;

  setFilter(filter: string): void {
    if (this.activeFilter() !== filter) {
      this.activeFilter.set(filter);
    }
  }

  filterLabel(filter: ProjectFilter): string {
    return filter.label ? this.i18n.tr(filter.label) : this.i18n.t('projects.all');
  }

  openProject(project: Project, trigger?: EventTarget | null): void {
    this.lastTrigger =
      trigger instanceof HTMLElement
        ? trigger
        : document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;

    this.selectedProject.set(project);
    const dialog = this.dialogRef?.nativeElement;
    if (!dialog) {
      return;
    }

    if (typeof dialog.showModal === 'function') {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else {
      dialog.setAttribute('open', '');
    }
    document.body.classList.add('dialog-open');
  }

  closeDialog(): void {
    const dialog = this.dialogRef?.nativeElement;
    if (!dialog) {
      return;
    }
    if (typeof dialog.close === 'function' && dialog.open) {
      dialog.close();
    } else {
      dialog.removeAttribute('open');
      this.onDialogClosed();
    }
  }

  onDialogClick(event: MouseEvent): void {
    if (event.target === this.dialogRef?.nativeElement) {
      this.closeDialog();
    }
  }

  onDialogClosed(): void {
    document.body.classList.remove('dialog-open');
    this.selectedProject.set(null);
    const trigger = this.lastTrigger;
    this.lastTrigger = null;
    if (trigger?.isConnected) {
      trigger.focus({ preventScroll: true });
    }
  }

  goToContact(event: Event): void {
    event.preventDefault();
    this.closeDialog();
    window.setTimeout(() => {
      scrollToSection('contact');
    }, 80);
  }

  githubUrl(project: Project): string {
    return (
      project.repoUrl ||
      this.profile.socials.find((social) => social.label.en === 'GitHub')?.url ||
      'https://github.com/'
    );
  }

  projectHref(project: Project): string | null {
    const raw = project.projectUrl?.trim();
    if (!raw) {
      return null;
    }
    if (/^https?:\/\//i.test(raw)) {
      return raw;
    }
    if (raw.startsWith('//')) {
      return `https:${raw}`;
    }
    if (/^[\w-]+(\.[\w-]+)+([/?#]|$)/i.test(raw)) {
      return `https://${raw}`;
    }
    return null;
  }

  linkLabel(project: Project): string {
    if (typeof project.linkLabel === 'string' && project.linkLabel.trim()) {
      return project.linkLabel.trim();
    }
    if (project.linkLabel) {
      return this.i18n.tr(project.linkLabel);
    }
    return this.i18n.t('projects.viewProject');
  }
}
