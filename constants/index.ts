import type { IconType } from "react-icons";
import { FaCode } from "react-icons/fa";
import { RxGithubLogo, RxLinkedinLogo } from "react-icons/rx";

export const SKILL_ROWS = [
  [
    { name: "Java", image: "brands/java.svg" },
    { name: "Spring Boot", image: "brands/spring-boot.svg" },
    { name: "Spring MVC", image: "brands/spring-mvc.svg" },
    { name: "Spring Security", image: "brands/spring-security.svg" },
    { name: "Spring Data JPA", image: "brands/spring-data-jpa.svg" },
    { name: "Hibernate", image: "brands/hibernate.svg" },
    { name: "REST APIs", image: "brands/rest-apis.svg" },
    { name: "Python", image: "brands/python.png" },
    { name: "HTML5", image: "html.svg" },
    { name: "CSS3", image: "css.svg" },
  ],
  [
    { name: "JavaScript", image: "js.svg" },
    { name: "React.js", image: "react.svg" },
    { name: "MySQL", image: "mysql.svg" },
    { name: "PostgreSQL", image: "postgresql.svg" },
    { name: "Oracle", image: "brands/oracle.svg" },
    { name: "SQL", image: "brands/sql.svg" },
    { name: "Spring AI", image: "brands/spring-ai.svg" },
    { name: "Ollama", image: "brands/ollama.svg" },
  ],
  [
    { name: "Git", image: "brands/git.svg" },
    { name: "GitHub", image: "brands/github.svg" },
    { name: "Docker", image: "docker.svg" },
    { name: "Maven", image: "brands/maven.svg" },
    { name: "Gradle", image: "brands/gradle.svg" },
    { name: "Postman", image: "brands/postman.svg" },
  ],
  [
    { name: "IntelliJ IDEA", image: "brands/intellij.svg" },
    { name: "VS Code", image: "brands/vscode.svg" },
    { name: "OpenAI Codex", image: "brands/openai-codex.svg" },
    { name: "Google Antigravity", image: "brands/google-antigravity.svg" },
  ],
  [
    { name: "ChatGPT", image: "brands/chatgpt.svg" },
    { name: "Claude", image: "brands/claude.svg" },
    { name: "Gemini", image: "brands/gemini.svg" },
  ],
] as const;

export const SOCIALS = [
  {
    name: "GitHub",
    icon: RxGithubLogo,
    link: "https://github.com/Adithya-k05",
  },
  {
    name: "LinkedIn",
    icon: RxLinkedinLogo,
    link: "https://www.linkedin.com/in/adithya-k-dev",
  },
] as const;

export type ProjectItem = {
  title: string;
  subtitle?: string;
  description: string;
  techStack?: readonly string[];
  image: string;
  link?: string;
};

export const PROJECTS: readonly ProjectItem[] = [
  {
    title: "API Defense Intelligence",
    subtitle: "AI-Powered API Security Agent",
    description:
      "An AI-powered API security application adapted and configured for local execution, featuring JWT authentication, API key validation, rate limiting, SQL injection and XSS detection, and AI-assisted threat analysis.",
    techStack: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "Spring Data JPA",
      "Spring AI",
      "Ollama",
      "PostgreSQL",
      "HTML",
      "CSS",
      "JavaScript",
      "Docker",
    ],
    image: "/projects/project-1.png",
    link: "https://github.com/Adithya-k05/API-Defense-Intelligence",
  },
] as const;

export type FooterLinkItem = {
  name: string;
  icon: IconType | null;
  link?: string;
};

export type FooterColumn = {
  title: string;
  data: readonly FooterLinkItem[];
};

export const FOOTER_DATA: readonly FooterColumn[] = [
  {
    title: "Quick Links",
    data: [
      { name: "Home", icon: null, link: "/" },
      { name: "About Me", icon: null, link: "#about-me" },
      { name: "Skills", icon: null, link: "#skills" },
      { name: "Projects", icon: null, link: "#projects" },
    ],
  },
  {
    title: "Developer Profiles",
    data: [
      { name: "GitHub", icon: RxGithubLogo, link: "https://github.com/Adithya-k05" },
      { name: "LinkedIn", icon: RxLinkedinLogo, link: "https://www.linkedin.com/in/adithya-k-dev" },
      { name: "LeetCode", icon: FaCode, link: "https://leetcode.com/u/kadithya-pro/" },
      { name: "Open Source", icon: RxGithubLogo, link: "https://github.com/elastic/elasticsearch/pull/167827" },
    ],
  },
  {
    title: "Get in Touch",
    data: [
      { name: "Email Me: kadithya1905@gmail.com", icon: null, link: "mailto:kadithya1905@gmail.com" },
      { name: "Location: Chennai, India", icon: null },
      { name: "Open to Opportunities", icon: null },
    ],
  },
] as const;

export const NAV_LINKS = [
  { title: "About me", link: "#about-me" },
  { title: "Skills", link: "#skills" },
  { title: "Projects", link: "#projects" },
] as const;

export const LINKS = {
  sourceCode: "https://github.com/Adithya-k05",
};

export const OPEN_SOURCE = [
  {
    repository: "Elasticsearch",
    contribution: "Implement mutateInstance in CloseIndexResponseTests",
    description:
      "Contributed randomized mutation testing improvements to strengthen equality and hash code test coverage while preserving valid acknowledgement states.",
    pullRequestUrl: "https://github.com/elastic/elasticsearch/pull/167827",
    technologies: ["Java", "Gradle", "Unit Testing", "Git"],
  },
] as const;
