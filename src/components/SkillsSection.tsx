import React from "react";
import portfolioData from "@/data/portfolioData.json";
import { cn } from "@/lib/utils";

const SkillsSection: React.FC = () => {
  const { skills } = portfolioData;

  return (
    <section
      id="skills"
      className="hairline-b bg-background content-auto transition-colors duration-200"
    >
      {/* Eyebrow Bar */}
      <div className="hairline-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-2">
          <span className="hud-label text-ink-muted">{skills.indexLabel}</span>
          <span className="hud-label text-ink-faint">{skills.metaTag}</span>
        </div>
      </div>

      {/* Heading */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-14 md:pt-20 pb-10">
        <h2 className="bp-reveal-heading text-4xl sm:text-5xl md:text-6xl leading-[1.03] text-ink-strong">
          {skills.sectionTitle}
        </h2>
      </div>

      {/* 4-Column Hairline Skill Matrix */}
      <div className="hairline-t">
        <div className="container mx-auto px-0 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 classic-card-gap border-x border-[var(--line-color)]">
            {skills.categories.map((category, index) => {
              const num = String(index + 1).padStart(2, "0");
              const hueClass = `hue-${category.accentKey || "blue"}`;

              return (
                <article
                  key={category.title}
                  className={cn(
                    hueClass,
                    "bp-reveal classic-grid-cell flex flex-col justify-between bg-background hover:bg-card transition-colors duration-150 border-b border-[var(--line-color)] sm:[&:nth-child(odd)]:border-r lg:[&:not(:last-child)]:border-r",
                  )}
                  style={{ transitionDelay: `${index * 65}ms` }}
                >
                  <div className="px-6 py-4 hairline-b flex items-center justify-between gap-2 bg-surface-sunken/60">
                    <span className="hud-index-badge">{num}</span>
                    <span className="hud-label text-[10px] text-ink-faint">
                      {category.code}
                    </span>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between gap-6">
                    <h3
                      className="text-xl font-semibold leading-snug"
                      style={{ color: "var(--item-ink)" }}
                    >
                      {category.title}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill) => (
                        <span
                          key={skill}
                          className="hud-tag text-foreground hover:bg-invert hover:text-invert-foreground hover:border-invert transition-colors"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
