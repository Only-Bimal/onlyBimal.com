import React from "react";
import { MapPin, Calendar } from "lucide-react";
import portfolioData from "@/data/portfolioData.json";
import { cn } from "@/lib/utils";

const ExperienceSection: React.FC = () => {
  const { experience } = portfolioData;

  return (
    <section
      id="experience"
      className="hairline-b bg-background content-auto transition-colors duration-200"
    >
      {/* Eyebrow Bar */}
      <div className="hairline-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-2">
          <span className="hud-label text-ink-muted">
            {experience.indexLabel}
          </span>
          <span className="hud-label text-ink-faint">{experience.metaTag}</span>
        </div>
      </div>

      {/* Heading */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-14 md:pt-20 pb-10">
        <h2 className="bp-reveal-heading text-4xl sm:text-5xl md:text-6xl leading-[1.03] text-ink-strong">
          {experience.sectionTitle}
        </h2>
      </div>

      {/* Numbered Hairline Card Grid */}
      <div className="hairline-t">
        <div className="container mx-auto px-0 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 classic-card-gap border-x border-[var(--line-color)]">
            {experience.items.map((exp, index) => {
              const num = String(index + 1).padStart(2, "0");
              const hueClass = `hue-${exp.accentKey || "blue"}`;
              const isLeadRole = index === 0;

              return (
                <article
                  key={`${exp.company}-${exp.period}`}
                  className={cn(
                    hueClass,
                    "bp-reveal classic-grid-cell flex flex-col justify-between bg-card/60 hover:bg-card transition-colors duration-150 border-b border-[var(--line-color)] lg:[&:nth-child(odd)]:border-r",
                    isLeadRole && "lg:col-span-2 lg:!border-r-0",
                  )}
                  style={{ transitionDelay: `${(index % 2) * 80}ms` }}
                >
                  {/* Card Top Metadata Strip */}
                  <div className="flex flex-wrap items-center justify-between gap-3 px-6 sm:px-8 py-4 hairline-b bg-surface-sunken/70">
                    <div className="flex items-center gap-3">
                      <span className="hud-index-badge">{num}</span>
                      <span className="hud-label text-ink-muted font-semibold">
                        {exp.company}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[10px] tracking-[0.12em] uppercase text-ink-faint">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3 w-3" aria-hidden="true" />
                        {exp.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3 w-3" aria-hidden="true" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 sm:p-8 flex-1">
                    <h3 className="text-2xl sm:text-3xl leading-tight mb-4">
                      <span className="text-ink-strong">{exp.title}</span>
                      <span
                        className="block sm:inline sm:ml-2 text-lg sm:text-xl font-medium"
                        style={{ color: "var(--item-ink)" }}
                      >
                        / {exp.company}
                      </span>
                    </h3>

                    <div
                      className={cn(
                        "space-y-2.5 text-sm sm:text-[15px] leading-relaxed text-ink-muted",
                        isLeadRole && "max-w-4xl",
                      )}
                    >
                      {exp.description.map((line, i) => {
                        const isBullet =
                          isLeadRole &&
                          i >= 2 &&
                          i <= 5;
                        if (isBullet) {
                          return (
                            <div key={i} className="flex items-start gap-2.5 pl-1">
                              <span
                                className="mt-2 h-1.5 w-1.5 shrink-0"
                                style={{ backgroundColor: "var(--item-ink)" }}
                                aria-hidden="true"
                              />
                              <span>{line}</span>
                            </div>
                          );
                        }
                        return <p key={i}>{line}</p>;
                      })}
                    </div>
                  </div>

                  {/* Card Footer Tags */}
                  {exp.tags && exp.tags.length > 0 && (
                    <div className="px-6 sm:px-8 py-4 hairline-t flex flex-wrap gap-2">
                      {exp.tags.map((tag) => (
                        <span key={tag} className="hud-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
