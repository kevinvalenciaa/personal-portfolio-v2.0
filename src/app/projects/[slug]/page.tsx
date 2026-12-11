import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CASE_STUDY_SLUGS, findCaseStudy } from '@/config/case-studies';
import { CaseStudyPage } from '@/components/case-study/case-study-page';

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return CASE_STUDY_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const study = findCaseStudy((await params).slug);
  if (!study) return {};

  return {
    title: `${study.name} | Kevin Valencia`,
    description: study.summary,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const study = findCaseStudy((await params).slug);
  if (!study) notFound();

  return <CaseStudyPage study={study} />;
}
