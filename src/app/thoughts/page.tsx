import type { Metadata } from 'next';
import { ArticleBackLink } from '@/components/site/back-link';
import { PageHeader } from '@/components/site/page-header';
import { PageShell } from '@/components/site/page-shell';
import { ThoughtList } from '@/components/site/thought-list';
import { HOME_CRUMB } from '@/config/site-sections';

export const metadata: Metadata = { title: 'Thought Experiments' };

export default function ThoughtsPage() {
  return (
    <PageShell section="personal" className="gap-8">
      <PageHeader parents={[HOME_CRUMB]} title="Thought Experiments" />
      <ThoughtList />
      <ArticleBackLink href="/" />
    </PageShell>
  );
}
