import type { Metadata } from "next";

const rawProductionHost =
  process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;

export const SITE_URL = rawProductionHost
  ? `https://${rawProductionHost.replace(/^https?:\/\//, "")}`
  : "https://adithya-k-portfolio.vercel.app";

export const siteConfig: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Adithya K | Software Developer",
  description:
    "Computer Science Engineering undergraduate graduating in 2027, focused on software development, backend and full-stack engineering, secure applications, REST APIs, AI-assisted development, and open-source contributions.",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "Adithya K",
    "Software Developer",
    "Full-Stack Development",
    "Backend Development",
    "Secure Applications",
    "REST APIs",
    "Java",
    "Spring Boot",
    "Spring Security",
    "React.js",
    "TypeScript",
    "Python",
    "PostgreSQL",
    "Spring AI",
    "Ollama",
    "Docker",
    "Open Source",
  ] as Array<string>,
  authors: {
    name: "Adithya K",
    url: "https://github.com/Adithya-k05",
  },
  icons: {
    icon: [
      { url: "/ak-logo.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "32x32" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Adithya K Portfolio",
    title: "Adithya K | Software Developer",
    description:
      "Computer Science Engineering undergraduate graduating in 2027, focused on software development, secure applications, AI-powered technologies, and open-source contributions.",
    images: [
      {
        url: "/apple-icon.png",
        width: 180,
        height: 180,
        alt: "Adithya K — Software Developer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Adithya K | Software Developer",
    description:
      "Software developer portfolio featuring Java, Spring Boot, secure REST APIs, AI-assisted software development, and Elasticsearch open-source contributions.",
    images: ["/apple-icon.png"],
  },
} as const;
