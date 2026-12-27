import { Localized, LocalizedList, LocalizedText } from '../i18n/localized';

export type Accent = 'blue' | 'violet' | 'cyan' | 'pink';

export type IconName =
  | 'arrow-right'
  | 'arrow-up-right'
  | 'arrow-up'
  | 'arrow-down'
  | 'download'
  | 'menu'
  | 'close'
  | 'code'
  | 'layers'
  | 'server'
  | 'database'
  | 'wrench'
  | 'layout'
  | 'shopping-bag'
  | 'smartphone'
  | 'monitor'
  | 'sparkles'
  | 'mail'
  | 'github'
  | 'telegram'
  | 'check'
  | 'copy'
  | 'send'
  | 'map-pin'
  | 'globe'
  | 'briefcase'
  | 'graduation'
  | 'book-open'
  | 'building'
  | 'terminal'
  | 'rocket'
  | 'target'
  | 'heart'
  | 'zap'
  | 'star'
  | 'external-link'
  | 'message'
  | 'user'
  | 'clock'
  | 'mouse'
  | 'sun'
  | 'moon'
  | 'music';

export interface NavItem {
  readonly id: string;
  readonly label: LocalizedText;
}

export interface SocialLink {
  readonly label: LocalizedText;
  readonly handle: string;
  readonly url: string;
  readonly icon: IconName;
}

export interface Stat {
  readonly value: number;
  readonly suffix: string;
  readonly label: LocalizedText;
}

export interface AboutContent {
  readonly lead: LocalizedText;
  readonly story: LocalizedText;
  readonly passion: LocalizedText;
  readonly goal: LocalizedText;
  readonly image: string;
  readonly imageAlt: LocalizedText;
  readonly highlights: LocalizedList;
}

export interface Profile {
  readonly name: string;
  readonly firstName: string;
  readonly initials: string;
  readonly brand: string;
  readonly role: LocalizedText;
  readonly roles: LocalizedList;
  readonly availability: LocalizedText;
  readonly email: string;
  readonly location: LocalizedText;
  readonly resumeUrl: string;
  readonly resumeFileName: string;
  readonly heroSubtitle: LocalizedText;
  readonly about: AboutContent;
  readonly stats: readonly Stat[];
  readonly socials: readonly SocialLink[];
}

export interface Skill {
  readonly name: string;
  readonly mark: string;
  readonly note: LocalizedText;
  readonly tone: Accent;
}

export interface SkillCategory {
  readonly id: string;
  readonly title: LocalizedText;
  readonly subtitle: LocalizedText;
  readonly icon: IconName;
  readonly accent: Accent;
  readonly skills: readonly Skill[];
}

export interface Project {
  readonly id: string;
  readonly number: string;
  readonly title: LocalizedText;
  readonly category: LocalizedText;
  readonly description: LocalizedText;
  readonly longDescription: LocalizedText;
  readonly image: string;
  readonly imageAlt: LocalizedText;
  readonly technologies: readonly string[];
  readonly features: LocalizedList;
  readonly accent: Accent;
  /**
   * External project link — paste any URL such as a Google Drive, Google Docs,
   * Google Sites, YouTube, or deployed demo link. Leave empty to open the
   * in-page case study preview instead.
   */
  readonly projectUrl?: string;
  /** Optional label for the project link button. Defaults to "View Project". */
  readonly linkLabel?: Localized;
  /** Leave empty to link the GitHub button to the profile GitHub URL. */
  readonly repoUrl?: string;
}

export type TimelineType =
  | 'Learning'
  | 'Personal Project'
  | 'Achievement'
  | 'Career Goal'
  | 'Internship';

export interface TimelineEntry {
  readonly id: string;
  readonly step: string;
  readonly period: LocalizedText;
  readonly type: TimelineType;
  readonly title: LocalizedText;
  readonly description: LocalizedText;
  readonly highlights: LocalizedList;
  readonly icon: IconName;
  readonly accent: Accent;
}

export interface Service {
  readonly id: string;
  readonly number: string;
  readonly title: LocalizedText;
  readonly description: LocalizedText;
  readonly icon: IconName;
  readonly accent: Accent;
  readonly features: LocalizedList;
}
