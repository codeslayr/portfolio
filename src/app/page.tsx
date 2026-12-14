import { portfolioData } from "@/data/portfolio";
import { HeaderNav } from "@/components/primitives/HeaderNav";
import { MotionProvider } from "@/components/primitives/MotionProvider";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { Capabilities } from "@/components/sections/Capabilities";
import { EducationSection } from "@/components/sections/EducationSection";
import { ContactFooter } from "@/components/sections/ContactFooter";

export default function HomePage() {
  return (
    <MotionProvider>
      <div className="architectural-backdrop relative min-h-dvh">
        <div
          aria-hidden="true"
          className="architectural-grid pointer-events-none absolute inset-x-0 top-0 h-[760px]"
        />
        <HeaderNav
          wordmark={portfolioData.profile.wordmark}
          items={portfolioData.navigation}
          resumeUrl={portfolioData.profile.resumeUrl}
        />
        <main id="main-content" className="relative z-10">
          <Hero
            profile={portfolioData.profile}
            workbenchScenarios={portfolioData.workbenchScenarios}
          />
          <Projects projects={portfolioData.projects} />
          <Experience experience={portfolioData.experience} />
          <Capabilities
            skillGroups={portfolioData.skillGroups}
            workflow={portfolioData.engineeringWorkflow}
            githubHandle={portfolioData.profile.githubHandle}
          />
          <EducationSection education={portfolioData.education} />
        </main>
        <ContactFooter profile={portfolioData.profile} />
      </div>
    </MotionProvider>
  );
}
