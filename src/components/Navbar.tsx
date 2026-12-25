import React, { useState, useEffect } from "react";
import { Menu, X, Github, Linkedin, Download } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import ThemeToggle from "@/components/ThemeToggle";
import SkinToggle from "@/components/SkinToggle";
import portfolioData from "@/data/portfolioData.json";
import { cn } from "@/lib/utils";

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  const { brandName, links: navLinks } = portfolioData.navigation;
  const resumeUrl = portfolioData.personal.resumeUrl;
  const githubSocial = portfolioData.contact.socials.find(
    (s) => s.platform === "GitHub",
  );
  const linkedinSocial = portfolioData.contact.socials.find(
    (s) => s.platform === "LinkedIn",
  );

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 120;
      if (window.scrollY < 240) {
        setActiveSection("hero");
        return;
      }

      for (const link of navLinks) {
        const el = document.getElementById(link.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(link.id);
            return;
          }
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [navLinks]);

  return (
    <header
      className="sticky top-0 left-0 right-0 z-50 h-[49px] hairline-b backdrop-blur-md transition-colors duration-200"
      style={{ backgroundColor: "var(--nav-bg)" }}
    >
      <div className="flex h-full w-full items-stretch justify-between">
        {/* Left: Brand Logo */}
        <div className="flex items-stretch">
          <a
            href="#hero"
            className="inline-flex items-center gap-2.5 px-4 sm:px-5 hairline-r text-foreground hover:opacity-75 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <BrandLogo className="h-4 w-auto" />
            <span className="hud-label font-bold text-ink-strong">
              {brandName}
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center px-2 gap-0.5"
          >
            <a
              href="#hero"
              aria-current={activeSection === "hero" ? "page" : undefined}
              className={cn(
                "px-2.5 py-1 hud-label whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                activeSection === "hero"
                  ? "bg-invert text-invert-foreground font-bold"
                  : "text-ink-muted hover:text-ink-strong",
              )}
            >
              Home
            </a>
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "px-2.5 py-1 hud-label whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    isActive
                      ? "bg-invert text-invert-foreground font-bold"
                      : "text-ink-muted hover:text-ink-strong",
                  )}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>
        </div>

        {/* Right: Utility cells + CTA */}
        <div className="flex items-stretch">
          {githubSocial && (
            <a
              href={githubSocial.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={githubSocial.label}
              title="GitHub"
              className="hidden md:flex w-12 items-center justify-center hairline-l text-ink-muted invert-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
          {linkedinSocial && (
            <a
              href={linkedinSocial.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={linkedinSocial.label}
              title="LinkedIn"
              className="hidden md:flex w-12 items-center justify-center hairline-l text-ink-muted invert-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>
          )}

          <SkinToggle className="w-12 h-full hairline-l" />
          <ThemeToggle className="w-12 h-full hairline-l" />

          <a
            href={resumeUrl}
            download
            className="hidden sm:inline-flex items-center justify-center gap-2 px-5 bg-invert text-invert-foreground hover:opacity-85 transition-opacity hud-label font-bold whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            style={{ borderRadius: 0 }}
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? "Close menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            className="flex lg:hidden w-12 items-center justify-center hairline-l text-ink-muted invert-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {isOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <div
        id="mobile-menu"
        className={cn(
          "lg:hidden absolute top-[49px] left-0 right-0 bg-card hairline-b shadow-skin-lg transition-all duration-200 overflow-hidden",
          isOpen
            ? "max-h-[32rem] opacity-100 visible"
            : "max-h-0 opacity-0 invisible pointer-events-none",
        )}
      >
        <nav
          aria-label="Mobile navigation"
          className="flex flex-col divide-y divide-[var(--line-color)]"
        >
          <a
            href="#hero"
            onClick={() => setIsOpen(false)}
            className={cn(
              "px-5 py-3.5 hud-label transition-colors",
              activeSection === "hero"
                ? "bg-invert text-invert-foreground font-bold"
                : "text-foreground hover:bg-muted",
            )}
          >
            Home
          </a>
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={cn(
                "px-5 py-3.5 hud-label transition-colors",
                activeSection === link.id
                  ? "bg-invert text-invert-foreground font-bold"
                  : "text-foreground hover:bg-muted",
              )}
            >
              {link.name}
            </a>
          ))}
          <div className="flex items-center justify-between px-5 py-3 gap-3 bg-surface-sunken">
            <SkinToggle showLabel className="hairline-box px-3 py-1.5" />
            <a
              href={resumeUrl}
              download
              onClick={() => setIsOpen(false)}
              className="hud-btn-primary py-1.5 px-4"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Resume</span>
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
