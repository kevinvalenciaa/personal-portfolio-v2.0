'use client';

import { createContext, useCallback, useContext, useLayoutEffect, useRef, type ReactNode } from 'react';
import { usePathname, useRouter } from 'next/navigation';

type NavigateWithTransition = (href: string) => void;

const PageTransitionContext = createContext<NavigateWithTransition | null>(null);

function canAnimatePageTransitions() {
  const supportsViewTransitions = typeof document.startViewTransition === 'function';
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return supportsViewTransitions && !prefersReducedMotion;
}

/**
 * Wraps client-side navigations in the View Transitions API. The browser snapshots the current page,
 * the router renders the next one, and the transition finishes once the new pathname has committed,
 * so elements sharing a `view-transition-name` morph between the two pages.
 */
export function PageTransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const finishPendingTransition = useRef<(() => void) | null>(null);

  useLayoutEffect(() => {
    if (!finishPendingTransition.current) return;
    // Scroll before the browser snapshots the new page; a smooth scroll would land mid-animation.
    window.scrollTo({ top: 0, behavior: 'instant' });
    finishPendingTransition.current();
    finishPendingTransition.current = null;
  }, [pathname]);

  const navigate = useCallback<NavigateWithTransition>(
    (href) => {
      const isSamePage = href === pathname;
      if (isSamePage || !canAnimatePageTransitions()) {
        router.push(href);
        return;
      }

      document.startViewTransition(
        () =>
          new Promise<void>((resolve) => {
            finishPendingTransition.current = resolve;
            router.push(href, { scroll: false });
          }),
      );
    },
    [pathname, router],
  );

  return <PageTransitionContext.Provider value={navigate}>{children}</PageTransitionContext.Provider>;
}

export function usePageTransition(): NavigateWithTransition {
  const navigate = useContext(PageTransitionContext);
  if (!navigate) throw new Error('usePageTransition must be used inside PageTransitionProvider');
  return navigate;
}
