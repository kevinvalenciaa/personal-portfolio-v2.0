import Link from 'next/link';
import type { ComponentProps } from 'react';

type SmartLinkProps = Omit<ComponentProps<'a'>, 'href'> & { href: string };

const OUTSIDE_LINK = /^(https?:|mailto:)/;

/** Routes inside the site go through the Next.js router; anything else opens in a new tab. */
export function SmartLink({ href, ...props }: SmartLinkProps) {
  const leavesSite = OUTSIDE_LINK.test(href);
  if (leavesSite) return <a href={href} target="_blank" rel="noopener noreferrer" {...props} />;
  return <Link href={href} {...props} />;
}
