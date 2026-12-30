import Link from 'next/link';
import { cn } from '@/lib/utils';

type BackLinkProps = { href: string; className?: string };

export function BackLink({ href, className }: BackLinkProps) {
  return (
    <Link href={href} className={cn('z-10 text-sm text-muted-foreground hover:text-foreground', className)}>
      Back
    </Link>
  );
}

/** Pinned to the bottom-left corner on wide screens, clear of the reading column. */
export function ArticleBackLink({ href }: { href: string }) {
  return <BackLink href={href} className="fixed bottom-4 left-4 hidden lg:block" />;
}
