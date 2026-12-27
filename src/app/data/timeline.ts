import { L, LL } from '../i18n/localized';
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
    period: L('2023', '2023'),
    type: 'Learning',
    title: L('The First Spark', 'ផ្កាភ្លើងដំបូង'),
    description: L(
      'What began as curiosity about how web pages work quickly became daily practice — writing markup, shaping layouts with CSS, and bringing pages to life with JavaScript.',
      'អ្វីដែលចាប់ផ្តើមពីការចង់ដឹងចង់ឃើញថាតើគេហទំព័រដំណើរការយ៉ាងដូចម្តេច បានក្លាយជាការអនុវត្តប្រចាំថ្ងៃយ៉ាងឆាប់រហ័ស — សរសេរ markup រៀបចំប្លង់ដោយ CSS និងធ្វើឱ្យទំព័ររស់ឡើងដោយ JavaScript។',
    ),
    highlights: LL(
      ['HTML, CSS & JavaScript foundations', 'First responsive landing pages'],
      ['មូលដ្ឋាន HTML CSS និង JavaScript', 'គេហទំព័រដំបូងដែលឆ្លើយតបបាន'],
    ),
    icon: 'terminal',
    accent: 'blue',
  },
  {
    id: 'frontend-craft',
    step: '02',
    period: L('2024', '2024'),
    type: 'Learning',
    title: L('Frontend Craft', 'សិល្បៈផ្នែកខាងមុខ'),
    description: L(
      'I moved beyond static pages into component-driven development, learning how to structure larger interfaces with TypeScript and Angular while caring deeply about motion and accessibility.',
      'ខ្ញុំបានឈានហួសពីទំព័រស្ថិតស្ថេរ ទៅរកការអភិវឌ្ឍន៍ផ្អែកលើ Component ដោយរៀនរបៀបរៀបចំចំណុចប្រទាក់ធំៗជាមួយ TypeScript និង Angular ព្រមទាំងយកចិត្តទុកដាក់ខ្ពស់ចំពោះចលនា និងភាពអាចប្រើប្រាស់បានសម្រាប់គ្រប់គ្នា។',
    ),
    highlights: LL(
      [
        'TypeScript & Angular component architecture',
        'Accessible UI patterns and CSS animation',
      ],
      [
        'ស្ថាបត្យកម្ម Component ជាមួយ TypeScript និង Angular',
        'លំនាំ UI ដែលអាចចូលប្រើបាន និងចលនា CSS',
      ],
    ),
    icon: 'layers',
    accent: 'violet',
  },
  {
    id: 'fullstack-thinking',
    step: '03',
    period: L('2025', '2025'),
    type: 'Learning',
    title: L('Thinking Full-Stack', 'ការគិតបែប Full-Stack'),
    description: L(
      'To understand the whole product, I explored the server side: PHP and Laravel fundamentals, REST API design, and relational data modeling with MySQL and SQLite.',
      'ដើម្បីយល់ពីផលិតផលទាំងមូល ខ្ញុំបានស្វែងយល់ផ្នែក Server៖ មូលដ្ឋាន PHP និង Laravel ការរចនា REST API និងការធ្វើគំរូទិន្នន័យទំនាក់ទំនងជាមួយ MySQL និង SQLite។',
    ),
    highlights: LL(
      ['PHP, Laravel & REST API fundamentals', 'MySQL and SQLite data modeling'],
      ['មូលដ្ឋាន PHP Laravel និង REST API', 'ការធ្វើគំរូទិន្នន័យ MySQL និង SQLite'],
    ),
    icon: 'server',
    accent: 'cyan',
  },
  {
    id: 'real-products',
    step: '04',
    period: L('2025 — Now', '2025 — បច្ចុប្បន្ន'),
    type: 'Personal Project',
    title: L('From Ideas to Real Products', 'ពីគំនិតទៅផលិតផលពិតប្រាកដ'),
    description: L(
      'I started turning everyday operational problems into complete management systems — designing the data, building the interface, and refining every flow from first click to final confirmation.',
      'ខ្ញុំបានចាប់ផ្តើមបង្វែរបញ្ហាប្រតិបត្តិការប្រចាំថ្ងៃទៅជាប្រព័ន្ធគ្រប់គ្រងពេញលេញ — រចនាទិន្នន័យ បង្កើតចំណុចប្រទាក់ និងកែលម្អគ្រប់លំហូរចាប់ពីការចុចដំបូងរហូតដល់ការបញ្ជាក់ចុងក្រោយ។',
    ),
    highlights: LL(
      [
        'Four management system case studies',
        'Reusable components, clear UX, thoughtful responsive layouts',
      ],
      [
        'ករណីសិក្សាប្រព័ន្ធគ្រប់គ្រងចំនួនបួន',
        'Component អាចប្រើឡើងវិញ UX ច្បាស់លាស់ និងប្លង់ឆ្លើយតបដែលគិតគូរ',
      ],
    ),
    icon: 'rocket',
    accent: 'pink',
  },
  {
    id: 'next-chapter',
    step: '05',
    period: L('Next', 'បន្ទាប់'),
    type: 'Career Goal',
    title: L('Growing With Purpose', 'ការរីកចម្រើនដោយគោលបំណង'),
    description: L(
      'My next chapter is about contributing inside a real product team — learning from experienced engineers, owning meaningful features, and growing into a well-rounded full-stack product engineer.',
      'ជំពូកបន្ទាប់របស់ខ្ញុំគឺការចូលរួមចំណែកក្នុងក្រុមផលិតផលពិតប្រាកដ — រៀនពីវិស្វករដែលមានបទពិសោធន៍ ទទួលខុសត្រូវលើមុខងារសំខាន់ៗ និងរីកចម្រើនទៅជាវិស្វករផលិតផល Full-Stack ដ៏ទូលំទូលាយ។',
    ),
    highlights: LL(
      [
        'Internship or junior full-stack opportunity',
        'Ship thoughtful, reliable features end to end',
      ],
      [
        'ឱកាសកម្មសិក្សា ឬការងារ Full-Stack កម្រិតដំបូង',
        'បង្កើតមុខងារដ៏គិតគូរ និងអាចទុកចិត្តបានពីដើមដល់ចប់',
      ],
    ),
    icon: 'target',
    accent: 'blue',
  },
];
