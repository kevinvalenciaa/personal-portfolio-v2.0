import { THOUGHTS } from '@/config/thoughts';
import { ListItem } from './list-item';

export function ThoughtList() {
  if (THOUGHTS.length === 0) return <p className="text-muted-foreground">Coming soon.</p>;

  return (
    <ul className="flex list-none flex-col gap-4">
      {THOUGHTS.map((thought) => (
        <ListItem key={thought.href} {...thought} />
      ))}
    </ul>
  );
}
