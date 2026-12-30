import type { ReactNode } from 'react';
import type { SectionId } from '@/config/site-sections';
import { cn } from '@/lib/utils';

type PageShellProps = {
  section: SectionId;
  className?: string;
  children: ReactNode;
};

/** Every page shares one centered column, so moving between pages never shifts the text sideways. */
export function PageShell({ section, className, children }: PageShellProps) {
  return (
    <main
      data-section={section}
      className={cn('relative mx-auto flex min-h-screen max-w-xl grow flex-col px-4 py-20', className)}
    >
      {children}
    </main>
  );
}
