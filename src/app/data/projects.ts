import { Project } from '../models/portfolio.models';

/**
 * Editable project showcase data.
 *
 * To make a project button open an external link — a Google Drive, Google Docs,
 * Google Sites, YouTube, or deployed demo link — paste the URL into
 * `projectUrl`. It opens in a new tab. You can optionally rename the button
 * with `linkLabel` (defaults to "View Project").
 *
 * Leave `projectUrl` empty to open the in-page case study preview instead.
 * Add `repoUrl` for a GitHub repository; otherwise the GitHub button falls
 * back to the profile GitHub URL.
 */
export const PROJECTS: readonly Project[] = [
  {
    id: 'ecommerce-management',
    number: '01',
    title: 'E-commerce Management System',
    category: 'E-Commerce',
    description:
      'A polished storefront and admin workspace for managing products, orders, and customer activity from one place.',
    longDescription:
      'Designed as a complete commerce command center, this project brings catalog management, order tracking, inventory visibility, and sales insight into a cohesive experience. The interface balances dense operational data with a clean, approachable visual hierarchy.',
    image: 'images/project-ecommerce.svg',
    imageAlt: 'Preview of the E-commerce Management System dashboard with sales metrics and product catalog',
    technologies: ['Angular', 'TypeScript', 'Laravel', 'MySQL', 'REST API'],
    features: [
      'Product catalog with category and stock management',
      'Order pipeline from pending to fulfilled',
      'Sales overview with clear performance snapshots',
      'Customer records and purchase history views',
      'Responsive admin layout built with reusable components',
    ],
    accent: 'violet',
    projectUrl: '',
  },
  {
    id: 'hotel-management',
    number: '02',
    title: 'Hotel Management System',
    category: 'Management',
    description:
      'A reservation-to-checkout command center for rooms, guests, bookings, and daily operations.',
    longDescription:
      'Built around the rhythm of a real front desk, this system keeps room availability, guest details, check-ins, and billing within quick reach. Status-driven views make it easy to understand what needs attention at a glance.',
    image: 'images/project-hotel.svg',
    imageAlt: 'Preview of the Hotel Management System with occupancy overview and reservation calendar',
    technologies: ['Angular', 'TypeScript', 'PHP', 'MySQL'],
    features: [
      'Visual room availability and occupancy overview',
      'Reservation timeline with check-in and check-out flow',
      'Guest profiles with stay preferences and history',
      'Invoice-ready billing summaries',
      'Role-focused dashboard cards and status indicators',
    ],
    accent: 'cyan',
    projectUrl: '',
  },
  {
    id: 'library-management',
    number: '03',
    title: 'Library Management System',
    category: 'Education',
    description:
      'A calm, searchable library workspace for cataloging books, tracking members, and managing lending.',
    longDescription:
      'This project turns everyday library operations into a focused digital workflow. Books, members, loans, and returns are connected through fast search and clear status cues, making the system comfortable for both librarians and readers.',
    image: 'images/project-library.svg',
    imageAlt: 'Preview of the Library Management System showing the book catalog and lending activity',
    technologies: ['Angular', 'TypeScript', 'Laravel', 'SQLite'],
    features: [
      'Searchable catalog with authors, genres, and availability',
      'Member directory with borrowing history',
      'Issue and return workflow with due-date tracking',
      'Fine and overdue status summaries',
      'Clean, distraction-free reading and admin layouts',
    ],
    accent: 'blue',
    projectUrl: '',
  },
  {
    id: 'school-management',
    number: '04',
    title: 'School Management System',
    category: 'Education',
    description:
      'An organized academic hub for students, classes, attendance, and results — designed for clarity at every level.',
    longDescription:
      'Created to simplify the many moving parts of a school day, this platform connects student records, class schedules, attendance, and academic results. Dashboards surface the right information for administrators, teachers, and students without overwhelming them.',
    image: 'images/project-school.svg',
    imageAlt: 'Preview of the School Management System with student analytics, classes, and attendance',
    technologies: ['Angular', 'TypeScript', 'PHP', 'MySQL', 'REST API'],
    features: [
      'Student and teacher record management',
      'Class schedules and subject organization',
      'Daily attendance capture with visual summaries',
      'Results and grade overview by class or student',
      'Announcement and academic calendar modules',
    ],
    accent: 'pink',
    projectUrl: '',
  },
];
