import Link from 'next/link';
import { Fragment, type ReactNode } from 'react';
import type { Crumb } from '@/config/site-sections';

type HeaderProps = {
  title: ReactNode;
  /** One paragraph, or several set apart from each other. */
  description?: string | readonly ReactNode[];
  /** Pages above this one, starting from home. Each links back, ahead of the title. */
  parents?: readonly Crumb[];
};

type PageHeaderProps = HeaderProps & {
  /** Level with the title, at the right edge of the column. */
  actions?: ReactNode;
};

/** Title with an introduction set apart beneath it, for landing and index pages. */
export function PageHeader({ title, parents, actions, description }: PageHeaderProps) {
  return (
    <header className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-4">
        <HeaderTitle title={title} parents={parents} />
        {actions}
      </div>
      {description && <HeaderDescription description={description} />}
    </header>
  );
}

/** Title with its subtitle set tight beneath it, for article pages. */
export function ArticleHeader({ title, parents, description }: HeaderProps) {
  return (
    <header className="flex flex-col">
      <HeaderTitle title={title} parents={parents} />
      {description && <HeaderDescription description={description} />}
    </header>
  );
}

function HeaderTitle({ title, parents = [] }: Pick<HeaderProps, 'title' | 'parents'>) {
  const isTopLevel = parents.length === 0;
  if (isTopLevel) return <h1>{title}</h1>;

  return (
    <div className="flex flex-wrap gap-x-1.5">
      <nav aria-label="Breadcrumb" className="flex flex-wrap gap-x-1.5">
        {parents.map((crumb) => (
          <Fragment key={crumb.href}>
            <Link href={crumb.href} className="transition-colors hover:text-muted-foreground">
              {crumb.label}
            </Link>
            <span aria-hidden className="text-muted-foreground">
              /
            </span>
          </Fragment>
        ))}
      </nav>
      <h1 className="text-muted-foreground">{title}</h1>
    </div>
  );
}

function HeaderDescription({ description }: { description: string | readonly ReactNode[] }) {
  const paragraphs = typeof description === 'string' ? [description] : description;

  return (
    <div className="flex flex-col gap-4 text-muted-foreground">
      {paragraphs.map((paragraph, index) => (
        // The paragraphs are fixed text that never reorders, so their position is a stable key.
        <p key={index}>{paragraph}</p>
      ))}
    </div>
  );
}
