import type { CaseStudySlug } from '@/config/case-studies';

export type RoleSlug = 'clover-labs' | 'stan';

export type Role = {
  slug: RoleSlug;
  company: string;
  title: string;
  period: string;
  location: string;
  website: { label: string; href: string };
  /** One line for lists. */
  summary: string;
  about: string[];
  projects: CaseStudySlug[];
  stack: string[];
};

const CLOVER_LABS: Role = {
  slug: 'clover-labs',
  company: 'Clover Labs',
  title: 'Software Engineer',
  period: 'May 2026 – Present',
  location: 'Toronto, Canada',
  website: { label: 'cloverlabs.ai', href: 'https://cloverlabs.ai/' },
  summary: 'Software engineer on the core platform, May 2026 to present',
  about: [
    "Clover Labs is a portfolio of four verticalized AI growth agents, which we call leafs. It's on track to hit $50M ARR in 2026.",
    "We're profitability obsessed, and proudly Canadian 🍁.",
  ],
  projects: ['redrover', 'echos'],
  stack: ['AWS', 'Next.js', 'TypeScript', 'PostgreSQL', 'Playwright', 'Docker', 'Node.js', 'Tailwind', 'Redis'],
};

const STAN: Role = {
  slug: 'stan',
  company: 'Stan',
  title: 'Software Engineer',
  period: 'January – April 2026',
  location: 'Toronto, Canada',
  website: { label: 'stan.store', href: 'https://www.stan.store/' },
  summary: 'Software engineer on the creator platform, January to April 2026',
  about: ['Stan empowers creators to become entrepreneurs.'],
  projects: [],
  stack: ['AWS', 'React', 'Python'],
};

export const ROLES: Record<RoleSlug, Role> = {
  'clover-labs': CLOVER_LABS,
  stan: STAN,
};

export const ROLE_SLUGS = Object.keys(ROLES) as RoleSlug[];

function isRoleSlug(slug: string): slug is RoleSlug {
  return ROLE_SLUGS.includes(slug as RoleSlug);
}

export function findRole(slug: string): Role | undefined {
  return isRoleSlug(slug) ? ROLES[slug] : undefined;
}
