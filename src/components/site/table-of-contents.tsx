'use client';

import * as Tooltip from '@radix-ui/react-tooltip';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import type { ArticleHeading } from './prose';

// A heading becomes current once it scrolls into the top third of the window.
const ACTIVE_LINE_RATIO = 1 / 3;

function useActiveHeading(headings: readonly ArticleHeading[]) {
  const [activeId, setActiveId] = useState(headings[0]?.id);

  useEffect(() => {
    let frame = 0;

    function updateActiveHeading() {
      const activeLine = window.innerHeight * ACTIVE_LINE_RATIO;
      const passed = headings.filter(({ id }) => {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        return top !== undefined && top <= activeLine;
      });
      setActiveId((passed.at(-1) ?? headings[0])?.id);
    }

    function scheduleUpdate() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updateActiveHeading);
    }

    updateActiveHeading();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [headings]);

  return activeId;
}

/** One dash per section in the bottom-right corner; the current section's dash is inked in. */
export function TableOfContents({ headings }: { headings: readonly ArticleHeading[] }) {
  const activeId = useActiveHeading(headings);

  return (
    <Tooltip.Provider delayDuration={0} skipDelayDuration={300}>
      <nav aria-label="Sections" className="fixed right-4 bottom-4 z-20 hidden flex-col items-end gap-0.5 lg:flex">
        {headings.map((heading) => (
          <Tooltip.Root key={heading.id}>
            <Tooltip.Trigger asChild>
              <a
                href={`#${heading.id}`}
                aria-label={heading.title}
                aria-current={heading.id === activeId ? 'location' : undefined}
                className="rounded-full p-px ring-ring/50 ring-offset-1 outline-none focus-visible:ring-2"
              >
                <span
                  className={cn(
                    'block h-0.5 w-4 rounded-full transition-colors duration-200',
                    heading.id === activeId ? 'bg-foreground/60' : 'bg-border',
                  )}
                />
              </a>
            </Tooltip.Trigger>
            <Tooltip.Portal>
              <Tooltip.Content
                side="left"
                sideOffset={8}
                className="z-50 rounded-md border bg-popover px-2 py-1 text-xs text-popover-foreground shadow-md shadow-black/5"
              >
                {heading.title}
              </Tooltip.Content>
            </Tooltip.Portal>
          </Tooltip.Root>
        ))}
      </nav>
    </Tooltip.Provider>
  );
}
