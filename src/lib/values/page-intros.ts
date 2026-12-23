import { journalCategories } from "./journal";
import { pageMetadata } from "./metadata";

export type PageIntros = Record<string, { title: string; description: string }>;

export const pageIntros: PageIntros = {
  "/": {
    title: "Experience",
    description:
      "My experience in web development, as someone who loves building modern web applications, is focused on crafting user-friendly and engaging digital experiences",
  },
  "/projects": {
    title: pageMetadata.projects.title,
    description:
      "A selection of projects I've worked on, ranging from web applications to personal and academic projects.",
  },
  "/certificates": {
    title: pageMetadata.certificates.title,
    description:
      "A collection of certifications I've earned, highlighting my skills, professional development, and commitment to continuous learning.",
  },
  "/journal": pageMetadata.journal(),
  "/tech-stack": {
    title: pageMetadata.techStack.title,
    description: "Technologies and tools I use to build modern web applications.",
  },
  ...Object.fromEntries(journalCategories.map(({ href, title, description }) => [href, { title, description }])),
};
