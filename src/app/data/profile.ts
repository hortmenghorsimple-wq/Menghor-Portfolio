import { L, LL } from '../i18n/localized';
import { NavItem, Profile } from '../models/portfolio.models';

export const NAV_ITEMS: readonly NavItem[] = [
  { id: 'home', label: L('Home', 'ទំព័រដើម') },
  { id: 'about', label: L('About', 'អំពីខ្ញុំ') },
  { id: 'skills', label: L('Skills', 'ជំនាញ') },
  { id: 'projects', label: L('Projects', 'គម្រោង') },
  { id: 'experience', label: L('Experience', 'បទពិសោធន៍') },
  { id: 'contact', label: L('Contact', 'ទំនាក់ទំនង') },
];

/**
 * Editable profile — update the email, handles, links, statistics, and CV
 * whenever your contact details change. Every text value uses L(English, Khmer).
 */
export const PROFILE: Profile = {
  name: 'HortMenghor',
  firstName: 'HortMenghor',
  initials: 'HM',
  brand: 'hortmenghor.dev',
  role: L('Full-Stack Developer', 'អ្នកអភិវឌ្ឍន៍ Full-Stack'),
  roles: LL(
    ['Full-Stack Developer', 'Angular Engineer', 'UI Craftsman', 'Problem Solver'],
    ['អ្នកអភិវឌ្ឍន៍ Full-Stack', 'វិស្វករ Angular', 'អ្នករចនា UI', 'អ្នកដោះស្រាយបញ្ហា'],
  ),
  availability: L(
    'Available for internships & freelance',
    'អាចទទួលការងារកម្មសិក្សា និងការងារឯករាជ្យ',
  ),
  email: 'hortmenghorsimple@gmail.com',
  location: L('Remote · Worldwide', 'ពីចម្ងាយ · ទូទាំងពិភពលោក'),
  resumeUrl: 'cv/hortmenghor-cv.pdf',
  resumeFileName: 'HortMenghor-CV.pdf',
  heroSubtitle: L(
    'Full-Stack Developer passionate about creating modern, scalable, and beautiful web applications.',
    'អ្នកអភិវឌ្ឍន៍ Full-Stack ដែលមានចំណង់ចំណូលចិត្តក្នុងការបង្កើតកម្មវិធីគេហទំព័រទំនើប អាចពង្រីកបាន និងស្រស់ស្អាត។',
  ),
  about: {
    lead: L(
      "I'm HortMenghor, a full-stack developer who turns complex ideas into clear, fast, and memorable digital products.",
      'ខ្ញុំឈ្មោះ HortMenghor ជាអ្នកអភិវឌ្ឍន៍ Full-Stack ដែលបង្វែរគំនិតស្មុគស្មាញទៅជាផលិតផលឌីជីថលដែលច្បាស់លាស់ លឿន និងគួរចងចាំ។',
    ),
    story: L(
      'My coding journey started with a simple question: how do websites actually work? One HTML page became late-night CSS experiments, then JavaScript, TypeScript, and Angular. Every project since has been a chance to learn something new and build with more care than the last.',
      'ដំណើរផ្លូវសរសេរកូដរបស់ខ្ញុំចាប់ផ្តើមពីសំណួរសាមញ្ញមួយ៖ តើគេហទំព័រដំណើរការយ៉ាងដូចម្តេច? ទំព័រ HTML មួយបានក្លាយជាការពិសោធន៍ CSS ពេលយប់ បន្ទាប់មក JavaScript TypeScript និង Angular។ រាល់គម្រោងចាប់ពីពេលនោះមក គឺជាឱកាសដើម្បីរៀនអ្វីថ្មី និងបង្កើតដោយការយកចិត្តទុកដាក់ជាងមុន។',
    ),
    passion: L(
      'I love the space where engineering meets design — architecting reliable systems, obsessing over the small interaction details, and making interfaces feel effortless on every screen.',
      'ខ្ញុំស្រឡាញ់ចន្លោះដែលវិស្វកម្មជួបនឹងការរចនា — ការរៀបចំប្រព័ន្ធដែលអាចទុកចិត្តបាន ការយកចិត្តទុកដាក់លើព័ត៌មានលម្អិតនៃអន្តរកម្មតូចៗ និងការធ្វើឱ្យចំណុចប្រទាក់ប្រើប្រាស់ងាយស្រួលលើគ្រប់អេក្រង់។',
    ),
    goal: L(
      "I'm growing toward a full-stack product engineer role where I can ship meaningful features end to end, learn from experienced teams, and contribute to products people genuinely enjoy using.",
      'ខ្ញុំកំពុងរីកចម្រើនឆ្ពោះទៅរកតួនាទីជាវិស្វករផលិតផល Full-Stack ដែលខ្ញុំអាចបង្កើតមុខងារសំខាន់ៗពីដើមដល់ចប់ រៀនពីក្រុមការងារដែលមានបទពិសោធន៍ និងចូលរួមចំណែកលើផលិតផលដែលមនុស្សពិតជាចូលចិត្តប្រើប្រាស់។',
    ),
    image: 'images/profile.jpg',
    imageAlt: L(
      'Portrait of HortMenghor, Full-Stack Developer',
      'រូបថតរបស់ HortMenghor អ្នកអភិវឌ្ឍន៍ Full-Stack',
    ),
    highlights: LL(
      [
        'Component-driven architecture',
        'Responsive, accessible interfaces',
        'Clean, maintainable TypeScript',
      ],
      [
        'ស្ថាបត្យកម្មផ្អែកលើ Component',
        'ចំណុចប្រទាក់ឆ្លើយតប និងអាចប្រើប្រាស់បានសម្រាប់គ្រប់គ្នា',
        'TypeScript ស្អាត និងងាយស្រួលថែទាំ',
      ],
    ),
  },
  stats: [
    { value: 12, suffix: '+', label: L('Projects built', 'គម្រោងដែលបានបង្កើត') },
    { value: 3, suffix: '+', label: L('Years coding', 'ឆ្នាំសរសេរកូដ') },
    { value: 13, suffix: '', label: L('Core technologies', 'បច្ចេកវិទ្យាសំខាន់ៗ') },
    { value: 4, suffix: '', label: L('Case studies', 'ករណីសិក្សា') },
  ],
  socials: [
    {
      label: L('GitHub', 'GitHub'),
      handle: '@hortmenghorsimple-wq',
      url: 'https://github.com/hortmenghorsimple-wq',
      icon: 'github',
    },
    {
      label: L('Telegram', 'Telegram'),
      handle: '@hortmenghor',
      url: 'https://t.me/hortmenghor',
      icon: 'telegram',
    },
    {
      label: L('Email', 'អ៊ីមែល'),
      handle: 'hortmenghorsimple@gmail.com',
      url: 'mailto:hortmenghorsimple@gmail.com',
      icon: 'mail',
    },
  ],
};
