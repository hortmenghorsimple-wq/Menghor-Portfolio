import { L } from '../i18n/localized';
import { SkillCategory } from '../models/portfolio.models';

/** Editable skills data. Notes describe focus, never arbitrary percentages. */
export const SKILL_CATEGORIES: readonly SkillCategory[] = [
  {
    id: 'frontend',
    title: L('Frontend', 'ផ្នែកខាងមុខ (Frontend)'),
    subtitle: L(
      'Expressive, responsive interfaces built on solid web fundamentals.',
      'ចំណុចប្រទាក់ឆ្លើយតប និងមានភាពច្នៃប្រឌិត ដែលសាងសង់លើមូលដ្ឋានគេហទំព័ររឹងមាំ។',
    ),
    icon: 'layout',
    accent: 'blue',
    skills: [
      {
        name: 'HTML',
        mark: '</>',
        note: L('Semantic, accessible structure', 'រចនាសម្ព័ន្ធមានអត្ថន័យ និងអាចប្រើប្រាស់បានគ្រប់គ្នា'),
        tone: 'pink',
      },
      {
        name: 'CSS',
        mark: '#',
        note: L('Modern layouts & animation', 'ប្លង់ទំនើប និងចលនា'),
        tone: 'blue',
      },
      {
        name: 'JavaScript',
        mark: 'JS',
        note: L('Interactive, dynamic behavior', 'អន្តរកម្ម និងឥរិយាបថថាមវន្ត'),
        tone: 'cyan',
      },
      {
        name: 'TypeScript',
        mark: 'TS',
        note: L('Typed, scalable codebases', 'មូលដ្ឋានកូដមានប្រភេទ និងអាចពង្រីកបាន'),
        tone: 'blue',
      },
      {
        name: 'Angular',
        mark: 'Ng',
        note: L('SPA architecture & signals', 'ស្ថាបត្យកម្ម SPA និង signals'),
        tone: 'violet',
      },
    ],
  },
  {
    id: 'backend',
    title: L('Backend Knowledge', 'ចំណេះដឹងផ្នែកខាងក្រោយ (Backend)'),
    subtitle: L(
      'Server-side thinking for dependable, data-driven applications.',
      'ការគិតផ្នែក Server សម្រាប់កម្មវិធីដែលអាចទុកចិត្តបាន និងផ្អែកលើទិន្នន័យ។',
    ),
    icon: 'server',
    accent: 'violet',
    skills: [
      {
        name: 'PHP',
        mark: 'PHP',
        note: L('Server-side application logic', 'តក្កវិជ្ជាកម្មវិធីផ្នែក Server'),
        tone: 'violet',
      },
      {
        name: 'Laravel',
        mark: 'Lv',
        note: L('Clean APIs & structured backends', 'API ស្អាត និង Backend មានរចនាសម្ព័ន្ធ'),
        tone: 'pink',
      },
      {
        name: 'REST API',
        mark: 'API',
        note: L('Resource design & integration', 'ការរចនាធនធាន និងការភ្ជាប់បញ្ចូល'),
        tone: 'cyan',
      },
    ],
  },
  {
    id: 'database',
    title: L('Database', 'មូលដ្ឋានទិន្នន័យ'),
    subtitle: L(
      'Organized data models and queries that keep products consistent.',
      'គំរូទិន្នន័យ និងសំណួរដែលមានរបៀបរៀបរយ ដែលរក្សាភាពស៊ីសង្វាក់នៃផលិតផល។',
    ),
    icon: 'database',
    accent: 'cyan',
    skills: [
      {
        name: 'MySQL',
        mark: 'SQL',
        note: L('Relational schemas & queries', 'គ្រោងឆ្អឹងទំនាក់ទំនង និងសំណួរ'),
        tone: 'cyan',
      },
      {
        name: 'SQLite',
        mark: 'SQ',
        note: L('Lightweight local persistence', 'ការរក្សាទុកទិន្នន័យក្នុងម៉ាស៊ីនស្រាលៗ'),
        tone: 'blue',
      },
    ],
  },
  {
    id: 'tools',
    title: L('Tools', 'ឧបករណ៍'),
    subtitle: L(
      'A calm, repeatable workflow from first commit to final polish.',
      'លំហូរការងារស្ងប់ស្ងាត់ និងអាចធ្វើម្តងទៀតបាន ចាប់ពី commit ដំបូងរហូតដល់ការសម្អាតចុងក្រោយ។',
    ),
    icon: 'wrench',
    accent: 'pink',
    skills: [
      {
        name: 'Git',
        mark: 'Git',
        note: L('Version control & branching', 'ការគ្រប់គ្រងកំណែ និងសាខា'),
        tone: 'pink',
      },
      {
        name: 'GitHub',
        mark: 'GH',
        note: L('Collaboration & code review', 'ការសហការ និងការពិនិត្យកូដ'),
        tone: 'violet',
      },
      {
        name: 'VS Code',
        mark: 'VS',
        note: L('Fast, focused development', 'ការអភិវឌ្ឍន៍លឿន និងផ្តោតអារម្មណ៍'),
        tone: 'blue',
      },
    ],
  },
];
