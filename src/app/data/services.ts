import { Service } from '../models/portfolio.models';

export const SERVICES: readonly Service[] = [
  {
    id: 'website-development',
    number: '01',
    title: 'Website Development',
    description:
      'Fast, polished business websites that communicate clearly, load quickly, and turn first impressions into lasting trust.',
    icon: 'monitor',
    accent: 'blue',
    features: ['Landing pages & business sites', 'Performance-minded builds', 'SEO-ready structure'],
  },
  {
    id: 'ecommerce-development',
    number: '02',
    title: 'E-commerce Website Development',
    description:
      'Conversion-focused storefront experiences with intuitive product discovery, smooth cart flows, and clean order management.',
    icon: 'shopping-bag',
    accent: 'violet',
    features: ['Product catalogs & filters', 'Cart and checkout interfaces', 'Order dashboards'],
  },
  {
    id: 'responsive-web-design',
    number: '03',
    title: 'Responsive Web Design',
    description:
      'Fluid, pixel-conscious layouts that feel intentionally designed on every screen — from wide desktops to the smallest phones.',
    icon: 'smartphone',
    accent: 'cyan',
    features: ['Mobile-first layouts', 'Fluid typography & spacing', 'Accessible interactions'],
  },
  {
    id: 'frontend-application',
    number: '04',
    title: 'Frontend Application Development',
    description:
      'Scalable Angular single-page applications and dashboards with reusable components, predictable state, and delightful interaction details.',
    icon: 'layers',
    accent: 'pink',
    features: ['Angular SPA architecture', 'Reusable component systems', 'API-ready data layers'],
  },
];
