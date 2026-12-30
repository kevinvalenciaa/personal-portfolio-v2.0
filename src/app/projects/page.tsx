import type { Metadata } from 'next';
import { ArticleBackLink } from '@/components/site/back-link';
import { EntryList } from '@/components/site/entry-group';
import { ListItem } from '@/components/site/list-item';
import { PageHeader } from '@/components/site/page-header';
import { PageShell } from '@/components/site/page-shell';
import { PROJECTS } from '@/config/projects';
import { HOME_CRUMB } from '@/config/site-sections';

export const metadata: Metadata = { title: 'Projects' };

export default function ProjectsPage() {
  return (
    <PageShell section="projects" className="gap-8">
      <PageHeader parents={[HOME_CRUMB]} title="Projects" />

      <EntryList>
        {PROJECTS.map((project) => (
          <ListItem key={project.title} {...project} />
        ))}
      </EntryList>

      <ArticleBackLink href="/" />
    </PageShell>
  );
}
