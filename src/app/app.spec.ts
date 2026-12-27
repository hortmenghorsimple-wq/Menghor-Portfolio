import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { App } from './app';
import { PROJECTS } from './data/projects';
import { Project } from './models/portfolio.models';

describe('App', () => {
  beforeEach(async () => {
    localStorage.removeItem('hortmenghor-lang');
    localStorage.removeItem('hortmenghor-theme');
    document.documentElement.removeAttribute('data-theme');
    document.documentElement.lang = 'en';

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

  it('should list GitHub, Telegram, and email contact channels without LinkedIn', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const channels = Array.from(compiled.querySelectorAll<HTMLAnchorElement>('.contact-channel')).map(
      (link) => ({
        href: link.getAttribute('href'),
        label: link.querySelector('small')?.textContent?.trim(),
      }),
    );

    expect(channels).toEqual([
      { href: 'https://github.com/hortmenghorsimple-wq', label: 'GitHub' },
      { href: 'https://t.me/hortmenghor', label: 'Telegram' },
      { href: 'mailto:hortmenghorsimple@gmail.com', label: 'Email' },
    ]);
    expect(compiled.textContent).not.toContain('LinkedIn');
  });

  it('should switch between dark and light themes and persist the choice', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const toggle = compiled.querySelector<HTMLButtonElement>('.theme-toggle');

    expect(document.documentElement.dataset['theme']).toBe('dark');
    expect(toggle?.getAttribute('aria-label')).toBe('Switch to light theme');

    toggle?.click();
    fixture.detectChanges();

    expect(document.documentElement.dataset['theme']).toBe('light');
    expect(localStorage.getItem('hortmenghor-theme')).toBe('light');
    expect(toggle?.getAttribute('aria-label')).toBe('Switch to dark theme');

    toggle?.click();
    fixture.detectChanges();

    expect(document.documentElement.dataset['theme']).toBe('dark');
    expect(localStorage.getItem('hortmenghor-theme')).toBe('dark');
  });

  it('should autoplay the romantic soundtrack on load and let the visitor pause it', async () => {
    const playSpy = vi
      .spyOn(HTMLMediaElement.prototype, 'play')
      .mockImplementation(function (this: HTMLMediaElement) {
        this.dispatchEvent(new Event('play'));
        return Promise.resolve();
      });
    const pauseSpy = vi
      .spyOn(HTMLMediaElement.prototype, 'pause')
      .mockImplementation(function (this: HTMLMediaElement) {
        this.dispatchEvent(new Event('pause'));
      });

    try {
      const fixture = TestBed.createComponent(App);
      fixture.detectChanges();
      await fixture.whenStable();
      const compiled = fixture.nativeElement as HTMLElement;
      const toggle = compiled.querySelector<HTMLButtonElement>('.music-toggle');
      const audio = document.querySelector<HTMLAudioElement>('audio[data-portfolio-music]');

      expect(playSpy).toHaveBeenCalledTimes(1);
      expect(audio?.getAttribute('src')).toBe('audio/romantic.mp3');
      expect(audio?.loop).toBe(true);
      expect(audio?.hidden).toBe(true);
      expect(audio?.volume).toBeCloseTo(0.62);
      expect(toggle?.getAttribute('aria-pressed')).toBe('true');
      expect(toggle?.getAttribute('aria-label')).toContain('Pause');
      expect(toggle?.classList.contains('is-playing')).toBe(true);
      expect(compiled.querySelectorAll('.music-bars span').length).toBe(3);

      toggle?.click();
      fixture.detectChanges();

      expect(pauseSpy).toHaveBeenCalledTimes(1);
      expect(toggle?.getAttribute('aria-pressed')).toBe('false');
      expect(toggle?.classList.contains('is-playing')).toBe(false);
      expect(compiled.querySelector('.music-bars')).toBeNull();
    } finally {
      TestBed.resetTestingModule();
      playSpy.mockRestore();
      pauseSpy.mockRestore();
    }
  });

  it('should start playback on the first interaction when autoplay is blocked', async () => {
    let allowPlay = false;
    const playSpy = vi
      .spyOn(HTMLMediaElement.prototype, 'play')
      .mockImplementation(function (this: HTMLMediaElement) {
        if (!allowPlay) {
          return Promise.reject(new DOMException('Autoplay is blocked', 'NotAllowedError'));
        }
        this.dispatchEvent(new Event('play'));
        return Promise.resolve();
      });

    try {
      const fixture = TestBed.createComponent(App);
      fixture.detectChanges();
      await fixture.whenStable();
      const compiled = fixture.nativeElement as HTMLElement;
      const toggle = compiled.querySelector<HTMLButtonElement>('.music-toggle');

      expect(playSpy).toHaveBeenCalledTimes(1);
      expect(document.querySelector('audio[data-portfolio-music]')).toBeTruthy();
      expect(toggle?.getAttribute('aria-pressed')).toBe('false');
      expect(compiled.querySelector('.music-bars')).toBeNull();

      allowPlay = true;
      document.body.dispatchEvent(new Event('pointerdown', { bubbles: true }));
      await Promise.resolve();
      await Promise.resolve();
      await fixture.whenStable();
      fixture.detectChanges();

      expect(playSpy).toHaveBeenCalledTimes(2);
      expect(toggle?.getAttribute('aria-pressed')).toBe('true');
      expect(compiled.querySelectorAll('.music-bars span').length).toBe(3);

      document.body.dispatchEvent(new Event('pointerdown', { bubbles: true }));
      await Promise.resolve();
      expect(playSpy).toHaveBeenCalledTimes(2);
    } finally {
      TestBed.resetTestingModule();
      playSpy.mockRestore();
    }
  });

  it('should play rather than pause when the music button is the first interaction', async () => {
    let allowPlay = false;
    const playSpy = vi
      .spyOn(HTMLMediaElement.prototype, 'play')
      .mockImplementation(function (this: HTMLMediaElement) {
        if (!allowPlay) {
          return Promise.reject(new DOMException('Autoplay is blocked', 'NotAllowedError'));
        }
        this.dispatchEvent(new Event('play'));
        return Promise.resolve();
      });
    const pauseSpy = vi
      .spyOn(HTMLMediaElement.prototype, 'pause')
      .mockImplementation(function (this: HTMLMediaElement) {
        this.dispatchEvent(new Event('pause'));
      });

    try {
      const fixture = TestBed.createComponent(App);
      fixture.detectChanges();
      await fixture.whenStable();
      const compiled = fixture.nativeElement as HTMLElement;
      const toggle = compiled.querySelector<HTMLButtonElement>('.music-toggle');

      expect(toggle?.getAttribute('aria-pressed')).toBe('false');

      allowPlay = true;
      toggle?.dispatchEvent(new Event('pointerdown', { bubbles: true }));
      toggle?.click();
      await Promise.resolve();
      await Promise.resolve();
      await fixture.whenStable();
      fixture.detectChanges();

      expect(playSpy).toHaveBeenCalledTimes(2);
      expect(pauseSpy).not.toHaveBeenCalled();
      expect(toggle?.getAttribute('aria-pressed')).toBe('true');
      expect(compiled.querySelectorAll('.music-bars span').length).toBe(3);

      document.body.dispatchEvent(new Event('pointerdown', { bubbles: true }));
      await Promise.resolve();
      expect(playSpy).toHaveBeenCalledTimes(2);
    } finally {
      TestBed.resetTestingModule();
      playSpy.mockRestore();
      pauseSpy.mockRestore();
    }
  });

  it('should switch between English and Khmer and translate the page', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const toggle = compiled.querySelector<HTMLButtonElement>('.lang-toggle');

    expect(document.documentElement.lang).toBe('en');
    expect(compiled.querySelector('.hero__title')?.textContent).toContain('Building');
    expect(compiled.querySelector('.project-card h3')?.textContent).toContain(
      'E-commerce Management System',
    );
    expect(toggle?.textContent).toContain('ខ្មែរ');

    toggle?.click();
    fixture.detectChanges();

    expect(document.documentElement.lang).toBe('km');
    expect(localStorage.getItem('hortmenghor-lang')).toBe('km');
    expect(compiled.querySelector('.hero__title')?.textContent).toContain('បង្កើត');
    expect(compiled.querySelector('.nav-link')?.textContent?.trim()).toBe('ទំព័រដើម');
    expect(compiled.querySelector('.project-card h3')?.textContent).toContain('ប្រព័ន្ធគ្រប់គ្រង');
    expect(compiled.querySelector('.projects__filter')?.textContent?.trim()).toBe('ទាំងអស់');
    expect(toggle?.textContent).toContain('EN');
    expect(compiled.querySelector('.music-toggle')?.getAttribute('aria-label')).toContain('ចាក់');

    toggle?.click();
    fixture.detectChanges();

    expect(document.documentElement.lang).toBe('en');
    expect(compiled.querySelector('.nav-link')?.textContent?.trim()).toBe('Home');
    expect(compiled.querySelector('.project-card h3')?.textContent).toContain(
      'E-commerce Management System',
    );
  });
});
