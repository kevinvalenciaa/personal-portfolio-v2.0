import Image from 'next/image';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export type ArticleHeading = { id: string; title: string };

export function slugifyHeading(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function Paragraph({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn('mb-5 text-base', className)}>{children}</p>;
}

export function SectionHeading({ heading }: { heading: ArticleHeading }) {
  return (
    <h2 id={heading.id} className="mt-10 mb-2.5 scroll-mt-16 text-xl leading-snug font-semibold text-foreground">
      {heading.title}
    </h2>
  );
}

export function BulletList({ items }: { items: readonly ReactNode[] }) {
  return (
    <ul className="mb-5 flex list-[square] flex-col gap-1 pl-5 marker:text-muted-foreground/72">
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="underline decoration-border underline-offset-[3px] hover:decoration-foreground"
    >
      {children}
    </a>
  );
}

export type FigureFrame = 'screenshot' | 'graphic';

const FIGURE_FRAME_CLASS: Record<FigureFrame, string> = {
  screenshot: 'border border-border-subtle',
  // Graphics carry their own shadows, so they sit on a quiet panel instead of a hard edge.
  graphic: 'border border-border-subtle bg-subtle p-6',
};

type FigureProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  frame: FigureFrame;
};

export function Figure({ src, alt, width, height, frame }: FigureProps) {
  return (
    <figure className={cn('overflow-hidden rounded-sm', FIGURE_FRAME_CLASS[frame])}>
      <Image src={src} alt={alt} width={width} height={height} sizes="(min-width: 576px) 544px, 100vw" className="h-auto w-full" />
    </figure>
  );
}
