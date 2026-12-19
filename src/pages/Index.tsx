import { useState } from "react";
import Rails from "@/components/Rails";
import Preloader from "@/components/Preloader";
import HeroSection from "@/components/HeroSection";
import IntroSection from "@/components/IntroSection";
import SkillsSection from "@/components/SkillsSection";
import YouTubeSection from "@/components/YouTubeSection";
import ToolsSection from "@/components/ToolsSection";
import ProjectsSection from "@/components/ProjectsSection";
import AboutSection from "@/components/AboutSection";
import LinkedInArticles from "@/components/LinkedInArticles";
import ContactSection from "@/components/ContactSection";

const Index = () => {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground">
      {!loaded && <Preloader onDone={() => setLoaded(true)} />}
      <Rails />
      <main>
        <HeroSection />
        <IntroSection />
        <SkillsSection />
        <ToolsSection />
        <ProjectsSection />
        <AboutSection />
        <YouTubeSection />
        <LinkedInArticles />
        <ContactSection />
      </main>
    </div>
  );
};

export default Index;
