import { NavItem, Profile } from '../models/portfolio.models';

export const NAV_ITEMS: readonly NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

/**
 * Editable profile — update the email, handles, links, statistics, and CV
 * with your real details. Social URLs intentionally point to the platform
 * home pages until real accounts are connected.
 */
export const PROFILE: Profile = {
  name: 'HortMenghor',
  firstName: 'HortMenghor',
  initials: 'HM',
  brand: 'hortmenghor.dev',
  role: 'Full-Stack Developer',
  roles: ['Full-Stack Developer', 'Angular Engineer', 'UI Craftsman', 'Problem Solver'],
  availability: 'Available for internships & freelance',
  email: 'hello@hortmenghor.dev',
  location: 'Remote · Worldwide',
  resumeUrl: 'cv/hortmenghor-cv.pdf',
  resumeFileName: 'HortMenghor-CV.pdf',
  heroSubtitle:
    'Full-Stack Developer passionate about creating modern, scalable, and beautiful web applications.',
  about: {
    lead: "I'm HortMenghor, a full-stack developer who turns complex ideas into clear, fast, and memorable digital products.",
    story:
      'My coding journey started with a simple question: how do websites actually work? One HTML page became late-night CSS experiments, then JavaScript, TypeScript, and Angular. Every project since has been a chance to learn something new and build with more care than the last.',
    passion:
      'I love the space where engineering meets design — architecting reliable systems, obsessing over the small interaction details, and making interfaces feel effortless on every screen.',
    goal:
      "I'm growing toward a full-stack product engineer role where I can ship meaningful features end to end, learn from experienced teams, and contribute to products people genuinely enjoy using.",
    image: 'images/profile.jpg',
    imageAlt: 'Portrait of HortMenghor, Full-Stack Developer',
    highlights: [
      'Component-driven architecture',
      'Responsive, accessible interfaces',
      'Clean, maintainable TypeScript',
    ],
  },
  stats: [
    { value: 12, suffix: '+', label: 'Projects built' },
    { value: 3, suffix: '+', label: 'Years coding' },
    { value: 13, suffix: '', label: 'Core technologies' },
    { value: 4, suffix: '', label: 'Case studies' },
  ],
  socials: [
    {
      label: 'GitHub',
      handle: 'github.com',
      url: 'https://github.com/',
      icon: 'github',
    },
    {
      label: 'LinkedIn',
      handle: 'linkedin.com',
      url: 'https://www.linkedin.com/',
      icon: 'linkedin',
    },
    {
      label: 'Telegram',
      handle: 't.me',
      url: 'https://t.me/',
      icon: 'telegram',
    },
    {
      label: 'Email',
      handle: 'hello@hortmenghor.dev',
      url: 'mailto:hello@hortmenghor.dev',
      icon: 'mail',
    },
  ],
};
