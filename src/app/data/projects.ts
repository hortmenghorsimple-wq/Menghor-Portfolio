import { L, LL } from '../i18n/localized';
import { Project } from '../models/portfolio.models';

/**
 * Editable project showcase data. Text values use L(English, Khmer) and
 * LL([English list], [Khmer list]).
 *
 * To make a project button open an external link — a Google Drive, Google Docs,
 * Google Sites, YouTube, or deployed demo link — paste the URL into
 * `projectUrl`. It opens in a new tab. You can optionally rename the button
 * with `linkLabel` (a plain string or L('English', 'Khmer')).
 *
 * Leave `projectUrl` empty to open the in-page case study preview instead.
 * Add `repoUrl` for a GitHub repository; otherwise the GitHub button falls
 * back to the profile GitHub URL.
 */
export const PROJECTS: readonly Project[] = [
  {
    id: 'ecommerce-management',
    number: '01',
    title: L('E-commerce Management System', 'ប្រព័ន្ធគ្រប់គ្រងពាណិជ្ជកម្មអេឡិចត្រូនិក'),
    category: L('E-Commerce', 'ពាណិជ្ជកម្មអេឡិចត្រូនិក'),
    description: L(
      'A polished storefront and admin workspace for managing products, orders, and customer activity from one place.',
      'ហាងអនឡាញ និងកន្លែងគ្រប់គ្រងដ៏ប្រណិត សម្រាប់គ្រប់គ្រងផលិតផល ការបញ្ជាទិញ និងសកម្មភាពអតិថិជនពីកន្លែងតែមួយ។',
    ),
    longDescription: L(
      'Designed as a complete commerce command center, this project brings catalog management, order tracking, inventory visibility, and sales insight into a cohesive experience. The interface balances dense operational data with a clean, approachable visual hierarchy.',
      'គម្រោងនេះត្រូវបានរចនាជាមជ្ឈមណ្ឌលគ្រប់គ្រងពាណិជ្ជកម្មពេញលេញ ដោយភ្ជាប់ការគ្រប់គ្រងកាតាឡុក ការតាមដានការបញ្ជាទិញ ភាពអាចមើលឃើញស្តុក និងការយល់ដឹងអំពីការលក់ទៅជាបទពិសោធន៍តែមួយ។ ចំណុចប្រទាក់រួមបញ្ចូលទិន្នន័យប្រតិបត្តិការស្មុគស្មាញ ជាមួយឋានានុក្រមដែលស្អាត និងងាយស្រួលមើល។',
    ),
    image: 'images/project-ecommerce.svg',
    imageAlt: L(
      'Preview of the E-commerce Management System dashboard with sales metrics and product catalog',
      'មើលជាមុននៃផ្ទាំងគ្រប់គ្រងប្រព័ន្ធគ្រប់គ្រងពាណិជ្ជកម្មអេឡិចត្រូនិក ជាមួយស្ថិតិលក់ និងកាតាឡុកផលិតផល',
    ),
    technologies: ['Angular', 'TypeScript', 'Laravel', 'MySQL', 'REST API'],
    features: LL(
      [
        'Product catalog with category and stock management',
        'Order pipeline from pending to fulfilled',
        'Sales overview with clear performance snapshots',
        'Customer records and purchase history views',
        'Responsive admin layout built with reusable components',
      ],
      [
        'កាតាឡុកផលិតផល ជាមួយការគ្រប់គ្រងប្រភេទ និងស្តុក',
        'លំហូរការបញ្ជាទិញ ចាប់ពីរង់ចាំរហូតដល់បានបញ្ចប់',
        'ទិដ្ឋភាពទូទៅនៃការលក់ ជាមួយរូបភាពសង្ខេបនៃលទ្ធផលច្បាស់លាស់',
        'កំណត់ត្រាអតិថិជន និងទិដ្ឋភាពប្រវត្តិការទិញ',
        'ប្លង់គ្រប់គ្រងឆ្លើយតប ដែលសាងសង់ដោយ Component អាចប្រើឡើងវិញបាន',
      ],
    ),
    accent: 'violet',
    projectUrl: '',
  },
  {
    id: 'hotel-management',
    number: '02',
    title: L('Hotel Management System', 'ប្រព័ន្ធគ្រប់គ្រងសណ្ឋាគារ'),
    category: L('Management', 'ការគ្រប់គ្រង'),
    description: L(
      'A reservation-to-checkout command center for rooms, guests, bookings, and daily operations.',
      'មជ្ឈមណ្ឌលគ្រប់គ្រងចាប់ពីការកក់រហូតដល់ការចេញ សម្រាប់បន្ទប់ ភ្ញៀវ ការកក់ និងប្រតិបត្តិការប្រចាំថ្ងៃ។',
    ),
    longDescription: L(
      'Built around the rhythm of a real front desk, this system keeps room availability, guest details, check-ins, and billing within quick reach. Status-driven views make it easy to understand what needs attention at a glance.',
      'ប្រព័ន្ធនេះត្រូវបានបង្កើតឡើងជុំវិញចង្វាក់ការងារពិតរបស់តុទទួលភ្ញៀវ ដោយរក្សាភាពអាចប្រើបានរបស់បន្ទប់ ព័ត៌មានភ្ញៀវ ការចូលស្នាក់នៅ និងវិក្កយបត្រឱ្យនៅជិតដៃ។ ទិដ្ឋភាពផ្អែកលើស្ថានភាពជួយឱ្យយល់បានយ៉ាងឆាប់រហ័សថាតើអ្វីដែលត្រូវការយកចិត្តទុកដាក់។',
    ),
    image: 'images/project-hotel.svg',
    imageAlt: L(
      'Preview of the Hotel Management System with occupancy overview and reservation calendar',
      'មើលជាមុននៃប្រព័ន្ធគ្រប់គ្រងសណ្ឋាគារ ជាមួយទិដ្ឋភាពទូទៅនៃការស្នាក់នៅ និងប្រតិទិនការកក់',
    ),
    technologies: ['Angular', 'TypeScript', 'PHP', 'MySQL'],
    features: LL(
      [
        'Visual room availability and occupancy overview',
        'Reservation timeline with check-in and check-out flow',
        'Guest profiles with stay preferences and history',
        'Invoice-ready billing summaries',
        'Role-focused dashboard cards and status indicators',
      ],
      [
        'ទិដ្ឋភាពអាចមើលឃើញភាពទំនេរបន្ទប់ និងការស្នាក់នៅ',
        'បន្ទាត់ពេលវេលាការកក់ ជាមួយលំហូរចូល និងចេញ',
        'ប្រវត្តិរូបភ្ញៀវ ជាមួយចំណង់ចំណូលចិត្ត និងប្រវត្តិនៃការស្នាក់នៅ',
        'សេចក្តីសង្ខេបវិក្កយបត្ររួចរាល់សម្រាប់ការចេញវិក្កយបត្រ',
        'កាតផ្ទាំងគ្រប់គ្រងតាមតួនាទី និងសូចនាករស្ថានភាព',
      ],
    ),
    accent: 'cyan',
    projectUrl: '',
  },
  {
    id: 'library-management',
    number: '03',
    title: L('Library Management System', 'ប្រព័ន្ធគ្រប់គ្រងបណ្ណាល័យ'),
    category: L('Education', 'អប់រំ'),
    description: L(
      'A calm, searchable library workspace for cataloging books, tracking members, and managing lending.',
      'កន្លែងការងារបណ្ណាល័យដ៏ស្ងប់ស្ងាត់ និងងាយស្រួលស្វែងរក សម្រាប់ចុះបញ្ជីសៀវភៅ តាមដានសមាជិក និងគ្រប់គ្រងការខ្ចី។',
    ),
    longDescription: L(
      'This project turns everyday library operations into a focused digital workflow. Books, members, loans, and returns are connected through fast search and clear status cues, making the system comfortable for both librarians and readers.',
      'គម្រោងនេះបង្វែរប្រតិបត្តិការបណ្ណាល័យប្រចាំថ្ងៃទៅជាលំហូរការងារឌីជីថលដ៏ផ្តោតអារម្មណ៍។ សៀវភៅ សមាជិក ការខ្ចី និងការត្រឡប់ត្រូវបានភ្ជាប់តាមរយៈការស្វែងរករហ័ស និងសូចនាករស្ថានភាពច្បាស់លាស់ ដែលធ្វើឱ្យប្រព័ន្ធនេះងាយស្រួលសម្រាប់ទាំងបណ្ណារក្ស និងអ្នកអាន។',
    ),
    image: 'images/project-library.svg',
    imageAlt: L(
      'Preview of the Library Management System showing the book catalog and lending activity',
      'មើលជាមុននៃប្រព័ន្ធគ្រប់គ្រងបណ្ណាល័យ បង្ហាញកាតាឡុកសៀវភៅ និងសកម្មភាពខ្ចី',
    ),
    technologies: ['Angular', 'TypeScript', 'Laravel', 'SQLite'],
    features: LL(
      [
        'Searchable catalog with authors, genres, and availability',
        'Member directory with borrowing history',
        'Issue and return workflow with due-date tracking',
        'Fine and overdue status summaries',
        'Clean, distraction-free reading and admin layouts',
      ],
      [
        'កាតាឡុកអាចស្វែងរកបាន ជាមួយអ្នកនិពន្ធ ប្រភេទ និងភាពទំនេរ',
        'បញ្ជីសមាជិក ជាមួយប្រវត្តិនៃការខ្ចី',
        'លំហូរការខ្ចី និងការត្រឡប់ ជាមួយការតាមដានកាលកំណត់',
        'សេចក្តីសង្ខេបពីការពិន័យ និងស្ថានភាពហួសកំណត់',
        'ប្លង់អាន និងប្លង់គ្រប់គ្រងដ៏ស្អាត គ្មានអ្វីរំខាន',
      ],
    ),
    accent: 'blue',
    projectUrl: '',
  },
  {
    id: 'school-management',
    number: '04',
    title: L('School Management System', 'ប្រព័ន្ធគ្រប់គ្រងសាលារៀន'),
    category: L('Education', 'អប់រំ'),
    description: L(
      'An organized academic hub for students, classes, attendance, and results — designed for clarity at every level.',
      'មជ្ឈមណ្ឌលសិក្សាដែលមានរបៀបរៀបរយ សម្រាប់សិស្ស ថ្នាក់រៀន វត្តមាន និងលទ្ធផល — រចនាឡើងដើម្បីភាពច្បាស់លាស់គ្រប់កម្រិត។',
    ),
    longDescription: L(
      'Created to simplify the many moving parts of a school day, this platform connects student records, class schedules, attendance, and academic results. Dashboards surface the right information for administrators, teachers, and students without overwhelming them.',
      'បង្កើតឡើងដើម្បីសម្រួលផ្នែកផ្សេងៗនៃថ្ងៃសិក្សា វេទិកានេះភ្ជាប់កំណត់ត្រាសិស្ស កាលវិភាគថ្នាក់រៀន វត្តមាន និងលទ្ធផលសិក្សា។ ផ្ទាំងគ្រប់គ្រងបង្ហាញព័ត៌មានត្រឹមត្រូវសម្រាប់អ្នកគ្រប់គ្រង គ្រូបង្រៀន និងសិស្ស ដោយមិនធ្វើឱ្យពួកគេមានអារម្មណ៍ច្របូកច្របល់។',
    ),
    image: 'images/project-school.svg',
    imageAlt: L(
      'Preview of the School Management System with student analytics, classes, and attendance',
      'មើលជាមុននៃប្រព័ន្ធគ្រប់គ្រងសាលារៀន ជាមួយការវិភាគសិស្ស ថ្នាក់រៀន និងវត្តមាន',
    ),
    technologies: ['Angular', 'TypeScript', 'PHP', 'MySQL', 'REST API'],
    features: LL(
      [
        'Student and teacher record management',
        'Class schedules and subject organization',
        'Daily attendance capture with visual summaries',
        'Results and grade overview by class or student',
        'Announcement and academic calendar modules',
      ],
      [
        'ការគ្រប់គ្រងកំណត់ត្រាសិស្ស និងគ្រូបង្រៀន',
        'កាលវិភាគថ្នាក់រៀន និងការរៀបចំមុខវិជ្ជា',
        'ការកត់ត្រាវត្តមានប្រចាំថ្ងៃ ជាមួយសេចក្តីសង្ខេបជារូបភាព',
        'ទិដ្ឋភាពទូទៅលទ្ធផល និងពិន្ទុតាមថ្នាក់ ឬតាមសិស្ស',
        'ម៉ូឌុលសេចក្តីជូនដំណឹង និងប្រតិទិនសិក្សា',
      ],
    ),
    accent: 'pink',
    projectUrl: '',
  },
];
