import type { Ref } from 'react';
import Image from 'next/image';
import type { CaseStudy, CaseStudySlug } from '@/config/case-studies';
import { cn } from '@/lib/utils';

type CaseStudyCoverProps = {
  study: Pick<CaseStudy, 'name' | 'cover'>;
  size: 'card' | 'hero';
  /** Shared with the cover on the other page so the browser morphs one into the other. */
  transitionName?: string;
  className?: string;
  ref?: Ref<HTMLDivElement>;
};

const COVER_SIZES = {
  card: {
    aspect: 'aspect-[2/1]',
    logo: 28,
    wordmark: 'text-[1.0625rem] tracking-[-0.02em]',
    content: 'gap-2 transition-transform duration-500 group-hover:scale-105',
  },
  hero: {
    aspect: 'aspect-[1.6/1]',
    logo: 64,
    wordmark: 'text-[2.25rem] tracking-[-0.035em]',
    content: 'gap-4',
  },
} as const;

export function caseStudyCoverTransitionName(slug: CaseStudySlug) {
  return `case-study-cover-${slug}`;
}

export function CaseStudyCover({ study, size, transitionName, className, ref }: CaseStudyCoverProps) {
  const [tintTop, tintBottom] = study.cover.tint;
  const { aspect, logo, wordmark, content } = COVER_SIZES[size];

  return (
    <div
      ref={ref}
      className={cn(
        'relative w-full overflow-hidden rounded-[9px] border border-border [view-transition-class:case-study-cover]',
        aspect,
        className,
      )}
      style={{
        backgroundImage: `linear-gradient(to bottom, ${tintTop}, ${tintBottom})`,
        viewTransitionName: transitionName,
      }}
    >
      <div className="absolute inset-0 bg-dot-grid opacity-60" aria-hidden="true" />
      <div className={cn('relative flex h-full items-center justify-center', content)}>
        {/* Unoptimized so the card and the hero share one cached file and the morph never waits on a fetch. */}
        <Image src={study.cover.logo} alt="" width={logo} height={logo} unoptimized className="rounded-[22%]" />
        <span className={cn('font-semibold text-title', wordmark)}>{study.name}</span>
      </div>
    </div>
  );
}
