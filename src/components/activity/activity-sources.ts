import type { ComponentType } from 'react';

import { ClaudeIcon, GithubIcon } from '@/components/brand-icons';

export type ActivitySourceId = 'github' | 'claude';

export type ActivitySource = {
  Icon: ComponentType<{ size?: number }>;
  iconClassName: string;
  /** Screen-reader label of the toggle that switches to this source. */
  showLabel: string;
  /** Colors for intensity levels 0 to 4. */
  palette: readonly string[];
  describeCount: (count: number) => string;
};

const EMPTY_DAY_COLOR = '#ebedf0';
const compactNumber = new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 });

export const ACTIVITY_SOURCES: Record<ActivitySourceId, ActivitySource> = {
  github: {
    Icon: GithubIcon,
    iconClassName: 'text-muted-foreground group-hover:text-foreground',
    showLabel: 'Show GitHub contributions',
    palette: [EMPTY_DAY_COLOR, '#c4c8cf', '#8b929c', '#5c636e', '#2d3340'],
    describeCount: (count) => `${count.toLocaleString('en-US')} contribution${count === 1 ? '' : 's'}`,
  },
  claude: {
    Icon: ClaudeIcon,
    iconClassName: 'text-[#d97757] group-hover:text-[#c15f3c]',
    showLabel: 'Show Claude Code tokens',
    palette: [EMPTY_DAY_COLOR, '#f6ddd3', '#eeb8a3', '#e48f71', '#d97757'],
    describeCount: (tokens) => `${compactNumber.format(tokens)} tokens`,
  },
};

export const NEXT_SOURCE: Record<ActivitySourceId, ActivitySourceId> = {
  github: 'claude',
  claude: 'github',
};
