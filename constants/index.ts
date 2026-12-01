import type { IconType } from "react-icons";
import { FaCode } from "react-icons/fa";
import { RxGithubLogo, RxLinkedinLogo } from "react-icons/rx";

export type SkillItem = {
  skill_name: string;
  image: string;
  width: number;
  height: number;
};

export const BACKEND_SKILL: readonly SkillItem[] = [
  { skill_name: "Java", image: "brands/java.svg", width: 72, height: 72 },
  { skill_name: "Spring Boot", image: "brands/spring-boot.svg", width: 72, height: 72 },
  { skill_name: "Spring MVC", image: "brands/spring-mvc.svg", width: 72, height: 72 },
  { skill_name: "Spring Security", image: "brands/spring-security.svg", width: 72, height: 72 },
  { skill_name: "Spring Data JPA", image: "brands/spring-data-jpa.svg", width: 72, height: 72 },
  { skill_name: "Hibernate", image: "brands/hibernate.svg", width: 72, height: 72 },
  { skill_name: "REST APIs", image: "brands/rest-apis.svg", width: 72, height: 72 },
  { skill_name: "Python", image: "brands/python.png", width: 72, height: 72 },
] as const;

export const FRONTEND_SKILL: readonly SkillItem[] = [
  { skill_name: "HTML5", image: "html.svg", width: 80, height: 80 },
  { skill_name: "CSS3", image: "css.svg", width: 80, height: 80 },
  { skill_name: "JavaScript", image: "js.svg", width: 65, height: 65 },
  { skill_name: "React.js", image: "react.svg", width: 80, height: 80 },
] as const;

export const DATABASE_AI_SKILL: readonly SkillItem[] = [
  { skill_name: "MySQL", image: "mysql.svg", width: 70, height: 70 },
  { skill_name: "PostgreSQL", image: "postgresql.svg", width: 70, height: 70 },
  { skill_name: "Oracle", image: "brands/oracle.svg", width: 72, height: 72 },
  { skill_name: "SQL", image: "brands/sql.svg", width: 72, height: 72 },
  { skill_name: "Spring AI", image: "brands/spring-ai.svg", width: 72, height: 72 },
  { skill_name: "Ollama", image: "brands/ollama.svg", width: 72, height: 72 },
] as const;

export const DEVOPS_TOOLS_SKILL: readonly SkillItem[] = [
  { skill_name: "Git", image: "brands/git.svg", width: 72, height: 72 },
  { skill_name: "GitHub", image: "brands/github.svg", width: 72, height: 72 },
  { skill_name: "Docker", image: "docker.svg", width: 70, height: 70 },
  { skill_name: "Maven", image: "brands/maven.svg", width: 72, height: 72 },
  { skill_name: "Gradle", image: "brands/gradle.svg", width: 72, height: 72 },
  { skill_name: "Postman", image: "brands/postman.svg", width: 72, height: 72 },
  { skill_name: "IntelliJ IDEA", image: "brands/intellij.svg", width: 72, height: 72 },
  { skill_name: "VS Code", image: "brands/vscode.svg", width: 72, height: 72 },
  { skill_name: "OpenAI Codex", image: "brands/openai-codex.svg", width: 72, height: 72 },
  { skill_name: "Google Antigravity", image: "brands/google-antigravity.svg", width: 72, height: 72 },
  { skill_name: "ChatGPT", image: "brands/chatgpt.svg", width: 72, height: 72 },
  { skill_name: "Claude", image: "brands/claude.svg", width: 72, height: 72 },
  { skill_name: "Gemini", image: "brands/gemini.svg", width: 72, height: 72 },
] as const;

export const SOCIALS = [
  { name: "GitHub", icon: RxGithubLogo, link: "https://github.com/Adithya-k05" },
  { name: "LinkedIn", icon: RxLinkedinLogo, link: "https://www.linkedin.com/in/adithya-k-dev" },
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
