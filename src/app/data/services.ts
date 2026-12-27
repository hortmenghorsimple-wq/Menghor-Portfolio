import { L, LL } from '../i18n/localized';
import { Service } from '../models/portfolio.models';

export const SERVICES: readonly Service[] = [
  {
    id: 'website-development',
    number: '01',
    title: L('Website Development', 'ការអភិវឌ្ឍន៍គេហទំព័រ'),
    description: L(
      'Fast, polished business websites that communicate clearly, load quickly, and turn first impressions into lasting trust.',
      'គេហទំព័រអាជីវកម្មដ៏លឿន និងប្រណិត ដែលបង្ហាញព័ត៌មានច្បាស់លាស់ ផ្ទុកលឿន និងបង្វែរការចាប់អារម្មណ៍ដំបូងទៅជាទំនុកចិត្តយូរអង្វែង។',
    ),
    icon: 'monitor',
    accent: 'blue',
    features: LL(
      ['Landing pages & business sites', 'Performance-minded builds', 'SEO-ready structure'],
      ['ទំព័រ Landing និងគេហទំព័រអាជីវកម្ម', 'ការសាងសង់ដោយគិតគូរពីល្បឿន', 'រចនាសម្ព័ន្ធត្រៀមសម្រាប់ SEO'],
    ),
  },
  {
    id: 'ecommerce-development',
    number: '02',
    title: L('E-commerce Website Development', 'ការអភិវឌ្ឍន៍គេហទំព័រពាណិជ្ជកម្មអេឡិចត្រូនិក'),
    description: L(
      'Conversion-focused storefront experiences with intuitive product discovery, smooth cart flows, and clean order management.',
      'បទពិសោធន៍ហាងអនឡាញដែលផ្តោតលើការបំប្លែង ជាមួយការស្វែងរកផលិតផលងាយស្រួល លំហូរកន្ត្រករលូន និងការគ្រប់គ្រងការបញ្ជាទិញស្អាត។',
    ),
    icon: 'shopping-bag',
    accent: 'violet',
    features: LL(
      ['Product catalogs & filters', 'Cart and checkout interfaces', 'Order dashboards'],
      ['កាតាឡុកផលិតផល និងការចម្រាញ់', 'ចំណុចប្រទាក់កន្ត្រក និងការបង់ប្រាក់', 'ផ្ទាំងគ្រប់គ្រងការបញ្ជាទិញ'],
    ),
  },
  {
    id: 'responsive-web-design',
    number: '03',
    title: L('Responsive Web Design', 'ការរចនាគេហទំព័រឆ្លើយតប'),
    description: L(
      'Fluid, pixel-conscious layouts that feel intentionally designed on every screen — from wide desktops to the smallest phones.',
      'ប្លង់ដែលរលូន និងយកចិត្តទុកដាក់លើគ្រប់ភីកសែល ដែលមើលទៅដូចជាបានរចនាយ៉ាងច្បាស់លាស់លើគ្រប់អេក្រង់ — ចាប់ពីអេក្រង់ធំៗរហូតដល់ទូរស័ព្ទតូចបំផុត។',
    ),
    icon: 'smartphone',
    accent: 'cyan',
    features: LL(
      ['Mobile-first layouts', 'Fluid typography & spacing', 'Accessible interactions'],
      ['ប្លង់ផ្តោតលើទូរស័ព្ទជាមុន', 'អក្សរ និងចន្លោះដែលរលូន', 'អន្តរកម្មអាចចូលប្រើបានគ្រប់គ្នា'],
    ),
  },
  {
    id: 'frontend-application',
    number: '04',
    title: L('Frontend Application Development', 'ការអភិវឌ្ឍន៍កម្មវិធីផ្នែកខាងមុខ'),
    description: L(
      'Scalable Angular single-page applications and dashboards with reusable components, predictable state, and delightful interaction details.',
      'កម្មវិធី Angular ទំព័រតែមួយ និងផ្ទាំងគ្រប់គ្រងដែលអាចពង្រីកបាន ជាមួយ Component អាចប្រើឡើងវិញ ស្ថានភាពដែលអាចទស្សន៍ទាយបាន និងព័ត៌មានលម្អិតអន្តរកម្មដ៏រីករាយ។',
    ),
    icon: 'layers',
    accent: 'pink',
    features: LL(
      ['Angular SPA architecture', 'Reusable component systems', 'API-ready data layers'],
      ['ស្ថាបត្យកម្ម Angular SPA', 'ប្រព័ន្ធ Component អាចប្រើឡើងវិញ', 'ស្រទាប់ទិន្នន័យត្រៀមសម្រាប់ API'],
    ),
  },
];
