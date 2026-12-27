import { TimelineEntry } from '../models/portfolio.models';

/**
 * Editable learning journey. No employment history is invented here.
 * When you complete an internship, add an entry with type: 'Internship',
 * the real organization in the title, and the real dates in `period`.
 */
export const TIMELINE_ENTRIES: readonly TimelineEntry[] = [
  {
    id: 'first-spark',
    step: '01',
    period: '2023',
    type: 'Learning',
    title: 'The First Spark',
    description:
      'What began as curiosity about how web pages work quickly became daily practice — writing markup, shaping layouts with CSS, and bringing pages to life with JavaScript.',
    highlights: ['HTML, CSS & JavaScript foundations', 'First responsive landing pages'],
    icon: 'terminal',
    accent: 'blue',
  },
  {
    id: 'frontend-craft',
    step: '02',
    period: '2024',
    type: 'Learning',
    title: 'Frontend Craft',
    description:
      'I moved beyond static pages into component-driven development, learning how to structure larger interfaces with TypeScript and Angular while caring deeply about motion and accessibility.',
    highlights: [
      'TypeScript & Angular component architecture',
      'Accessible UI patterns and CSS animation',
    ],
    icon: 'layers',
    accent: 'violet',
  },
  {
    id: 'fullstack-thinking',
    step: '03',
    period: '2025',
    type: 'Learning',
    title: 'Thinking Full-Stack',
    description:
      'To understand the whole product, I explored the server side: PHP and Laravel fundamentals, REST API design, and relational data modeling with MySQL and SQLite.',
    highlights: ['PHP, Laravel & REST API fundamentals', 'MySQL and SQLite data modeling'],
    icon: 'server',
    accent: 'cyan',
  },
  {
    id: 'real-products',
    step: '04',
    period: '2025 — Now',
    type: 'Personal Project',
    title: 'From Ideas to Real Products',
    description:
      'I started turning everyday operational problems into complete management systems — designing the data, building the interface, and refining every flow from first click to final confirmation.',
    highlights: [
      'Four management system case studies',
      'Reusable components, clear UX, thoughtful responsive layouts',
    ],
    icon: 'rocket',
    accent: 'pink',
  },
  {
    id: 'next-chapter',
    step: '05',
    period: 'Next',
    type: 'Career Goal',
    title: 'Growing With Purpose',
    description:
      'My next chapter is about contributing inside a real product team — learning from experienced engineers, owning meaningful features, and growing into a well-rounded full-stack product engineer.',
    highlights: [
      'Internship or junior full-stack opportunity',
      'Ship thoughtful, reliable features end to end',
    ],
    icon: 'target',
    accent: 'blue',
  },
];
