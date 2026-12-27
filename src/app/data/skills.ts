import { SkillCategory } from '../models/portfolio.models';

/** Editable skills data. Notes describe focus, never arbitrary percentages. */
export const SKILL_CATEGORIES: readonly SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Expressive, responsive interfaces built on solid web fundamentals.',
    icon: 'layout',
    accent: 'blue',
    skills: [
      { name: 'HTML', mark: '</>', note: 'Semantic, accessible structure', tone: 'pink' },
      { name: 'CSS', mark: '#', note: 'Modern layouts & animation', tone: 'blue' },
      { name: 'JavaScript', mark: 'JS', note: 'Interactive, dynamic behavior', tone: 'cyan' },
      { name: 'TypeScript', mark: 'TS', note: 'Typed, scalable codebases', tone: 'blue' },
      { name: 'Angular', mark: 'Ng', note: 'SPA architecture & signals', tone: 'violet' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Knowledge',
    subtitle: 'Server-side thinking for dependable, data-driven applications.',
    icon: 'server',
    accent: 'violet',
    skills: [
      { name: 'PHP', mark: 'PHP', note: 'Server-side application logic', tone: 'violet' },
      { name: 'Laravel', mark: 'Lv', note: 'Clean APIs & structured backends', tone: 'pink' },
      { name: 'REST API', mark: 'API', note: 'Resource design & integration', tone: 'cyan' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    subtitle: 'Organized data models and queries that keep products consistent.',
    icon: 'database',
    accent: 'cyan',
    skills: [
      { name: 'MySQL', mark: 'SQL', note: 'Relational schemas & queries', tone: 'cyan' },
      { name: 'SQLite', mark: 'SQ', note: 'Lightweight local persistence', tone: 'blue' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    subtitle: 'A calm, repeatable workflow from first commit to final polish.',
    icon: 'wrench',
    accent: 'pink',
    skills: [
      { name: 'Git', mark: 'Git', note: 'Version control & branching', tone: 'pink' },
      { name: 'GitHub', mark: 'GH', note: 'Collaboration & code review', tone: 'violet' },
      { name: 'VS Code', mark: 'VS', note: 'Fast, focused development', tone: 'blue' },
    ],
  },
];
