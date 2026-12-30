import type { ComponentType } from 'react';

import { ClaudeIcon, GithubIcon } from '@/components/brand-icons';

export type ActivitySourceId = 'github' | 'claude';

export type ActivitySource = {
  name: string;
  Icon: ComponentType<{ size?: number }>;
  iconClassName: string;
  /** Colors for intensity levels 0 to 4. */
  palette: readonly string[];
  describeCount: (count: number) => string;
};

const EMPTY_DAY_COLOR = '#ebedf0';
const compactNumber = new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 });

export const ACTIVITY_SOURCES: Record<ActivitySourceId, ActivitySource> = {
  github: {
    name: 'GitHub',
    Icon: GithubIcon,
    iconClassName: 'text-muted-foreground',
    palette: [EMPTY_DAY_COLOR, '#c4c8cf', '#8b929c', '#5c636e', '#2d3340'],
    describeCount: (count) => `${count.toLocaleString('en-US')} contribution${count === 1 ? '' : 's'}`,
  },
  claude: {
    name: 'Claude Code',
    Icon: ClaudeIcon,
    iconClassName: 'text-[#d97757]',
    palette: [EMPTY_DAY_COLOR, '#f6ddd3', '#eeb8a3', '#e48f71', '#d97757'],
    describeCount: (tokens) => `${compactNumber.format(tokens)} tokens`,
  },
};
