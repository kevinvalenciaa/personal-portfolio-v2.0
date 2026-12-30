import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArticleBackLink } from '@/components/site/back-link';
import { ListItem } from '@/components/site/list-item';
import { ArticleHeader } from '@/components/site/page-header';
import { PageShell } from '@/components/site/page-shell';
import { type ArticleHeading, Paragraph, SectionHeading, TextLink } from '@/components/site/prose';
import { TableOfContents } from '@/components/site/table-of-contents';
import { CASE_STUDIES, caseStudyHref } from '@/config/case-studies';
import { findRole, ROLE_SLUGS, type Role } from '@/config/experience';
import { HOME_CRUMB } from '@/config/site-sections';

type RolePageProps = {
  params: Promise<{ slug: string }>;
};

const SHIPPED_HEADING: ArticleHeading = { id: 'what-i-shipped', title: 'What I shipped' };
const STACK_HEADING: ArticleHeading = { id: 'stack', title: 'Stack' };
const stackList = new Intl.ListFormat('en-US', { style: 'long', type: 'conjunction' });

export function generateStaticParams() {
  return ROLE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: RolePageProps): Promise<Metadata> {
  const role = findRole((await params).slug);
  if (!role) return {};
  return { title: role.company, description: role.summary };
}

export default async function RolePage({ params }: RolePageProps) {
  const role = findRole((await params).slug);
  if (!role) notFound();

  const headings = roleHeadings(role);

  return (
    <PageShell section="experience" className="gap-8">
      <ArticleHeader
        parents={[HOME_CRUMB]}
        title={role.company}
        description={`${role.title} · ${role.period} · ${role.location}`}
      />

      <article>
        {role.about.map((paragraph) => (
          <Paragraph key={paragraph}>{paragraph}</Paragraph>
        ))}
        <Paragraph>
          <TextLink href={role.website.href}>{role.website.label}</TextLink>
        </Paragraph>

        {role.projects.length > 0 && (
          <>
            <SectionHeading heading={SHIPPED_HEADING} />
            <ul className="mb-5 flex list-none flex-col gap-4">
              {role.projects.map((slug) => (
                <ListItem
                  key={slug}
                  title={CASE_STUDIES[slug].name}
                  description={CASE_STUDIES[slug].headline}
                  href={caseStudyHref(slug)}
                />
              ))}
            </ul>
          </>
        )}

        <SectionHeading heading={STACK_HEADING} />
        <Paragraph>{stackList.format(role.stack)}.</Paragraph>
      </article>

      <TableOfContents headings={headings} />
      <ArticleBackLink href="/" />
    </PageShell>
  );
}

function roleHeadings(role: Role): ArticleHeading[] {
  const hasProjects = role.projects.length > 0;
  return hasProjects ? [SHIPPED_HEADING, STACK_HEADING] : [STACK_HEADING];
}
