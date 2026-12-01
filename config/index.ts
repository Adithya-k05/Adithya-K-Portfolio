import type { Metadata } from "next";

export const siteConfig: Metadata = {
  title: "Adithya K | Software Developer Portfolio",
  description:
    "Computer Science Engineering undergraduate focused on Java, Spring Boot, backend development, secure APIs, and AI-assisted software development. Explore my projects, technical skills, and open-source contributions.",
  keywords: [
    "Adithya K",
    "Software Developer",
    "Java",
    "Spring Boot",
    "Spring MVC",
    "Spring Security",
    "Spring Data JPA",
    "Hibernate",
    "REST APIs",
    "React.js",
    "JavaScript",
    "Python",
    "MySQL",
    "PostgreSQL",
    "Oracle",
    "SQL",
    "Spring AI",
    "Ollama",
    "Docker",
    "Personal Portfolio",
  ] as Array<string>,
  authors: {
    name: "Adithya K",
    url: "https://github.com/Adithya-k05",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Adithya K | Software Developer Portfolio",
    description:
      "Computer Science Engineering undergraduate focused on Java, Spring Boot, backend development, secure APIs, and AI-assisted software development. Explore my projects, technical skills, and open-source contributions.",
  },
} as const;
