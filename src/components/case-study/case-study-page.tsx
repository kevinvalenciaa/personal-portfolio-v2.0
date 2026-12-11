import { Fragment, type CSSProperties } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { caseStudyHref, nextCaseStudy, type CaseStudy, type CaseStudyChapter } from '@/config/case-studies';
import { FadeInSection } from '@/components/ui/fade-in-section';
import { TransitionLink } from '@/components/page-transition/transition-link';
import { CaseStudyCover, caseStudyCoverTransitionName } from './case-study-cover';
import { CaseStudyMediaGroup } from './case-study-media';

// Wider than the 690px home column so visuals and copy can sit side by side.
// The dashed content lines read the same variables, so they stay aligned with the content edges.
const PAGE_WIDTH_VARS = {
  '--content-max-width': '1080px',
  '--content-gutter': '4rem',
} as CSSProperties;

const ROW_LAYOUT =
  'grid gap-6 p-3 py-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center lg:gap-12 lg:py-14';

export function CaseStudyPage({ study }: { study: CaseStudy }) {
  return (
    <main className="min-h-screen bg-background dashed-border-container" style={PAGE_WIDTH_VARS}>
      <div className="dashed-content-lines" aria-hidden="true" />
      <div className="relative mx-2 sm:mx-8 md:mx-auto md:w-[calc(100%-var(--content-gutter))] md:max-w-[var(--content-max-width)]">
        <nav className="p-3">
          <TransitionLink
            href="/"
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" />
            Back
          </TransitionLink>
        </nav>
        <div className="dashed-separator" />
        <CaseStudyHero study={study} />
        {study.chapters.map((chapter, index) => (
          <Fragment key={chapter.title}>
            <div className="dashed-separator" />
            <FadeInSection>
              <ChapterRow chapter={chapter} number={index + 1} />
            </FadeInSection>
          </Fragment>
        ))}
        <div className="dashed-separator" />
        <NextCaseStudyLink study={nextCaseStudy(study)} />
        <div className="dashed-separator" />
      </div>
    </main>
  );
}

function CaseStudyHero({ study }: { study: CaseStudy }) {
  return (
    <section className={ROW_LAYOUT}>
      <CaseStudyCover study={study} size="hero" transitionName={caseStudyCoverTransitionName(study.slug)} />
      <div className="flex flex-col gap-5">
        <p className="text-eyebrow uppercase text-muted-foreground">
          {study.name} · {study.company}
        </p>
        <h1 className="text-display-sm font-semibold text-title lg:text-display">{study.headline}</h1>
        <p className="text-lede text-muted-foreground">{study.summary}</p>
        <dl className="grid grid-cols-3 gap-4 pt-1">
          {study.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1.5">
              <dt className="order-2 text-[12px] leading-snug text-muted-foreground">{stat.label}</dt>
              <dd className="order-1 text-stat font-semibold text-title tabular-nums">{stat.value}</dd>
            </div>
          ))}
        </dl>
        <p className="text-[13px] text-muted-foreground">
          {study.role} · {study.company} · {study.year}
        </p>
      </div>
    </section>
  );
}

function ChapterRow({ chapter, number }: { chapter: CaseStudyChapter; number: number }) {
  const chapterNumber = String(number).padStart(2, '0');

  return (
    <section className={ROW_LAYOUT}>
      <CaseStudyMediaGroup media={chapter.media} />
      <div className="flex flex-col gap-4">
        <p className="text-eyebrow tabular-nums text-muted-foreground">{chapterNumber}</p>
        <h2 className="text-headline font-semibold text-title">{chapter.title}</h2>
        <ul className="flex flex-col gap-3">
          {chapter.bullets.map((bullet) => (
            <li key={bullet} className="flex gap-3 text-[0.9375rem] leading-[1.55] text-foreground">
              <span className="mt-[0.75em] h-px w-3 shrink-0 bg-muted-light" aria-hidden="true" />
              {bullet}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function NextCaseStudyLink({ study }: { study: CaseStudy }) {
  return (
    <TransitionLink href={caseStudyHref(study.slug)} className="group flex items-center justify-between gap-6 p-3 py-8 lg:py-10">
      <div className="flex flex-col gap-2">
        <p className="text-eyebrow uppercase text-muted-foreground">Next project</p>
        <p className="text-headline font-semibold text-title">{study.name}</p>
        <p className="text-[0.9375rem] text-muted-foreground">{study.summary}</p>
      </div>
      <ArrowRight className="size-5 shrink-0 text-muted-foreground transition-transform duration-300 group-hover:translate-x-1 group-hover:text-foreground" />
    </TransitionLink>
  );
}
