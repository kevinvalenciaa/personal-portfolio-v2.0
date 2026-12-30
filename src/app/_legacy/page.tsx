import HeroHeader from "@/components/sections/HeroHeader";
import Experiences from "@/components/sections/Experiences";
import Projects from "@/components/sections/Projects";
import BlogsSection from "@/components/sections/Blogs";
import Footer from "@/components/sections/NewsletterFooter";
import { FadeInSection } from "@/components/ui/fade-in-section";
import { PageTransitionProvider } from "@/components/page-transition/page-transition-provider";
import "./legacy.css";

// The previous homepage. The underscore keeps this folder out of routing; rename it to serve these pages again.
export default function LegacyHome() {
  return (
    <PageTransitionProvider>
      <main className="min-h-screen bg-background dashed-border-container">
        <div className="dashed-content-lines" aria-hidden="true" />
        <div className="max-w-[690px] mx-2 sm:mx-8 md:mx-auto relative">
          <HeroHeader />
          <FadeInSection delay={1.2}>
            <Experiences />
          </FadeInSection>
          <FadeInSection>
            <Projects />
          </FadeInSection>
          <FadeInSection>
            <BlogsSection />
          </FadeInSection>
          <FadeInSection>
            <Footer />
          </FadeInSection>
        </div>
      </main>
    </PageTransitionProvider>
  );
}
