import React, { useState } from "react";
import { Check, Copy, ArrowUpRight, Download } from "lucide-react";
import portfolioData from "@/data/portfolioData.json";

const AboutSection: React.FC = () => {
  const { about, personal, contact } = portfolioData;
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${personal.email}`;
    }
  };

  return (
    <section id="about" className="hairline-b bg-background transition-colors duration-200">
      {/* Eyebrow Bar */}
      <div className="hairline-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-2">
          <span className="hud-label text-ink-muted">{about.indexLabel}</span>
          <span className="hud-label text-ink-faint">{about.metaTag}</span>
        </div>
      </div>

      {/* Main Intro Grid */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-0">
          <div className="lg:col-span-2 lg:pr-12">
            <h2 className="bp-reveal-heading text-4xl sm:text-5xl md:text-6xl leading-[1.03] mb-6 text-ink-strong">
              {about.headline}
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-ink-muted mb-5 max-w-3xl">
              {about.intro}
            </p>
            <div className="space-y-3 max-w-3xl mb-8">
              {about.additionalParagraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-sm sm:text-base leading-relaxed text-ink-muted"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Action / Quick Links Strip (mirrors ArtCraft share strip) */}
            <div className="inline-flex flex-wrap items-stretch hairline-box overflow-hidden bg-card">
              <span className="hud-label px-3.5 py-2.5 text-ink-faint hairline-r flex items-center">
                Connect
              </span>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="hud-label px-3.5 py-2.5 text-foreground invert-hover hairline-r inline-flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
              {contact.socials
                .filter((s) => s.url.startsWith("http"))
                .map((social) => (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hud-label px-3.5 py-2.5 text-foreground invert-hover hairline-r inline-flex items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span>{social.platform}</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                ))}
              <a
                href={personal.resumeUrl}
                download
                className="hud-label px-3.5 py-2.5 text-foreground invert-hover inline-flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>PDF</span>
              </a>
            </div>
          </div>

          {/* Right: Key Areas Hairline Panel */}
          <aside className="lg:pl-10 lg:border-l border-[var(--line-color)] flex flex-col justify-between gap-8">
            <div className="hairline-box bg-card p-6">
              <div className="flex items-center justify-between pb-4 mb-5 hairline-b">
                <h3 className="hud-label font-bold text-ink-strong">
                  {about.keyAreasTitle}
                </h3>
                <span className="hud-label text-ink-faint">
                  0{about.keyAreas.length}
                </span>
              </div>
              <ul className="divide-y divide-[var(--line-color)]">
                {about.keyAreas.map((area, index) => (
                  <li
                    key={index}
                    className="py-3 first:pt-0 last:pb-0 flex items-start gap-3 text-sm text-foreground"
                  >
                    <span className="font-mono text-[11px] text-primary-ink mt-0.5 tabular-nums">
                      0{index + 1}
                    </span>
                    <span className="leading-snug">{area}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-2 hairline-box bg-surface-sunken divide-x divide-[var(--line-color)]">
              <div className="p-4">
                <div className="font-display text-3xl font-bold text-ink-strong leading-none mb-1.5">
                  15+
                </div>
                <div className="hud-label text-[10px] text-ink-faint">
                  Years Experience
                </div>
              </div>
              <div className="p-4">
                <div className="font-display text-3xl font-bold text-ink-strong leading-none mb-1.5">
                  05
                </div>
                <div className="hud-label text-[10px] text-ink-faint">
                  Certifications
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
