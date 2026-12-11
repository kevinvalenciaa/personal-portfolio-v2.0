import Image from 'next/image';
import type { CaseStudy } from '@/config/case-studies';
import { cn } from '@/lib/utils';

type CaseStudyCoverProps = {
  study: Pick<CaseStudy, 'name' | 'cover'>;
  size: 'card' | 'hero';
  className?: string;
};

const COVER_SIZES = {
  card: { logo: 28, wordmark: 'text-[1.0625rem] tracking-[-0.02em]', gap: 'gap-2' },
  hero: { logo: 64, wordmark: 'text-[2.25rem] tracking-[-0.035em]', gap: 'gap-4' },
} as const;

export function CaseStudyCover({ study, size, className }: CaseStudyCoverProps) {
  const [tintTop, tintBottom] = study.cover.tint;
  const { logo, wordmark, gap } = COVER_SIZES[size];

  return (
    <div
      className={cn('relative aspect-[1.6/1] w-full overflow-hidden rounded-[9px] border border-border', className)}
      style={{ backgroundImage: `linear-gradient(to bottom, ${tintTop}, ${tintBottom})` }}
    >
      <div className="absolute inset-0 bg-dot-grid opacity-60" aria-hidden="true" />
      <div className={cn('relative flex h-full items-center justify-center', gap)}>
        <Image src={study.cover.logo} alt="" width={logo} height={logo} className="rounded-[22%]" />
        <span className={cn('font-semibold text-title', wordmark)}>{study.name}</span>
      </div>
    </div>
  );
}
