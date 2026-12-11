export type CaseStudySlug = 'echos' | 'redrover';

export type CaseStudyStat = {
  value: string;
  label: string;
};

export type CaseStudyMedia = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Screenshots get a bordered frame; graphics already carry their own shadows and sit on a muted panel. */
  kind: 'screenshot' | 'graphic';
};

export type CaseStudyChapter = {
  title: string;
  bullets: string[];
  media: CaseStudyMedia[];
};

export type CaseStudyCover = {
  logo: string;
  /** Top and bottom stops of the cover's brand-tinted gradient. */
  tint: [string, string];
};

export type CaseStudy = {
  slug: CaseStudySlug;
  name: string;
  company: string;
  role: string;
  year: string;
  oneLiner: string;
  headline: string;
  summary: string;
  cover: CaseStudyCover;
  stats: CaseStudyStat[];
  chapters: CaseStudyChapter[];
};

const ECHOS: CaseStudy = {
  slug: 'echos',
  name: 'Echos',
  company: 'Clover Labs',
  role: 'Software Engineer',
  year: '2026',
  oneLiner: 'Agentic creative engine that turns one winning video into hundreds of on-brand variants.',
  headline: 'One winning video. Hundreds of on-brand variants.',
  summary:
    'Echos is an agentic creative engine for short-form video. Agents find proven formats, branch them into variants, publish across TikTok and Instagram, and let performance signals pick what runs next.',
  cover: { logo: '/projects/echos/logo.svg', tint: ['#f7f5ff', '#e9e3ff'] },
  stats: [
    { value: '100M+', label: 'Organic views' },
    { value: '~$1', label: 'Effective CPM' },
    { value: '100s', label: 'Variants per winning video' },
  ],
  chapters: [
    {
      title: 'Workflow canvas',
      bullets: [
        'Chain triggers, filters and AI edits into reusable pipelines on a node canvas.',
        'Start from a Vault, a schedule or a webhook. End in Publish.',
      ],
      media: [
        {
          src: '/projects/echos/workflow-builder.webp',
          alt: 'Echos workflow canvas: Imported Post, Remove Caption, Text Overlay, Remix Metadata and Publish nodes chained left to right, next to a palette of starters, filters and actions.',
          width: 2300,
          height: 1686,
          kind: 'screenshot',
        },
      ],
    },
    {
      title: 'Variants',
      bullets: [
        'Branch one source video into hundreds of hook, caption and metadata variants.',
        'Every variant is tagged by hook and opening, so creative tests read cleanly.',
      ],
      media: [
        {
          src: '/projects/echos/variants-fan.webp',
          alt: 'Seven variants of one source video fanned out above a Videos Overview bar.',
          width: 1024,
          height: 1024,
          kind: 'graphic',
        },
        {
          src: '/projects/echos/variant-signals.webp',
          alt: 'A variant tagged by colors, opening and hook, with its engagement trending up 9.4%.',
          width: 948,
          height: 819,
          kind: 'graphic',
        },
      ],
    },
    {
      title: 'Campaigns',
      bullets: [
        'Each campaign carries a goal, a budget and a delivery mode: Performance+ or Guaranteed Views.',
        'Views, spend and effective CPM roll up per campaign.',
      ],
      media: [
        {
          src: '/projects/echos/campaigns.webp',
          alt: 'Echos campaigns dashboard with total views, amount spent and effective CPM above a table of campaigns.',
          width: 2400,
          height: 1707,
          kind: 'screenshot',
        },
      ],
    },
    {
      title: 'Closed loop',
      bullets: [
        'Agents post to a fleet of TikTok and Instagram accounts, up to 3x a day each.',
        'Performance signals from every post decide the next batch of creative.',
      ],
      media: [
        {
          src: '/projects/echos/post-schedule.webp',
          alt: 'A weekly posting calendar with posted and draft videos for Monday and Tuesday.',
          width: 1024,
          height: 805,
          kind: 'graphic',
        },
      ],
    },
  ],
};

const REDROVER: CaseStudy = {
  slug: 'redrover',
  name: 'RedRover',
  company: 'Clover Labs',
  role: 'Software Engineer',
  year: '2026',
  oneLiner: 'AI search agents that rank brands on Google and get them cited by ChatGPT.',
  headline: 'Rank on Google. Get cited by AI.',
  summary:
    'RedRover is an AI search platform. Agents publish content, join Reddit conversations and track citations, so brands rank on Google and show up in ChatGPT, Claude, Gemini and Perplexity answers.',
  cover: { logo: '/projects/redrover/logo.png', tint: ['#fff8f2', '#ffe8d6'] },
  stats: [
    { value: '60K+', label: 'Articles published' },
    { value: '205M+', label: 'Organic impressions' },
    { value: '$40M+', label: 'Revenue driven' },
  ],
  chapters: [
    {
      title: 'One view of organic growth',
      bullets: [
        'Published posts, impressions, organic traffic and attributed revenue on one dashboard.',
        'A daily posting streak shows the agents shipping every day.',
      ],
      media: [
        {
          src: '/projects/redrover/overview.webp',
          alt: 'RedRover overview with published posts, impressions, organic traffic and attributed revenue above an impressions chart.',
          width: 2400,
          height: 1707,
          kind: 'screenshot',
        },
      ],
    },
    {
      title: 'SEO and Reddit',
      bullets: [
        'Agents publish keyword-targeted articles and join the Reddit threads buyers read.',
        'Every ranked post is tracked by subreddit, ownership and traffic value.',
      ],
      media: [
        {
          src: '/projects/redrover/seo-rankings.webp',
          alt: 'RedRover SEO rankings table of ranked Reddit posts with subreddit, ownership, status and traffic value.',
          width: 2400,
          height: 1707,
          kind: 'screenshot',
        },
      ],
    },
    {
      title: 'AI search',
      bullets: [
        'Tracks AI visits, mention rate, citation rate and share of voice.',
        'Shows which sources LLMs cite, so new content targets the gaps.',
      ],
      media: [
        {
          src: '/projects/redrover/llm-rankings.webp',
          alt: 'RedRover LLM rankings with AI visits, mention rate, citation rate and share of voice above a metrics chart.',
          width: 2400,
          height: 1707,
          kind: 'screenshot',
        },
      ],
    },
  ],
};

export const CASE_STUDIES: Record<CaseStudySlug, CaseStudy> = {
  echos: ECHOS,
  redrover: REDROVER,
};

export const CASE_STUDY_SLUGS = Object.keys(CASE_STUDIES) as CaseStudySlug[];

function isCaseStudySlug(slug: string): slug is CaseStudySlug {
  return CASE_STUDY_SLUGS.includes(slug as CaseStudySlug);
}

export function findCaseStudy(slug: string): CaseStudy | undefined {
  return isCaseStudySlug(slug) ? CASE_STUDIES[slug] : undefined;
}

export function nextCaseStudy(current: CaseStudy): CaseStudy {
  const nextIndex = (CASE_STUDY_SLUGS.indexOf(current.slug) + 1) % CASE_STUDY_SLUGS.length;
  return CASE_STUDIES[CASE_STUDY_SLUGS[nextIndex]];
}
