import type { ReactNode } from 'react';

/** A titled group of list items, two to a row on wider screens. */
export function EntryGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-4">
      <h2>{title}</h2>
      <ul className="grid list-none grid-cols-1 gap-x-4 gap-y-6 md:grid-cols-2">{children}</ul>
    </section>
  );
}
