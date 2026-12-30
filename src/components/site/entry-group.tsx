import type { ReactNode } from 'react';

/** A titled, single-column list of list items. */
export function EntryGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-4">
      <h2>{title}</h2>
      <EntryList>{children}</EntryList>
    </section>
  );
}

/** A single-column list of list items. */
export function EntryList({ children }: { children: ReactNode }) {
  return <ul className="flex list-none flex-col gap-4">{children}</ul>;
}
