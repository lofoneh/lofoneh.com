/**
 * Hand-written projects shown in the Projects section (rendered after any
 * GitHub-synced own repos). Keep `slug` unique.
 */

export interface Project {
  slug: string;
  title: string;
  oneLiner: string;
  meta: string;
  links: { live?: string };
}

export const projects: Project[] = [
  {
    slug: 'giftbanc',
    title: 'GiftBanc',
    oneLiner:
      'Built and run the CI/CD and hosting for a live e-commerce gift card platform, working with one developer.',
    meta: 'contract · devops',
    links: { live: 'https://giftbanc.com' },
  },
  {
    slug: 'win-transport',
    title: 'WIN Transport',
    oneLiner: 'Built the admin portal for a live bus-booking platform with one other developer.',
    meta: 'contract · full-stack',
    links: { live: 'https://wintransportservices.com' },
  },
  {
    slug: 'win-church',
    title: 'WIN Church',
    oneLiner:
      'A multi-tenant church administration platform with role-based access, member and group management, and attendance reporting.',
    meta: 'live · multi-tenant',
    links: { live: 'https://win-admin-alpha.vercel.app' },
  },
  {
    slug: 'silken',
    title: 'Silken',
    oneLiner:
      'Design cloud infrastructure from building blocks, weigh the options, and deploy it with OpenTofu: AWS first, multi-cloud as the goal. Self-hosted, with a hand-over of the code and state.',
    meta: 'in development · private',
    links: {},
  },
];
