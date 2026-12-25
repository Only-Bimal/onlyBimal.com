import React from "react";
import { GraduationCap, Award } from "lucide-react";
import portfolioData from "@/data/portfolioData.json";
import { cn } from "@/lib/utils";

const EducationSection: React.FC = () => {
  const { education } = portfolioData;

  return (
    <section
      id="education"
      className="hairline-b bg-background content-auto transition-colors duration-200"
    >
      {/* Eyebrow Bar */}
      <div className="hairline-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-2">
          <span className="hud-label text-ink-muted">
            {education.indexLabel}
          </span>
          <span className="hud-label text-ink-faint">{education.metaTag}</span>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20 space-y-14">
        {/* Degrees */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <GraduationCap
              className="h-5 w-5 text-primary-ink"
              aria-hidden="true"
            />
            <h2 className="bp-reveal-heading text-3xl sm:text-4xl text-ink-strong">
              {education.educationHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 classic-card-gap border border-[var(--line-color)] bg-card/50">
            {education.items.map((edu, index) => (
              <article
                key={edu.degree}
                className="classic-grid-cell p-6 sm:p-7 flex flex-col justify-between gap-5 border-b lg:border-b-0 lg:[&:not(:last-child)]:border-r border-[var(--line-color)] last:border-b-0 hover:bg-card transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="font-mono text-[11px] text-primary-ink tabular-nums">
                      0{index + 1}
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-ink-faint">
                      {edu.period}
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold text-ink-strong leading-snug mb-2">
                    {edu.degree}
                  </h3>
                  <p className="text-sm font-medium text-primary-ink mb-3">
                    {edu.institution}
                  </p>
                  {edu.description && (
                    <p className="text-sm leading-relaxed text-ink-muted">
                      {edu.description}
                    </p>
                  )}
                </div>
                <span className="hud-label text-[10px] text-ink-faint pt-3 hairline-t">
                  {edu.location}
                </span>
              </article>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <Award className="h-5 w-5 text-primary-ink" aria-hidden="true" />
            <h2 className="bp-reveal-heading text-3xl sm:text-4xl text-ink-strong">
              {education.certificationsHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 classic-card-gap border border-[var(--line-color)]">
            {education.certifications.map((cert, index) => {
              const hueClass = `hue-${cert.accentKey || "blue"}`;
              return (
                <article
                  key={cert.degree}
                  className={cn(
                    hueClass,
                    "classic-grid-cell p-5 sm:p-6 bg-background hover:bg-card transition-colors border-b border-[var(--line-color)] sm:[&:nth-child(odd)]:border-r lg:[&:nth-child(odd)]:border-r-0 lg:[&:not(:nth-child(3n))]:border-r flex flex-col justify-between gap-4",
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="hud-index-badge">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-ink-faint">
                        {cert.period}
                      </span>
                    </div>
                    <h3 className="text-base font-semibold text-ink-strong leading-snug mb-1">
                      {cert.degree}
                    </h3>
                    <p
                      className="text-xs font-medium"
                      style={{ color: "var(--item-ink)" }}
                    >
                      {cert.institution}
                    </p>
                  </div>
                  <span className="hud-label text-[10px] text-ink-faint">
                    {cert.location}
                  </span>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
