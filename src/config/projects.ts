import { CASE_STUDIES, CASE_STUDY_SLUGS, caseStudyHref } from '@/config/case-studies';

export type ProjectEntry = {
  title: string;
  description: string;
  href: string;
};

const CASE_STUDY_PROJECTS: ProjectEntry[] = CASE_STUDY_SLUGS.map((slug) => ({
  title: CASE_STUDIES[slug].name,
  description: CASE_STUDIES[slug].headline,
  href: caseStudyHref(slug),
}));

export const PROJECTS: readonly ProjectEntry[] = [
  ...CASE_STUDY_PROJECTS,
  {
    title: 'Keylia',
    description: 'Automated AI content creation for real estate agents',
    href: 'https://usekeylia.com',
  },
];
