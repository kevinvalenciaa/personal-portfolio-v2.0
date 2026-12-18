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
  status: 'Live' | 'Building';
  company: string;
  role: string;
  year: string;
  headline: string;
  summary: string;
  cover: CaseStudyCover;
  stats: CaseStudyStat[];
  chapters: CaseStudyChapter[];
};

const ECHOS: CaseStudy = {
  slug: 'echos',
  name: 'Echos',
  status: 'Live',
  company: 'Clover Labs',
  role: 'Software Engineer',
  year: '2026',
  headline: 'One winning video. Hundreds of on-brand variants.',
  summary:
    'Generate Millions of Views with AI. Echos uses AI agents to create, remix & mass-publish short-form content across hundreds of TikTok and Instagram accounts.',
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
  status: 'Live',
  company: 'Clover Labs',
  role: 'Software Engineer',
  year: '2026',
  headline: 'Rank on Google. Get cited by AI.',
  // A no-break space keeps the dash from wrapping onto its own line.
  summary:
    'Rank #1 in AI Search. RedRover’s AI agents crawl the live web and mass-publish content\u00a0— helping brands rank across Google, ChatGPT, and Reddit. Powered by RoverFox, our own cloud browser and proxy fleet.',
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
        'Every number is refreshed by daily crawls of Google, ChatGPT, Gemini and Reddit.',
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
      title: 'RoverFox: browsers for agents',
      bullets: [
        'Our own cloud of Camoufox and Brave browsers that agents drive over Playwright, autoscaled across AWS regions on live capacity.',
        'Every session keeps one identity: a real device fingerprint, a geo-matched residential IP, and cookies and storage that persist between runs.',
        'Sessions are routed by region and load, workers drain before scale-in, and every browser streams a live view.',
      ],
      media: [
        {
          src: '/projects/redrover/roverfox-session.webp',
          alt: 'Illustration of a RoverFox browser session: Camoufox on a macOS fingerprint, a residential proxy in Austin, Texas, WebRTC and timezone matching the proxy, and persisted storage.',
          width: 648,
          height: 660,
          kind: 'graphic',
        },
        {
          src: '/projects/redrover/roverfox-fleet.webp',
          alt: 'Illustration of the RoverFox browser fleet: Mac and Linux workers in us-east-2 and ca-central-1, each running Camoufox and Brave browsers, with one worker draining.',
          width: 650,
          height: 634,
          kind: 'graphic',
        },
      ],
    },
    {
      title: 'Search the live web',
      bullets: [
        'Runs tracked prompts through ChatGPT and Gemini every day and parses each answer’s cited sources into citation rate and share of voice.',
        'Captures AI answers and Google results in real browsers from any US location, with the source panel as proof.',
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
    {
      title: 'Crawling Reddit and the web',
      bullets: [
        'Re-crawls every ranked thread on a freshness schedule: every 4 hours while it is new, weekly once it settles.',
        'Sticky residential sessions and adaptive backoff keep crawls polite and reliable at tens of thousands of requests a run.',
        'Crawls brand sites into LLM-ready markdown and matches new threads to each brand with embeddings and pgvector.',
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
  ],
};

export const CASE_STUDIES: Record<CaseStudySlug, CaseStudy> = {
  echos: ECHOS,
  redrover: REDROVER,
};

export const CASE_STUDY_SLUGS = Object.keys(CASE_STUDIES) as CaseStudySlug[];

export function caseStudyHref(slug: CaseStudySlug) {
  return `/projects/${slug}`;
}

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
