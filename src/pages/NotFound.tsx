import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { ArrowLeft } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import SkinToggle from "@/components/SkinToggle";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    const description = document.querySelector('meta[name="description"]');
    const ogTitle = document.querySelector('meta[property="og:title"]');
    const ogDescription = document.querySelector('meta[property="og:description"]');
    const previous = {
      description: description?.getAttribute("content"),
      ogTitle: ogTitle?.getAttribute("content"),
      ogDescription: ogDescription?.getAttribute("content"),
    };

    description?.setAttribute(
      "content",
      "The page you requested could not be found on Bimal's portfolio website.",
    );
    ogTitle?.setAttribute("content", "Page Not Found | Bimal");
    ogDescription?.setAttribute(
      "content",
      "The page you requested could not be found on Bimal's portfolio website.",
    );

    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );

    return () => {
      if (previous.description) {
        description?.setAttribute("content", previous.description);
      }
      if (previous.ogTitle) {
        ogTitle?.setAttribute("content", previous.ogTitle);
      }
      if (previous.ogDescription) {
        ogDescription?.setAttribute("content", previous.ogDescription);
      }
    };
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors duration-200">
      <Helmet>
        <title>Page Not Found | Bimal</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <header
        className="h-[49px] hairline-b flex items-stretch justify-end"
        style={{ backgroundColor: "var(--nav-bg)" }}
      >
        <SkinToggle className="w-12 h-full hairline-l" />
        <ThemeToggle className="w-12 h-full hairline-l" />
      </header>

      <main className="flex-1 flex items-center justify-center p-6">
        <div className="hairline-box bg-card p-10 sm:p-14 text-center max-w-md w-full">
          <div className="hud-label text-primary-ink mb-4">Error / 404</div>
          <h1 className="font-display text-6xl sm:text-7xl font-bold text-ink-strong mb-4">
            404
          </h1>
          <p className="text-sm sm:text-base text-ink-muted mb-8">
            Oops! The page you requested could not be found.
          </p>
          <Link to="/" className="hud-btn-primary">
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Return to Home</span>
          </Link>
        </div>
      </main>
    </div>
  );
};

export default NotFound;
