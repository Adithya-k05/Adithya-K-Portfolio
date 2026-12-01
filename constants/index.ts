import { FaYoutube } from "react-icons/fa";
import {
  RxDiscordLogo,
  RxGithubLogo,
  RxInstagramLogo,
  RxLinkedinLogo,
  RxTwitterLogo,
} from "react-icons/rx";

export const SKILL_DATA = [
  { skill_name: "HTML 5", image: "html.svg", width: 80, height: 80 },
  { skill_name: "CSS", image: "css.svg", width: 80, height: 80 },
  { skill_name: "JavaScript", image: "js.svg", width: 65, height: 65 },
  { skill_name: "React", image: "react.svg", width: 80, height: 80 },
  { skill_name: "Docker", image: "docker.svg", width: 70, height: 70 },
  { skill_name: "Python", image: "brands/python.png", width: 70, height: 70 },
] as const;

export const SOCIALS = [
  { name: "Instagram", icon: RxInstagramLogo, link: "https://instagram.com" },
  { name: "GitHub", icon: RxGithubLogo, link: "https://github.com" },
  { name: "LinkedIn", icon: RxLinkedinLogo, link: "https://linkedin.com" },
] as const;

export const FRONTEND_SKILL = [
  { skill_name: "HTML 5", image: "html.svg", width: 80, height: 80 },
  { skill_name: "CSS", image: "css.svg", width: 80, height: 80 },
  { skill_name: "JavaScript", image: "js.svg", width: 65, height: 65 },
  { skill_name: "React", image: "react.svg", width: 80, height: 80 },
] as const;

export const BACKEND_SKILL = [
  { skill_name: "PostgreSQL", image: "postgresql.svg", width: 70, height: 70 },
  { skill_name: "MySQL", image: "mysql.svg", width: 70, height: 70 },
  { skill_name: "Python", image: "brands/python.png", width: 70, height: 70 },
] as const;

export const FULLSTACK_SKILL = [
  { skill_name: "Docker", image: "docker.svg", width: 70, height: 70 },
  { skill_name: "Git", image: "brands/git.svg", width: 70, height: 70 },
] as const;

export const OTHER_SKILL = [
  { skill_name: "Git", image: "brands/git.svg", width: 60, height: 60 },
] as const;

export const PROJECTS = [
  {
    title: "Modern Next.js Portfolio",
    description:
      "Initial template placeholder showcase powered by Next.js, Tailwind CSS, Framer Motion, and Three.js.",
    image: "/projects/project-placeholder.svg",
    link: "https://example.com",
  },
] as const;

export const FOOTER_DATA = [
  {
    title: "Community",
    data: [
      { name: "YouTube", icon: FaYoutube, link: "https://youtube.com" },
      { name: "GitHub", icon: RxGithubLogo, link: "https://github.com" },
      { name: "Discord", icon: RxDiscordLogo, link: "https://discord.com" },
    ],
  },
  {
    title: "Social Media",
    data: [
      { name: "Instagram", icon: RxInstagramLogo, link: "https://instagram.com" },
      { name: "Twitter", icon: RxTwitterLogo, link: "https://twitter.com" },
      { name: "LinkedIn", icon: RxLinkedinLogo, link: "https://linkedin.com" },
    ],
  },
  {
    title: "About",
    data: [
      { name: "Learning about me", icon: null, link: "https://example.com" },
      { name: "Contact Me", icon: null, link: "mailto:contact@example.com" },
    ],
  },
] as const;

export const NAV_LINKS = [
  { title: "About me", link: "#about-me" },
  { title: "Skills", link: "#skills" },
  { title: "Projects", link: "#projects" },
] as const;

export const LINKS = {
  sourceCode: "https://github.com/sanidhyy/space-portfolio",
};
