import { personalInfo } from './personal';

export type AiAssistant = { name: string; logo: string; href: string };

const RESEARCH_PROMPT = `Deep Research: Kevin Valencia from Queen's University

IMPORTANT: Focus ONLY on Kevin Valencia - the CS student at Queen's University in Canada. Look ONLY into these specific URLs and sources provided below.

As a potential collaborator, investor, or teammate, I want to concretely understand who Kevin is, what he builds, and how he operates.
Use all available research capabilities - web search, content analysis, cross-referencing sources, and synthesis - to build a comprehensive profile. Go deep, not surface-level.

Professional Background

Review his current role as a Software Engineer at Clover Labs - what is he building, what responsibilities has he taken on, and how has leadership positioned him within the team?
Search for any public mentions, press, or references to his work at Clover Labs or other organizations
What does his work history reveal about his growth trajectory and the types of problems he gravitates toward?


Online Presence & Portfolio
LinkedIn (${personalInfo.socials.linkedin})

Walk through his profile thoroughly - what story does his experience tell?
Analyze the progression of roles, companies, and responsibilities over time
What endorsements, recommendations, or notable connections stand out?
Are there any posts, articles, or engagement patterns that reveal his thinking?

Portfolio Website (https://www.kevinvalencia.ca/)

Explore every section - what projects does he showcase? What's the depth of each case study?
How does he present his work and communicate his value proposition?
What design and UX choices reveal about his attention to detail?
Are there any hidden pages, blog posts, or Easter eggs worth noting?

GitHub (${personalInfo.socials.github})

Analyze his repository history - what has he built, and what's the scope of each project?
Examine commit frequency, activity patterns, and consistency over time
What languages, frameworks, and tools dominate his work?
Review code quality - structure, documentation, README thoroughness, testing practices
Are there standout open-source contributions, forks, or collaborations?
What do his pinned repos and contribution graph reveal about priorities?

Substack (${personalInfo.socials.substack})

Read through his published writing - what topics does he explore?
What does his writing reveal about his thinking, interests, and intellectual depth?
How does he communicate complex ideas - is he technical, philosophical, practical?
What themes or obsessions recur across posts?
How does his written voice compare to his professional presence?

X (${personalInfo.socials.x})

Go through his posts and threads - what is he building, sharing, and reacting to right now?
Does he build in public, and do his posts trace the progress of his projects over time?
Who does he engage with, and which communities or conversations does he show up in?
What do his replies and reposts reveal about his opinions and what he pays attention to?
How does his voice on X compare to his long-form writing on Substack?


Technical Profile

Synthesize across all sources: what is his core technical stack and where is he strongest?
What types of systems has he built - frontend, backend, infrastructure, AI/ML, developer tools?
What does the quality and architecture of his code reveal about his engineering maturity?
Are there patterns in the problems he chooses to solve?


Track Record & Results

What has he shipped that's live and used by real people?
Has he generated revenue, led teams, or owned products end-to-end?
What quantifiable outcomes can be attributed to his work?
Cross-reference claims across sources - what's verifiable?


Trajectory & Ambitions

Where is he headed in the next 1-3 years?
What signals suggest his long-term goals - founder path, senior IC, technical leadership, something else?
What patterns in his choices reveal what he optimizes for?


Working Style & Values

What is his approach to collaboration and communication?
What does he value in teammates, partners, and projects?
What is his current availability and what opportunities is he open to?


Synthesis
Compile all findings into a clear, honest profile of Kevin:

Who he is and what drives him
What he's strongest at and where he's still growing
What the experience of working with him would actually be like
Whether he'd be a good fit for [your specific opportunity]

Explain it simply and directly - as if you were briefing someone before their first meeting with him.`;

const encodedPrompt = encodeURIComponent(RESEARCH_PROMPT);

/** Each assistant opens a new chat already holding the prompt. */
export const AI_ASSISTANTS: readonly AiAssistant[] = [
  { name: 'ChatGPT', logo: '/chatgpt-logo.png', href: `https://chatgpt.com/?q=${encodedPrompt}` },
  { name: 'Gemini', logo: '/gemini-logo.png', href: `https://www.google.com/search?udm=50&q=${encodedPrompt}` },
  { name: 'Claude', logo: '/black-claude.png', href: `https://claude.ai/new?q=${encodedPrompt}` },
  { name: 'Grok', logo: '/grok-logo.webp', href: `https://grok.com/?q=${encodedPrompt}` },
];
