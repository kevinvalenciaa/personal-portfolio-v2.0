import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArticleBackLink } from '@/components/site/back-link';
import { ArticleHeader } from '@/components/site/page-header';
import { PageShell } from '@/components/site/page-shell';
import {
  type ArticleHeading,
  BulletList,
  Figure,
  Paragraph,
  SectionHeading,
  slugifyHeading,
} from '@/components/site/prose';
import { TableOfContents } from '@/components/site/table-of-contents';
import {
  CASE_STUDY_SLUGS,
  type CaseStudyChapter,
  type CaseStudyStat,
  findCaseStudy,
} from '@/config/case-studies';
import { HOME_CRUMB, PROJECTS_CRUMB } from '@/config/site-sections';

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return CASE_STUDY_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const study = findCaseStudy((await params).slug);
  if (!study) return {};
  return { title: study.name, description: study.summary };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const study = findCaseStudy((await params).slug);
  if (!study) notFound();

  const chapters = study.chapters.map((chapter) => ({ chapter, heading: chapterHeading(chapter) }));

  return (
    <PageShell section="projects" className="gap-8">
      <ArticleHeader
        parents={[HOME_CRUMB, PROJECTS_CRUMB]}
        title={study.name}
        description={study.headline}
      />

      <article>
        <Paragraph>{study.summary}</Paragraph>
        <Paragraph className="text-muted-foreground">
          Built at {study.company} as a {study.role.toLowerCase()}, {study.year}.
        </Paragraph>
        <StatRow stats={study.stats} />

        {chapters.map(({ chapter, heading }) => (
          <Chapter key={heading.id} chapter={chapter} heading={heading} />
        ))}
      </article>

      <TableOfContents headings={chapters.map(({ heading }) => heading)} />
      <ArticleBackLink href="/projects" />
    </PageShell>
  );
}

function chapterHeading(chapter: CaseStudyChapter): ArticleHeading {
  return { id: slugifyHeading(chapter.title), title: chapter.title };
}

function StatRow({ stats }: { stats: readonly CaseStudyStat[] }) {
  return (
    <dl className="mb-5 grid grid-cols-3 gap-4 border-y border-border-subtle py-5">
      {stats.map((stat) => (
        <div key={stat.label} className="flex flex-col-reverse">
          <dt className="text-sm text-muted-foreground">{stat.label}</dt>
          <dd className="text-xl font-medium">{stat.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function Chapter({ chapter, heading }: { chapter: CaseStudyChapter; heading: ArticleHeading }) {
  return (
    <section>
      <SectionHeading heading={heading} />
      <BulletList items={chapter.bullets} />
      <div className="mb-5 flex flex-col gap-4">
        {chapter.media.map((media) => (
          <Figure key={media.src} {...media} frame={media.kind} />
        ))}
      </div>
    </section>
  );
}
