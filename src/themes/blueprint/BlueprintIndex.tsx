import React from "react";
import Navbar from "@/components/Navbar";
import BlueprintScrollRuler from "@/themes/blueprint/ScrollRuler";
import BlueprintHeroSection from "@/themes/blueprint/HeroSection";
import AboutSection from "@/components/AboutSection";
import HighlightsSection from "@/components/HighlightsSection";
import ExperienceSection from "@/components/ExperienceSection";
import SkillsSection from "@/components/SkillsSection";
import EducationSection from "@/components/EducationSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import { useLenis } from "@/hooks/useLenis";
import { useScrollReveal } from "@/themes/blueprint/useScrollReveal";

const BlueprintIndex: React.FC = () => {
  useLenis(true);
  useScrollReveal(true);

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-200">
      <Navbar />
      <BlueprintScrollRuler />
      <main className="xl:pr-12">
        <BlueprintHeroSection />
        <AboutSection />
        <HighlightsSection />
        <ExperienceSection />
        <SkillsSection />
        <EducationSection />
        <ContactSection />
      </main>
      <div className="xl:pr-12">
        <Footer />
      </div>
    </div>
  );
};

export default BlueprintIndex;
