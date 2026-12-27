import { Injectable, computed, signal } from '@angular/core';
import { DARK_THEME_COLOR, LIGHT_THEME_COLOR, THEME_STORAGE_KEY } from '../utils/preferences';

export type Theme = 'dark' | 'light';

function readStoredTheme(): Theme | null {
  try {
    if (typeof localStorage === 'undefined') {
      return null;
    }
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    return stored === 'dark' || stored === 'light' ? stored : null;
  } catch {
    return null;
  }
}

/**
 * Dark / light theme state with localStorage persistence.
 * Applies `data-theme` to <html>, which drives the CSS variable tokens.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly currentTheme = signal<Theme>('dark');

  readonly theme = this.currentTheme.asReadonly();
  readonly isLight = computed(() => this.currentTheme() === 'light');

  constructor() {
    this.apply(readStoredTheme() ?? 'dark', false);
  }

  setTheme(theme: Theme): void {
    if (this.currentTheme() !== theme) {
      this.apply(theme, true);
    }
  }

  toggle(): void {
    this.setTheme(this.currentTheme() === 'dark' ? 'light' : 'dark');
  }

  private apply(theme: Theme, persist: boolean): void {
    this.currentTheme.set(theme);

    if (typeof document === 'undefined') {
      return;
    }

    const root = document.documentElement;
    root.dataset['theme'] = theme;
    root.style.colorScheme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'light' ? LIGHT_THEME_COLOR : DARK_THEME_COLOR);

    if (persist) {
      try {
        localStorage.setItem(THEME_STORAGE_KEY, theme);
      } catch {
        // Storage can be unavailable in private or sandboxed contexts.
      }
    }
  }
}
