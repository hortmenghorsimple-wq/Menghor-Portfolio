import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { PROJECTS } from './data/projects';
import { Project } from './models/portfolio.models';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the hero headline, all main sections, and four project cards', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const headline = compiled.querySelector('h1')?.textContent?.replace(/\s+/g, ' ').trim();

    expect(headline).toContain('Building Digital Experiences That Matter.');
    for (const id of ['home', 'about', 'skills', 'projects', 'experience', 'services', 'contact']) {
      expect(compiled.querySelector(`#${id}`)).toBeTruthy();
    }
    expect(compiled.querySelectorAll('.project-card').length).toBe(4);
    expect(compiled.querySelector('.brand')?.textContent).toContain('hortmenghor');
    expect(compiled.querySelector('.about__portrait img')?.getAttribute('src')).toBe(
      'images/profile.jpg',
    );
  });

  it('should turn an editable projectUrl into an external project link', () => {
    const projects = PROJECTS as unknown as Project[];
    const original = projects[0];
    projects[0] = {
      ...original,
      projectUrl: 'https://drive.google.com/file/d/demo/view',
      linkLabel: 'Open Google Drive',
    };

    try {
      const fixture = TestBed.createComponent(App);
      fixture.detectChanges();
      const link = (fixture.nativeElement as HTMLElement).querySelector<HTMLAnchorElement>(
        '.project-card__actions a.btn--primary',
      );

      expect(link?.getAttribute('href')).toBe('https://drive.google.com/file/d/demo/view');
      expect(link?.getAttribute('target')).toBe('_blank');
      expect(link?.textContent).toContain('Open Google Drive');
    } finally {
      projects[0] = original;
    }
  });

  it('should filter projects by category', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const filters = Array.from(compiled.querySelectorAll<HTMLButtonElement>('.projects__filter'));
    const educationFilter = filters.find((button) => button.textContent?.trim() === 'Education');

    expect(educationFilter).toBeTruthy();
    educationFilter?.click();
    fixture.detectChanges();

    expect(compiled.querySelectorAll('.project-card').length).toBe(2);
    expect(compiled.querySelector('.projects__count')?.textContent).toContain(
      'Showing 2 of 4 projects',
    );
  });

  it('should open and close a project case study', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const trigger = compiled.querySelector<HTMLButtonElement>('.project-card__preview-btn');

    expect(trigger).toBeTruthy();
    trigger?.click();
    fixture.detectChanges();

    const dialog = compiled.querySelector<HTMLDialogElement>('.project-dialog');
    expect(dialog?.hasAttribute('open')).toBe(true);
    expect(compiled.querySelector('#project-dialog-title')?.textContent).toContain(
      'E-commerce Management System',
    );

    compiled.querySelector<HTMLButtonElement>('.project-modal__close')?.click();
    fixture.detectChanges();

    expect(dialog?.hasAttribute('open')).toBe(false);
    expect(compiled.querySelector('#project-dialog-title')).toBeNull();
  });

  it('should show validation errors when the contact form is submitted empty', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    compiled.querySelector<HTMLButtonElement>('.contact-form__submit')?.click();
    fixture.detectChanges();

    expect(compiled.querySelectorAll('.contact-form .field__error').length).toBe(4);
    expect(compiled.querySelector('#contact-full-name')?.getAttribute('aria-invalid')).toBe('true');
    expect(compiled.querySelector('#contact-email')?.getAttribute('aria-invalid')).toBe('true');
    expect(compiled.querySelector('.contact-form__success')).toBeNull();
  });
});
