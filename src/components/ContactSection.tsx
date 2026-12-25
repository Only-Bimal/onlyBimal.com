import React, { useState } from "react";
import {
  Mail,
  Linkedin,
  Github,
  ExternalLink,
  AlertCircle,
  CheckCircle2,
  X,
  ArrowUpRight,
} from "lucide-react";
import portfolioData from "@/data/portfolioData.json";
import { cn } from "@/lib/utils";

const iconMap = {
  Mail,
  Linkedin,
  Github,
};

type FormField = "name" | "email" | "message";

interface FormStatus {
  type: "error" | "info";
  title: string;
  message: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ContactSection: React.FC = () => {
  const { contact } = portfolioData;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<FormField, string>>>({});
  const [formStatus, setFormStatus] = useState<FormStatus | null>(null);
  const [preparedMailtoUrl, setPreparedMailtoUrl] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const field = e.target.id as FormField;
    const value = e.target.value;

    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    setFieldErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });

    if (formStatus?.type === "error") {
      setFormStatus(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    const nextErrors: Partial<Record<FormField, string>> = {};
    if (!trimmedName) {
      nextErrors.name = "Please enter your name.";
    }
    if (!trimmedEmail) {
      nextErrors.email = "Please enter your email address.";
    } else if (!EMAIL_REGEX.test(trimmedEmail)) {
      nextErrors.email =
        "Please enter a valid email address (for example, you@example.com).";
    }
    if (!trimmedMessage) {
      nextErrors.message = "Please enter a message before continuing.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      setPreparedMailtoUrl(null);
      setFormStatus({
        type: "error",
        title: "Please check your details",
        message:
          Object.keys(nextErrors).length === 1
            ? (Object.values(nextErrors)[0] ?? "Please fix the highlighted field.")
            : "Please fill in all required fields with valid information before opening your email app.",
      });
      const firstInvalidField = (["name", "email", "message"] as FormField[]).find(
        (key) => Boolean(nextErrors[key]),
      );
      if (firstInvalidField) {
        document.getElementById(firstInvalidField)?.focus();
      }
      return;
    }

    setFieldErrors({});

    const mailtoUrl = `mailto:${contact.email}?subject=${encodeURIComponent(
      `Contact from ${trimmedName}`,
    )}&body=${encodeURIComponent(
      `From: ${trimmedName} (${trimmedEmail})\n\nMessage:\n${trimmedMessage}`,
    )}`;

    setPreparedMailtoUrl(mailtoUrl);
    setFormStatus({
      type: "info",
      title: "Opening your default email app",
      message: `A draft addressed to ${contact.email} has been prepared. Your message is not sent until you send it from your email app.`,
    });

    window.location.href = mailtoUrl;
  };

  return (
    <section
      id="contact"
      className="hairline-b bg-background content-auto transition-colors duration-200"
    >
      {/* Eyebrow Bar */}
      <div className="hairline-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-2">
          <span className="hud-label text-ink-muted">{contact.indexLabel}</span>
          <span className="hud-label text-ink-faint">{contact.metaTag}</span>
        </div>
      </div>

      {/* Main Closing CTA + Form Grid */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-0">
          {/* Left: Closing Headline + Channel Rows */}
          <div className="lg:pr-12 flex flex-col justify-between gap-10">
            <div>
              <h2 className="bp-reveal-heading text-4xl sm:text-5xl md:text-6xl leading-[1.03] mb-5 text-ink-strong">
                {contact.ctaHeadline}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-ink-muted max-w-lg">
                {contact.description}
              </p>
            </div>

            <div className="hairline-box bg-card divide-y divide-[var(--line-color)]">
              {contact.socials.map((social) => {
                const IconComponent =
                  iconMap[social.icon as keyof typeof iconMap] || Mail;
                const isExternal = social.url.startsWith("http");

                return (
                  <a
                    key={social.platform}
                    href={social.url}
                    {...(isExternal
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    aria-label={social.label}
                    className="flex items-center justify-between gap-4 px-5 py-4 text-foreground invert-hover group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <IconComponent
                        className="h-4 w-4 shrink-0 text-primary-ink group-hover:text-invert-foreground transition-colors"
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <div className="hud-label text-[10px] opacity-70">
                          {social.platform}
                        </div>
                        <div className="text-sm font-medium truncate">
                          {social.displayText}
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 opacity-60 group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right: Mailto Contact Form */}
          <div className="lg:pl-12 lg:border-l border-[var(--line-color)]">
            <div className="hairline-box bg-card p-6 sm:p-8">
              <div className="flex items-center justify-between pb-4 mb-4 hairline-b">
                <h3 className="text-xl font-semibold text-ink-strong">
                  {contact.form.title}
                </h3>
                <span className="hud-label text-[10px] text-ink-faint">
                  Local Draft
                </span>
              </div>
              <p className="text-xs sm:text-sm text-ink-muted mb-5 leading-relaxed">
                {contact.form.description}
              </p>

              {formStatus && (
                <div
                  role={formStatus.type === "error" ? "alert" : "status"}
                  aria-live={formStatus.type === "error" ? "assertive" : "polite"}
                  className={cn(
                    "mb-5 border-l-2 p-4 flex items-start gap-3 text-sm bg-surface-sunken",
                    formStatus.type === "error"
                      ? "border-destructive text-foreground"
                      : "border-primary text-foreground",
                  )}
                >
                  {formStatus.type === "error" ? (
                    <AlertCircle
                      className="h-4 w-4 text-destructive shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  ) : (
                    <CheckCircle2
                      className="h-4 w-4 text-primary-ink shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  )}
                  <div className="flex-1 space-y-1">
                    <p className="font-semibold text-ink-strong">
                      {formStatus.title}
                    </p>
                    <p className="text-ink-muted text-xs sm:text-sm">
                      {formStatus.message}
                    </p>
                    {formStatus.type === "info" && preparedMailtoUrl && (
                      <p className="pt-1 text-xs text-ink-muted">
                        Email app didn&apos;t open?{" "}
                        <a
                          href={preparedMailtoUrl}
                          className="font-semibold underline hover:no-underline text-primary-ink"
                        >
                          Open your email client directly
                        </a>{" "}
                        or email{" "}
                        <a
                          href={`mailto:${contact.email}`}
                          className="font-semibold underline hover:no-underline text-primary-ink"
                        >
                          {contact.email}
                        </a>
                        .
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => setFormStatus(null)}
                    aria-label="Dismiss notification"
                    className="p-1 opacity-70 hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div>
                  <label
                    htmlFor="name"
                    className="block hud-label text-ink-muted mb-1.5"
                  >
                    Name{" "}
                    <span className="text-destructive" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    aria-required="true"
                    aria-invalid={Boolean(fieldErrors.name)}
                    aria-describedby={fieldErrors.name ? "name-error" : undefined}
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={cn(
                      "skin-input",
                      fieldErrors.name && "skin-input-error",
                    )}
                    placeholder={contact.form.namePlaceholder}
                  />
                  {fieldErrors.name && (
                    <p
                      id="name-error"
                      className="mt-1.5 text-xs font-medium text-destructive"
                    >
                      {fieldErrors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block hud-label text-ink-muted mb-1.5"
                  >
                    Email{" "}
                    <span className="text-destructive" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    aria-required="true"
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={fieldErrors.email ? "email-error" : undefined}
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={cn(
                      "skin-input",
                      fieldErrors.email && "skin-input-error",
                    )}
                    placeholder={contact.form.emailPlaceholder}
                  />
                  {fieldErrors.email && (
                    <p
                      id="email-error"
                      className="mt-1.5 text-xs font-medium text-destructive"
                    >
                      {fieldErrors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block hud-label text-ink-muted mb-1.5"
                  >
                    Message{" "}
                    <span className="text-destructive" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <textarea
                    id="message"
                    required
                    aria-required="true"
                    aria-invalid={Boolean(fieldErrors.message)}
                    aria-describedby={
                      fieldErrors.message ? "message-error" : undefined
                    }
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className={cn(
                      "skin-input resize-y",
                      fieldErrors.message && "skin-input-error",
                    )}
                    placeholder={contact.form.messagePlaceholder}
                  />
                  {fieldErrors.message && (
                    <p
                      id="message-error"
                      className="mt-1.5 text-xs font-medium text-destructive"
                    >
                      {fieldErrors.message}
                    </p>
                  )}
                </div>

                <button type="submit" className="hud-btn-primary w-full py-3">
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{contact.form.submitButtonText}</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
