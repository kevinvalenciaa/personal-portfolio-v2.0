import { personalInfo } from './personal';

export type SectionId = 'personal' | 'experience' | 'projects';

/** A page a header can point back to. */
export type Crumb = { label: string; href: string };

export const HOME_CRUMB: Crumb = { label: personalInfo.name, href: '/' };
export const PROJECTS_CRUMB: Crumb = { label: 'Projects', href: '/projects' };
