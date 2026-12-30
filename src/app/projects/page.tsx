import type { Metadata } from 'next';
import { ArticleBackLink } from '@/components/site/back-link';
import { EntryGroup } from '@/components/site/entry-group';
import { ListItem } from '@/components/site/list-item';
import { PageHeader } from '@/components/site/page-header';
import { PageShell } from '@/components/site/page-shell';
import { PROJECT_GROUPS } from '@/config/projects';
import { HOME_CRUMB } from '@/config/site-sections';

export const metadata: Metadata = { title: 'Projects' };

export default function ProjectsPage() {
  return (
    <PageShell section="projects" className="gap-8">
      <PageHeader
        parents={[HOME_CRUMB]}
        title="Projects"
        description="AI products I've built, from growth agents at Clover Labs to startups of my own."
      />

      {PROJECT_GROUPS.map((group) => (
        <EntryGroup key={group.title} title={group.title}>
          {group.entries.map((entry) => (
            <ListItem key={entry.title} {...entry} />
          ))}
        </EntryGroup>
      ))}

      <ArticleBackLink href="/" />
    </PageShell>
  );
}
