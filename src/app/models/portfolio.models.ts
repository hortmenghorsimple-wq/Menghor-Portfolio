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
  | 'linkedin'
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
  | 'mouse';

export interface NavItem {
  readonly id: string;
  readonly label: string;
}

export interface SocialLink {
  readonly label: string;
  readonly handle: string;
  readonly url: string;
  readonly icon: IconName;
}

export interface Stat {
  readonly value: number;
  readonly suffix: string;
  readonly label: string;
}

export interface AboutContent {
  readonly lead: string;
  readonly story: string;
  readonly passion: string;
  readonly goal: string;
  readonly image: string;
  readonly imageAlt: string;
  readonly highlights: readonly string[];
}

export interface Profile {
  readonly name: string;
  readonly firstName: string;
  readonly initials: string;
  readonly brand: string;
  readonly role: string;
  readonly roles: readonly string[];
  readonly availability: string;
  readonly email: string;
  readonly location: string;
  readonly resumeUrl: string;
  readonly resumeFileName: string;
  readonly heroSubtitle: string;
  readonly about: AboutContent;
  readonly stats: readonly Stat[];
  readonly socials: readonly SocialLink[];
}

export interface Skill {
  readonly name: string;
  readonly mark: string;
  readonly note: string;
  readonly tone: Accent;
}

export interface SkillCategory {
  readonly id: string;
  readonly title: string;
  readonly subtitle: string;
  readonly icon: IconName;
  readonly accent: Accent;
  readonly skills: readonly Skill[];
}

export interface Project {
  readonly id: string;
  readonly number: string;
  readonly title: string;
  readonly category: string;
  readonly description: string;
  readonly longDescription: string;
  readonly image: string;
  readonly imageAlt: string;
  readonly technologies: readonly string[];
  readonly features: readonly string[];
  readonly accent: Accent;
  /**
   * External project link — paste any URL such as a Google Drive, Google Docs,
   * Google Sites, YouTube, or deployed demo link. Leave empty to open the
   * in-page case study preview instead.
   */
  readonly projectUrl?: string;
  /** Optional label for the project link button. Defaults to "View Project". */
  readonly linkLabel?: string;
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
  readonly period: string;
  readonly type: TimelineType;
  readonly title: string;
  readonly description: string;
  readonly highlights: readonly string[];
  readonly icon: IconName;
  readonly accent: Accent;
}

export interface Service {
  readonly id: string;
  readonly number: string;
  readonly title: string;
  readonly description: string;
  readonly icon: IconName;
  readonly accent: Accent;
  readonly features: readonly string[];
}
