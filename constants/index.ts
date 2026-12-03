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
  problem?: string;
  solution?: string;
  contributions?: readonly string[];
  features?: readonly string[];
  hasArchitecture?: boolean;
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
    problem:
      "Modern APIs require protection against unauthorized access, excessive requests and malicious inputs. Security monitoring is important for identifying suspicious activity and understanding potential threats.",
    solution:
      "Implements a stateless Spring Security filter chain combining per-IP sliding-window rate limiting (429), query-string rule and AI threat inspection (403), and dual X-API-KEY + Bearer JWT validation (401). Threat events and AI analyses persist in PostgreSQL and surface in a web monitoring dashboard.",
    contributions: [
      "Adapted and configured an existing AI-powered API security application for local execution.",
      "Analyzed security middleware supporting JWT authentication, API key validation, rate limiting, SQL injection and XSS detection.",
      "Explored layered REST API architecture, PostgreSQL-based threat logging, AI-assisted threat analysis using Spring AI and Ollama, and frontend monitoring dashboards.",
    ],
    features: [
      "Stateless Spring Security chain with RateLimitFilter (100 req/min per IP), SecurityFilter, and JwtAuthenticationFilter",
      "Dual credential protection via X-API-KEY validation and Bearer JWT verification (with /auth/register and /auth/login public)",
      "Hybrid ThreatDetector: fast rule-based SQL injection and XSS checks first, escalating clean inputs to Spring AI + Ollama (llama3)",
      "PostgreSQL persistence across app_users, threat_log, and ai_analysis_log tables via Spring Data JPA",
      "REST endpoints for scanning (/api/scan), threat telemetry (/threat/stats, /threat/logs), and manual AI inspection (/ai/analyze)",
      "Frontend monitoring dashboard (frontend/index.html) with JWT login, category filtering, log deletion, and 30s auto-refresh",
    ],
    hasArchitecture: true,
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
      { name: "Open Source", icon: null, link: "#open-source" },
      { name: "Developer Activity", icon: null, link: "#activity" },
      { name: "Let's Connect", icon: null, link: "#contact" },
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
  { title: "Contact", link: "#contact" },
] as const;

export const LINKS = {
  sourceCode: "https://github.com/Adithya-k05",
};

export const OPEN_SOURCE = [
  {
    organization: "Elastic",
    repository: "Elasticsearch",
    prNumber: 167827,
    contribution: "Implement mutateInstance in CloseIndexResponseTests",
    targetFile:
      "server/src/test/java/org/elasticsearch/action/admin/indices/close/CloseIndexResponseTests.java",
    description:
      "Implemented randomized mutation testing in CloseIndexResponseTests.mutateInstance to strengthen equality and hashCode test coverage while mutating acknowledged and shardsAcknowledged across valid acknowledgement-state combinations.",
    highlights: [
      "Mutates acknowledged and shardsAcknowledged fields using randomized transitions (randomBoolean())",
      "Preserves valid CloseIndexResponse acknowledgement-state invariants and existing indices",
      "Strengthens automated equals() and hashCode() contract verification across test instances",
    ],
    pullRequestUrl: "https://github.com/elastic/elasticsearch/pull/167827",
    technologies: [
      "Java",
      "Randomized Testing",
      "Equality & HashCode",
      "Gradle",
      "Git",
      "GitHub",
      "Open-Source Collaboration",
    ],
  },
] as const;
