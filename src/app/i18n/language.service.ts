import { Injectable, computed, signal } from '@angular/core';
import { Lang, Localized, LocalizedList } from '../i18n/localized';
import type { TimelineType } from '../models/portfolio.models';
import { UI, UiKey } from '../i18n/translations';
import { DARK_THEME_COLOR, LANG_STORAGE_KEY, LIGHT_THEME_COLOR } from '../utils/preferences';

function readStoredLang(): Lang | null {
  try {
    if (typeof localStorage === 'undefined') {
      return null;
    }
    const stored = localStorage.getItem(LANG_STORAGE_KEY);
    return stored === 'en' || stored === 'km' ? stored : null;
  } catch {
    return null;
  }
}

/**
 * English / Khmer language state with localStorage persistence.
 * Components read the `lang` signal through `t()`, `tr()`, and `list()`,
 * so templates update automatically when the language changes.
 */
@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly currentLang = signal<Lang>('en');

  readonly lang = this.currentLang.asReadonly();
  readonly isKhmer = computed(() => this.currentLang() === 'km');

  constructor() {
    this.apply(readStoredLang() ?? 'en', false);
  }

  setLanguage(lang: Lang): void {
    this.apply(lang, true);
  }

  toggle(): void {
    this.setLanguage(this.currentLang() === 'en' ? 'km' : 'en');
  }

  /** Translate an editable localized value (or pass through a plain string). */
  tr(value: Localized | null | undefined): string {
    if (value === null || value === undefined) {
      return '';
    }
    if (typeof value === 'string') {
      return value;
    }
    return value[this.currentLang()] ?? value.en;
  }

  /** Resolve a localized string list to the active language. */
  list(value: LocalizedList): readonly string[] {
    return value[this.currentLang()] ?? value.en;
  }

  /** Look up a UI translation key. */
  t(key: UiKey): string {
    return UI[this.currentLang()][key] ?? UI.en[key];
  }

  /** Look up a UI translation key and fill `{placeholder}` tokens. */
  format(key: UiKey, params: Record<string, string | number>): string {
    let text = this.t(key);
    for (const [name, value] of Object.entries(params)) {
      text = text.split(`{${name}}`).join(String(value));
    }
    return text;
  }

  /** Translate the timeline entry type labels. */
  timelineType(type: TimelineType): string {
    switch (type) {
      case 'Learning':
        return this.t('timeline.learning');
      case 'Personal Project':
        return this.t('timeline.personalProject');
      case 'Achievement':
        return this.t('timeline.achievement');
      case 'Career Goal':
        return this.t('timeline.careerGoal');
      case 'Internship':
        return this.t('timeline.internship');
    }
  }

  private apply(lang: Lang, persist: boolean): void {
    this.currentLang.set(lang);

    if (typeof document === 'undefined') {
      return;
    }

    document.documentElement.lang = lang;
    document.title = this.t('meta.title');
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', document.documentElement.dataset['theme'] === 'light' ? LIGHT_THEME_COLOR : DARK_THEME_COLOR);

    if (persist) {
      try {
        localStorage.setItem(LANG_STORAGE_KEY, lang);
      } catch {
        // Storage can be unavailable in private or sandboxed contexts.
      }
    }
  }
}
