import { CASE_STUDIES, CASE_STUDY_SLUGS, caseStudyHref } from '@/config/case-studies';

export type ProjectEntry = {
  title: string;
  description: string;
  /** Missing while a project is in stealth. */
  href?: string;
};

export type ProjectGroup = {
  title: string;
  entries: readonly ProjectEntry[];
};

const CLOVER_LABS_PROJECTS: ProjectEntry[] = CASE_STUDY_SLUGS.map((slug) => ({
  title: CASE_STUDIES[slug].name,
  description: CASE_STUDIES[slug].headline,
  href: caseStudyHref(slug),
}));

const INDEPENDENT_PROJECTS: ProjectEntry[] = [
  {
    title: 'Keylia AI',
    description: 'Automated AI content creation for real estate agents',
    href: 'https://usekeylia.com',
  },
  {
    title: 'Kairos',
    description: 'GPU infrastructure research, currently in stealth',
  },
];

export const PROJECT_GROUPS: readonly ProjectGroup[] = [
  { title: 'Clover Labs', entries: CLOVER_LABS_PROJECTS },
  { title: 'Independent', entries: INDEPENDENT_PROJECTS },
];
