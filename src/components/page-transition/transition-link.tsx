'use client';

import Link from 'next/link';
import type { ComponentProps, MouseEvent } from 'react';
import { usePageTransition } from './page-transition-provider';

type TransitionLinkProps = Omit<ComponentProps<typeof Link>, 'href'> & {
  href: string;
  /** Runs right before the transition starts, e.g. to name the element that should morph. */
  onTransitionStart?: () => void;
};

const PRIMARY_BUTTON = 0;

// Modified clicks open a new tab or window, so the browser should handle them as usual.
function opensElsewhere(event: MouseEvent) {
  return event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== PRIMARY_BUTTON;
}

export function TransitionLink({ href, onClick, onTransitionStart, ...props }: TransitionLinkProps) {
  const navigate = usePageTransition();

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    if (event.defaultPrevented || opensElsewhere(event)) return;

    event.preventDefault();
    onTransitionStart?.();
    navigate(href);
  }

  return <Link href={href} onClick={handleClick} {...props} />;
}
