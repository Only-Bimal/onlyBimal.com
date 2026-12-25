import React from "react";
import Navbar from "@/themes/classic/Navbar";
import HeroSection from "@/themes/classic/HeroSection";
import AboutSection from "@/themes/classic/AboutSection";
import ExperienceSection from "@/themes/classic/ExperienceSection";
import SkillsSection from "@/themes/classic/SkillsSection";
import EducationSection from "@/themes/classic/EducationSection";
import ContactSection from "@/themes/classic/ContactSection";
import Footer from "@/themes/classic/Footer";

const ClassicIndex: React.FC = () => {
  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-200">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <SkillsSection />
      <EducationSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default ClassicIndex;
