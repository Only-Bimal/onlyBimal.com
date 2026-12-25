import React from "react";
import {
  Workflow,
  Bot,
  Code2,
  Layers,
  GitBranch,
  Users,
} from "lucide-react";
import portfolioData from "@/data/portfolioData.json";
import { cn } from "@/lib/utils";

const iconMap = {
  Workflow,
  Bot,
  Code2,
  Layers,
  GitBranch,
  Users,
};

const HighlightsSection: React.FC = () => {
  const { about } = portfolioData;

  return (
    <section
      id="highlights"
      className="hairline-b bg-background content-auto transition-colors duration-200"
    >
      {/* Eyebrow Bar */}
      <div className="hairline-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-2">
          <span className="hud-label text-ink-muted">
            {about.highlightsIndexLabel}
          </span>
          <span className="hud-label text-ink-faint">
            {about.highlightsMetaTag}
          </span>
        </div>
      </div>

      {/* Section Title Block */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-14 md:pt-20 pb-10">
        <h2 className="bp-reveal-heading text-4xl sm:text-5xl md:text-6xl leading-[1.03] mb-4 text-ink-strong">
          {about.highlightsTitle}{" "}
          <span className="text-primary-ink">{about.highlightsTitleAccent}</span>
        </h2>
        <p className="bp-reveal text-sm sm:text-base text-ink-muted max-w-2xl">
          {about.highlightsSubtitle}
        </p>
      </div>

      {/* 3-Column Hairline Principles Grid */}
      <div className="hairline-t">
        <div className="container mx-auto px-0 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 classic-card-gap border-x border-[var(--line-color)]">
            {about.highlights.map((item, index) => {
              const IconComp =
                iconMap[item.icon as keyof typeof iconMap] || Workflow;
              const num = String(index + 1).padStart(2, "0");
              const hueClass = `hue-${item.accentKey || "blue"}`;

              return (
                <article
                  key={item.title}
                  className={cn(
                    hueClass,
                    "bp-reveal classic-grid-cell p-7 sm:p-8 flex flex-col justify-between bg-background hover:bg-card transition-colors duration-150 border-b border-[var(--line-color)] md:[&:not(:nth-child(2n))]:border-r lg:[&:not(:nth-child(2n))]:border-r-0 lg:[&:not(:nth-child(3n))]:border-r",
                  )}
                  style={{ transitionDelay: `${(index % 3) * 70}ms` }}
                >
                  <div>
                    <div className="flex items-start justify-between mb-8">
                      <div
                        className="h-9 w-9 flex items-center justify-center border"
                        style={{
                          borderColor: "var(--line-strong-color)",
                          color: "var(--item-ink)",
                          borderRadius: "var(--radius-sm)",
                        }}
                      >
                        <IconComp className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-[11px] text-ink-faint tabular-nums">
                        {num}
                      </span>
                    </div>

                    <h3
                      className="text-xl font-semibold mb-2.5 leading-snug"
                      style={{ color: "hsl(var(--ink-strong))" }}
                    >
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-ink-muted">
                      {item.description}
                    </p>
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

export default HighlightsSection;
