'use client';

import { useRef } from 'react';
import { caseStudyHref, type CaseStudy } from '@/config/case-studies';
import { TransitionLink } from '@/components/page-transition/transition-link';
import { CaseStudyCover, caseStudyCoverTransitionName } from './case-study-cover';

const STATUS_DOT_COLORS: Record<CaseStudy['status'], string> = {
  Live: 'bg-[#22c55e]',
  Building: 'bg-[#ef4444]',
};

export function CaseStudyCard({ study }: { study: CaseStudy }) {
  const coverRef = useRef<HTMLDivElement>(null);

  // Only the clicked card carries the shared name, so its cover alone grows into the page hero.
  function nameCoverForMorph() {
    coverRef.current?.style.setProperty('view-transition-name', caseStudyCoverTransitionName(study.slug));
  }

  return (
    <TransitionLink href={caseStudyHref(study.slug)} onTransitionStart={nameCoverForMorph} className="group flex flex-col">
      <CaseStudyCover ref={coverRef} study={study} size="card" className="mb-2.5" />
      <div className="flex flex-col gap-0.5 px-0.5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-[13px] font-semibold leading-tight text-title">{study.name}</h3>
          <div className="flex shrink-0 items-center gap-1.5">
            <span className={`size-1.5 rounded-full ${STATUS_DOT_COLORS[study.status]}`} />
            <span className="text-[11px] font-medium text-muted-foreground">{study.status}</span>
          </div>
        </div>
        <p className="text-[12px] leading-[1.5] text-muted-foreground">{study.summary}</p>
      </div>
    </TransitionLink>
  );
}
