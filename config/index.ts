import type { Metadata } from "next";

export const siteConfig: Metadata = {
  title: "Adithya K | Software Developer",
  description:
    "Computer Science Engineering undergraduate graduating in 2027, focused on software development, backend and full-stack engineering, secure applications, REST APIs, AI-assisted development, and open-source contributions.",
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
    title: "Adithya K | Software Developer",
    description:
      "Computer Science Engineering undergraduate graduating in 2027, focused on software development, secure applications, AI-powered technologies, and open-source contributions.",
  },
} as const;
