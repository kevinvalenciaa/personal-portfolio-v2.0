import { ActivityGraph } from '@/components/activity/activity-graph';
import { AskAi } from '@/components/site/ask-ai';
import { ListItem } from '@/components/site/list-item';
import { PageHeader } from '@/components/site/page-header';
import { PageShell } from '@/components/site/page-shell';
import { ColorSpotlight, type SpotlitName } from '@/components/site/color-spotlight';
import { SiteFooter } from '@/components/site/site-footer';
import { ROLE_SLUGS, ROLES } from '@/config/experience';
import { personalInfo } from '@/config/personal';

export default function Home() {
  return (
    <PageShell section="personal">
      <PageHeader
        title={personalInfo.name}
        actions={<AskAi />}
        description={[...personalInfo.intro.map((paragraph) => withSpotlights(paragraph)), personalInfo.interests]}
      />

      <div className="py-10 lg:py-12">
        <ActivityGraph />
      </div>

      <div className="flex flex-col gap-10 lg:gap-12">
        <ul className="grid list-none grid-cols-1 gap-4 md:grid-cols-2">
          <ListItem
            title="Thought Experiments"
            description="Notes on personal readings, philosophies, and building agents"
            href="/thoughts"
          />
          <ListItem
            title="Projects"
            description="AI products I've built, from growth agents to content tools"
            href="/projects"
          />
        </ul>

        <section className="flex flex-col gap-4">
          <h2>Work</h2>
          <ul className="flex list-none flex-col gap-4">
            {ROLE_SLUGS.map((slug) => (
              <ListItem
                key={slug}
                title={ROLES[slug].company}
                description={ROLES[slug].title}
                aside={ROLES[slug].period}
                href={ROLES[slug].website.href}
              />
            ))}
          </ul>
        </section>
      </div>

      <SiteFooter />
    </PageShell>
  );
}

const SPOTLIT_NAMES: readonly SpotlitName[] = [personalInfo.school, personalInfo.employer];

/** Lights up each of the school and employer in its own colours wherever the text names them. */
function withSpotlights(text: string) {
  const nameAlternatives = SPOTLIT_NAMES.map(({ name }) => escapeRegExp(name)).join('|');
  // A capturing split keeps each matched name in the result, between the text around it.
  const parts = text.split(new RegExp(`(${nameAlternatives})`));

  return parts.map((part, index) => {
    const spotlit = SPOTLIT_NAMES.find(({ name }) => name === part);
    return spotlit ? <ColorSpotlight key={index} {...spotlit} /> : part;
  });
}

function escapeRegExp(text: string) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
