import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  ViewChild,
  computed,
  signal,
} from '@angular/core';
import { PROFILE } from '../../data/profile';
import { PROJECTS } from '../../data/projects';
import { Project } from '../../models/portfolio.models';
import { scrollToSection } from '../../utils/scroll';
import { IconComponent } from '../icon/icon';
import { SectionHeadingComponent } from '../section-heading/section-heading';

@Component({
  selector: 'app-projects',
  imports: [IconComponent, SectionHeadingComponent],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectsComponent {
  @ViewChild('projectDialog') private dialogRef?: ElementRef<HTMLDialogElement>;

  readonly profile = PROFILE;
  readonly projects = PROJECTS;
  readonly filters: readonly string[] = [
    'All',
    ...Array.from(new Set(PROJECTS.map((project) => project.category))),
  ];
  readonly activeFilter = signal<string>('All');
  readonly selectedProject = signal<Project | null>(null);

  readonly filteredProjects = computed<readonly Project[]>(() => {
    const filter = this.activeFilter();
    return filter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);
  });

  private lastTrigger: HTMLElement | null = null;

  setFilter(filter: string): void {
    if (this.activeFilter() !== filter) {
      this.activeFilter.set(filter);
    }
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
      this.profile.socials.find((social) => social.label === 'GitHub')?.url ||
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
    return project.linkLabel?.trim() || 'View Project';
  }
}
