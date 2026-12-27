/**
 * Localization primitives shared by editable data files, models, and services.
 * Every translatable value carries both English and Khmer text.
 */
export type Lang = 'en' | 'km';

export interface LocalizedText {
  readonly en: string;
  readonly km: string;
}

export interface LocalizedList {
  readonly en: readonly string[];
  readonly km: readonly string[];
}

export type Localized = LocalizedText | string;

/** Shorthand used in the editable data files: L('English text', 'អក្សរខ្មែរ'). */
export const L = (en: string, km: string): LocalizedText => ({ en, km });

/** Shorthand for translatable string lists. */
export const LL = (en: readonly string[], km: readonly string[]): LocalizedList => ({ en, km });
