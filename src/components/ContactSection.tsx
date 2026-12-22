import React, { useState } from "react";
import {
  Mail,
  Linkedin,
  Github,
  ExternalLink,
  AlertCircle,
  CheckCircle2,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import portfolioData from "@/data/portfolioData.json";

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
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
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
      nextErrors.email = "Please enter a valid email address (for example, you@example.com).";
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
            ? Object.values(nextErrors)[0] ?? "Please fix the highlighted field."
            : "Please fill in all required fields with valid information before opening your email app.",
      });
      const firstInvalidField = (["name", "email", "message"] as FormField[]).find(
        (key) => Boolean(nextErrors[key])
      );
      if (firstInvalidField) {
        document.getElementById(firstInvalidField)?.focus();
      }
      return;
    }

    setFieldErrors({});

    const mailtoUrl = `mailto:${contact.email}?subject=${encodeURIComponent(
      `Contact from ${trimmedName}`
    )}&body=${encodeURIComponent(
      `From: ${trimmedName} (${trimmedEmail})\n\nMessage:\n${trimmedMessage}`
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
    <section id="contact" className="bg-white dark:bg-slate-800 content-auto transition-colors duration-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-title">{contact.sectionTitle}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <p className="text-gray-700 dark:text-slate-300 mb-6 transition-colors">
              {contact.description}
            </p>
            <div className="space-y-4">
              {contact.socials.map((social, index) => {
                const IconComponent = iconMap[social.icon as keyof typeof iconMap] || Mail;
                const isExternal = social.url.startsWith("http");

                return (
                  <a
                    key={index}
                    href={social.url}
                    {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    aria-label={social.label}
                    className="flex items-center text-gray-700 dark:text-slate-300 hover:text-brand-blue dark:hover:text-blue-400 transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue rounded-md p-1"
                  >
                    <div className="p-2 rounded-lg bg-brand-light dark:bg-slate-700 mr-3 text-brand-blue dark:text-blue-400 group-hover:bg-brand-blue group-hover:text-white dark:group-hover:bg-brand-blue dark:group-hover:text-white transition-colors">
                      <IconComponent className="h-5 w-5" />
                    </div>
                    <span className="font-medium">{social.displayText}</span>
                  </a>
                );
              })}
            </div>
          </div>
          <div className="bg-brand-light dark:bg-slate-700/60 dark:border dark:border-slate-600/50 rounded-lg p-6 shadow-sm transition-colors">
            <h3 className="text-xl font-semibold text-brand-navy dark:text-slate-100 mb-2 transition-colors">
              {contact.form.title}
            </h3>
            <p className="text-sm text-gray-600 dark:text-slate-300 mb-4">
              {contact.form.description}
            </p>

            {formStatus && (
              <div
                role={formStatus.type === "error" ? "alert" : "status"}
                aria-live={formStatus.type === "error" ? "assertive" : "polite"}
                className={`mb-4 rounded-lg border-l-4 p-4 shadow-sm flex items-start gap-3 ${
                  formStatus.type === "error"
                    ? "border-red-600 bg-red-50 text-red-900 dark:border-red-400 dark:bg-red-950/60 dark:text-red-100"
                    : "border-brand-blue bg-blue-50 text-slate-900 dark:border-blue-400 dark:bg-blue-950/50 dark:text-blue-50"
                }`}
              >
                {formStatus.type === "error" ? (
                  <AlertCircle
                    className="h-5 w-5 text-red-600 dark:text-red-400 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                ) : (
                  <CheckCircle2
                    className="h-5 w-5 text-brand-blue dark:text-blue-400 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                )}
                <div className="flex-1 text-sm space-y-1">
                  <p className="font-semibold">{formStatus.title}</p>
                  <p>{formStatus.message}</p>
                  {formStatus.type === "info" && preparedMailtoUrl && (
                    <p className="pt-1 text-xs">
                      Email app didn&apos;t open?{" "}
                      <a
                        href={preparedMailtoUrl}
                        className="font-semibold underline hover:no-underline text-brand-blue dark:text-blue-300"
                      >
                        Click here to open your email client directly
                      </a>{" "}
                      or email{" "}
                      <a
                        href={`mailto:${contact.email}`}
                        className="font-semibold underline hover:no-underline text-brand-blue dark:text-blue-300"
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
                  className="rounded p-1 opacity-75 hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1 transition-colors"
                >
                  Name <span className="text-red-500" aria-hidden="true">*</span>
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
                  className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:border-transparent bg-white dark:bg-slate-800 text-gray-900 dark:text-slate-100 placeholder:text-gray-400 dark:placeholder:text-slate-400 transition-colors ${
                    fieldErrors.name
                      ? "border-red-500 dark:border-red-400 focus:ring-red-500"
                      : "border-gray-300 dark:border-slate-600 focus:ring-brand-blue dark:focus:ring-blue-400"
                  }`}
                  placeholder={contact.form.namePlaceholder}
                />
                {fieldErrors.name && (
                  <p
                    id="name-error"
                    className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                  >
                    {fieldErrors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1 transition-colors"
                >
                  Email <span className="text-red-500" aria-hidden="true">*</span>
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
                  className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:border-transparent bg-white dark:bg-slate-800 text-gray-900 dark:text-slate-100 placeholder:text-gray-400 dark:placeholder:text-slate-400 transition-colors ${
                    fieldErrors.email
                      ? "border-red-500 dark:border-red-400 focus:ring-red-500"
                      : "border-gray-300 dark:border-slate-600 focus:ring-brand-blue dark:focus:ring-blue-400"
                  }`}
                  placeholder={contact.form.emailPlaceholder}
                />
                {fieldErrors.email && (
                  <p
                    id="email-error"
                    className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                  >
                    {fieldErrors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1 transition-colors"
                >
                  Message <span className="text-red-500" aria-hidden="true">*</span>
                </label>
                <textarea
                  id="message"
                  required
                  aria-required="true"
                  aria-invalid={Boolean(fieldErrors.message)}
                  aria-describedby={fieldErrors.message ? "message-error" : undefined}
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:border-transparent bg-white dark:bg-slate-800 text-gray-900 dark:text-slate-100 placeholder:text-gray-400 dark:placeholder:text-slate-400 transition-colors ${
                    fieldErrors.message
                      ? "border-red-500 dark:border-red-400 focus:ring-red-500"
                      : "border-gray-300 dark:border-slate-600 focus:ring-brand-blue dark:focus:ring-blue-400"
                  }`}
                  placeholder={contact.form.messagePlaceholder}
                ></textarea>
                {fieldErrors.message && (
                  <p
                    id="message-error"
                    className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                  >
                    {fieldErrors.message}
                  </p>
                )}
              </div>
              <Button
                type="submit"
                className="w-full bg-brand-blue hover:bg-brand-navy text-white flex items-center justify-center gap-2 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand-navy"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                {contact.form.submitButtonText}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
