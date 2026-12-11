import Image from 'next/image';
import type { CaseStudyMedia } from '@/config/case-studies';
import { cn } from '@/lib/utils';

const MEDIA_SIZES = '(min-width: 1024px) 620px, 100vw';

function ScreenshotFrame({ media }: { media: CaseStudyMedia }) {
  return (
    <div className="overflow-hidden rounded-[9px] border border-border bg-muted">
      <Image src={media.src} alt={media.alt} width={media.width} height={media.height} sizes={MEDIA_SIZES} className="h-auto w-full" />
    </div>
  );
}

function GraphicPanel({ media }: { media: CaseStudyMedia }) {
  return (
    <div className="flex items-center justify-center rounded-[9px] bg-muted p-4 sm:p-6">
      <Image src={media.src} alt={media.alt} width={media.width} height={media.height} sizes={MEDIA_SIZES} className="h-auto w-full" />
    </div>
  );
}

const MEDIA_FRAMES: Record<CaseStudyMedia['kind'], (props: { media: CaseStudyMedia }) => React.JSX.Element> = {
  screenshot: ScreenshotFrame,
  graphic: GraphicPanel,
};

export function CaseStudyMediaGroup({ media }: { media: CaseStudyMedia[] }) {
  const isPair = media.length > 1;

  return (
    <div className={cn('grid gap-2', isPair && 'sm:grid-cols-2')}>
      {media.map((item) => {
        const Frame = MEDIA_FRAMES[item.kind];
        return <Frame key={item.src} media={item} />;
      })}
    </div>
  );
}
