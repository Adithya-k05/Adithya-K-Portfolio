"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  CheckIcon,
  ClipboardDocumentIcon,
  EnvelopeIcon,
  MapPinIcon,
  PaperAirplaneIcon,
} from "@heroicons/react/24/outline";
import { m } from "framer-motion";
import Link from "next/link";
import { FaCode } from "react-icons/fa";
import { RxGithubLogo, RxLinkedinLogo } from "react-icons/rx";

import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

const CONTACT_EMAIL = "kadithya1905@gmail.com";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const LIMITS = {
  nameMax: 80,
  emailMax: 120,
  subjectMax: 150,
  messageMin: 10,
  messageMax: 2000,
} as const;

type FormValues = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const PROFILE_LINKS = [
  {
    name: "GitHub",
    handle: "@Adithya-k05",
    href: "https://github.com/Adithya-k05",
    icon: RxGithubLogo,
    ariaLabel: "Visit Adithya K on GitHub",
  },
  {
    name: "LinkedIn",
    handle: "adithya-k-dev",
    href: "https://www.linkedin.com/in/adithya-k-dev",
    icon: RxLinkedinLogo,
    ariaLabel: "Visit Adithya K on LinkedIn",
  },
  {
    name: "LeetCode",
    handle: "kadithya-pro",
    href: "https://leetcode.com/u/kadithya-pro/",
    icon: FaCode,
    ariaLabel: "Visit Adithya K on LeetCode",
  },
] as const;

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  if (!name) {
    errors.name = "Please enter your name.";
  } else if (name.length > LIMITS.nameMax) {
    errors.name = `Name must be ${LIMITS.nameMax} characters or fewer.`;
  }

  if (!email) {
    errors.email = "Please enter your email address.";
  } else if (email.length > LIMITS.emailMax || !EMAIL_PATTERN.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!subject) {
    errors.subject = "Please enter a subject.";
  } else if (subject.length > LIMITS.subjectMax) {
    errors.subject = `Subject must be ${LIMITS.subjectMax} characters or fewer.`;
  }

  if (!message) {
    errors.message = "Please enter a message.";
  } else if (message.length < LIMITS.messageMin) {
    errors.message = `Message should be at least ${LIMITS.messageMin} characters.`;
  } else if (message.length > LIMITS.messageMax) {
    errors.message = `Message must be ${LIMITS.messageMax} characters or fewer.`;
  }

  return errors;
}

export const Contact = () => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const baseId = useId();

  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [values, setValues] = useState<FormValues>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [mailtoFallbackUrl, setMailtoFallbackUrl] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard API unavailable");
      }
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopyState("copied");
    } catch {
      setCopyState("error");
    }
    copyTimerRef.current = setTimeout(() => {
      setCopyState("idle");
    }, 2500);
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (mailtoFallbackUrl) setMailtoFallbackUrl(null);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setMailtoFallbackUrl(null);
      return;
    }

    const cleanName = values.name.trim();
    const cleanEmail = values.email.trim();
    const cleanSubject = values.subject.trim();
    const cleanMessage = values.message.trim();

    const body = [
      `Name: ${cleanName}`,
      `Email: ${cleanEmail}`,
      "",
      cleanMessage,
    ].join("\n");

    const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      cleanSubject
    )}&body=${encodeURIComponent(body)}`;

    setErrors({});
    setMailtoFallbackUrl(mailtoUrl);
    window.location.href = mailtoUrl;
  };

  const cardMotion = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.15 },
        transition: { duration: 0.45 },
      };

  const inputBaseClass =
    "w-full rounded-lg border bg-[#030014]/85 px-3.5 py-2.5 text-sm text-gray-100 placeholder:text-gray-500 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400";

  return (
    <section
      id="contact"
      className="flex flex-col items-center justify-center py-20 px-6 md:px-10 relative z-20 scroll-mt-16"
    >
      <div className="max-w-3xl text-center mb-12">
        <h1 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
          Let&apos;s Connect
        </h1>
      </div>

      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Column — Contact Information */}
        <m.div
          {...cardMotion}
          className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-[#2A0E61] bg-[#0c0622]/92 p-6 sm:p-8 shadow-lg hover:border-purple-500/70 transition-colors duration-300"
        >
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-950/60 px-3 py-1.5">
              <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                <span
                  className={`relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)] ${
                    prefersReducedMotion
                      ? ""
                      : "motion-safe:animate-[pulse_3s_ease-in-out_infinite]"
                  }`}
                />
              </span>
              <span className="text-xs font-medium text-emerald-200">
                Open to Opportunities
              </span>
            </div>

            <h2 className="mt-5 text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Let&apos;s Work{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
                Together.
              </span>
            </h2>

            <p className="mt-3 text-sm sm:text-base text-gray-300 leading-relaxed">
              I&apos;m open to internships, full-time software development
              opportunities, and professional collaborations. Feel free to reach
              out to discuss opportunities, projects, or innovative ideas.
            </p>

            <div className="mt-6 space-y-3">
              <div className="rounded-lg border border-[#7042f844] bg-[#06021a]/80 p-3.5">
                <p className="text-[11px] uppercase tracking-wider text-purple-300 font-semibold">
                  Adithya K · Software Developer
                </p>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="inline-flex items-center gap-2 text-sm text-gray-100 hover:text-cyan-300 transition break-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-400 rounded"
                  >
                    <EnvelopeIcon className="h-4 w-4 text-purple-300 shrink-0" aria-hidden="true" />
                    <span>{CONTACT_EMAIL}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#7042f88b] bg-[#0c0622] px-2.5 py-1 text-xs font-medium text-purple-200 hover:border-cyan-400/70 hover:text-white transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-400"
                  >
                    {copyState === "copied" ? (
                      <>
                        <CheckIcon className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                        <span className="text-emerald-300">Copied!</span>
                      </>
                    ) : (
                      <>
                        <ClipboardDocumentIcon className="h-3.5 w-3.5 text-purple-300" aria-hidden="true" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="sr-only" aria-live="polite">
                  {copyState === "copied"
                    ? "Email address copied to clipboard."
                    : copyState === "error"
                      ? "Unable to access clipboard. Please copy the email manually."
                      : ""}
                </div>
                {copyState === "error" && (
                  <p className="mt-1.5 text-xs text-amber-300" role="alert">
                    Clipboard access was blocked by the browser. Click the email link above or copy it manually.
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2.5 rounded-lg border border-[#7042f844] bg-[#06021a]/80 px-3.5 py-3 text-sm text-gray-200">
                <MapPinIcon className="h-4 w-4 text-cyan-300 shrink-0" aria-hidden="true" />
                <span>Chennai, India</span>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-[#2A0E61]/80">
            <p className="text-xs font-medium uppercase tracking-wider text-gray-400 mb-3">
              Professional Profiles
            </p>
            <div className="flex flex-wrap gap-2.5">
              {PROFILE_LINKS.map(({ name, href, icon: Icon, ariaLabel }) => (
                <Link
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={ariaLabel}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#7042f866] bg-[#06021a]/90 px-3.5 py-2 text-xs font-medium text-gray-200 hover:border-cyan-400/70 hover:text-white hover:bg-[#140a36] transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-400"
                >
                  <Icon className="h-4 w-4 text-purple-300" aria-hidden="true" />
                  <span>{name}</span>
                </Link>
              ))}
            </div>
          </div>
        </m.div>

        {/* Right Column — Send a Message Form */}
        <m.div
          {...cardMotion}
          className="lg:col-span-7 flex flex-col justify-between rounded-xl border border-[#2A0E61] bg-[#0c0622]/92 p-6 sm:p-8 shadow-lg hover:border-purple-500/70 transition-colors duration-300"
        >
          <div>
            <h2 className="text-xl sm:text-2xl font-semibold text-white">
              Send a Message
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-gray-400">
              Fill out the details below to compose a prefilled email in your default mail client.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor={`${baseId}-name`}
                    className="block text-xs font-medium text-gray-200 mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id={`${baseId}-name`}
                    name="name"
                    type="text"
                    required
                    maxLength={LIMITS.nameMax}
                    value={values.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    placeholder="Alex Morgan"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? `${baseId}-name-err` : undefined}
                    className={`${inputBaseClass} ${
                      errors.name
                        ? "border-rose-500/80 focus:border-rose-400"
                        : "border-[#7042f866] focus:border-purple-400"
                    }`}
                  />
                  {errors.name && (
                    <p
                      id={`${baseId}-name-err`}
                      role="alert"
                      className="mt-1 text-xs text-rose-300"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor={`${baseId}-email`}
                    className="block text-xs font-medium text-gray-200 mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id={`${baseId}-email`}
                    name="email"
                    type="email"
                    required
                    maxLength={LIMITS.emailMax}
                    value={values.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    placeholder="alex@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? `${baseId}-email-err` : undefined}
                    className={`${inputBaseClass} ${
                      errors.email
                        ? "border-rose-500/80 focus:border-rose-400"
                        : "border-[#7042f866] focus:border-purple-400"
                    }`}
                  />
                  {errors.email && (
                    <p
                      id={`${baseId}-email-err`}
                      role="alert"
                      className="mt-1 text-xs text-rose-300"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor={`${baseId}-subject`}
                  className="block text-xs font-medium text-gray-200 mb-1.5"
                >
                  Subject
                </label>
                <input
                  id={`${baseId}-subject`}
                  name="subject"
                  type="text"
                  required
                  maxLength={LIMITS.subjectMax}
                  value={values.subject}
                  onChange={(e) => handleChange("subject", e.target.value)}
                  placeholder="Internship or collaboration opportunity"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? `${baseId}-subject-err` : undefined}
                  className={`${inputBaseClass} ${
                    errors.subject
                      ? "border-rose-500/80 focus:border-rose-400"
                      : "border-[#7042f866] focus:border-purple-400"
                  }`}
                />
                {errors.subject && (
                  <p
                    id={`${baseId}-subject-err`}
                    role="alert"
                    className="mt-1 text-xs text-rose-300"
                  >
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor={`${baseId}-message`}
                    className="block text-xs font-medium text-gray-200"
                  >
                    Message
                  </label>
                  <span className="text-[11px] text-gray-400">
                    {values.message.length} / {LIMITS.messageMax}
                  </span>
                </div>
                <textarea
                  id={`${baseId}-message`}
                  name="message"
                  rows={5}
                  required
                  maxLength={LIMITS.messageMax}
                  value={values.message}
                  onChange={(e) => handleChange("message", e.target.value)}
                  placeholder="Share details about your role, project, or collaboration idea..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? `${baseId}-message-err` : undefined}
                  className={`${inputBaseClass} resize-y min-h-[120px] ${
                    errors.message
                      ? "border-rose-500/80 focus:border-rose-400"
                      : "border-[#7042f866] focus:border-purple-400"
                  }`}
                />
                {errors.message && (
                  <p
                    id={`${baseId}-message-err`}
                    role="alert"
                    className="mt-1 text-xs text-rose-300"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-600 px-5 py-2.5 text-sm font-medium text-white shadow-md shadow-purple-900/40 hover:from-purple-500 hover:via-indigo-500 hover:to-cyan-500 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-400"
                >
                  <PaperAirplaneIcon className="h-4 w-4" aria-hidden="true" />
                  <span>Open Email App</span>
                </button>

                <span className="text-[11px] text-gray-400">
                  Uses your local email client (mailto)
                </span>
              </div>

              {mailtoFallbackUrl && (
                <div
                  className="rounded-lg border border-cyan-500/35 bg-cyan-950/25 px-3.5 py-2.5 text-xs text-cyan-200"
                  role="status"
                >
                  Opening your default email app with this prefilled message. If it did not open,{" "}
                  <a
                    href={mailtoFallbackUrl}
                    className="underline font-medium text-white hover:text-cyan-300"
                  >
                    click here to launch email
                  </a>{" "}
                  or copy <span className="font-mono">{CONTACT_EMAIL}</span>.
                </div>
              )}
            </form>
          </div>
        </m.div>
      </div>
    </section>
  );
};
