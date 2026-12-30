import { SmartLink } from './smart-link';

type ListItemProps = {
  title: string;
  description: string;
  /** Without one, the item is listed but not clickable. */
  href?: string;
  /** Set at the right end of the title's line, such as a date range. */
  aside?: string;
};

export function ListItem({ title, description, href, aside }: ListItemProps) {
  const content = (
    <>
      <div className="flex items-baseline justify-between gap-4">
        <p className="text-foreground transition-colors group-hover/list-item:text-muted-foreground">{title}</p>
        {aside && <p className="shrink-0 text-muted-foreground">{aside}</p>}
      </div>
      <p className="text-muted-foreground">{description}</p>
    </>
  );

  return (
    <li>
      {href ? (
        <SmartLink
          href={href}
          className="group/list-item flex flex-col rounded-md ring-offset-2 ring-offset-background outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
        >
          {content}
        </SmartLink>
      ) : (
        <div className="flex flex-col">{content}</div>
      )}
    </li>
  );
}
