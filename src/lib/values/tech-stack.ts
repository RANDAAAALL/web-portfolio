import { Coffee, FileCode, Globe } from "lucide-react";
import {
  siBun,
  siCss,
  siExpress,
  siFirebase,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPrisma,
  siReact,
  siReactquery,
  siRender,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVercel,
} from "simple-icons";

// T3 Code wordmark from https://github.com/pingdotgg/t3code/blob/main/apps/docs/public/logo.svg
const t3Code = {
  viewBox: "15.5309 37 94.3941 56.96",
  path: "M33.4509 93V47.56H15.5309V37H64.3309V47.56H46.4109V93H33.4509ZM86.7253 93.96C82.832 93.96 78.9653 93.4533 75.1253 92.44C71.2853 91.3733 68.032 89.88 65.3653 87.96L70.4053 78.04C72.5386 79.5867 75.0186 80.8133 77.8453 81.72C80.672 82.6267 83.5253 83.08 86.4053 83.08C89.6586 83.08 92.2186 82.44 94.0853 81.16C95.952 79.88 96.8853 78.12 96.8853 75.88C96.8853 73.7467 96.0586 72.0667 94.4053 70.84C92.752 69.6133 90.0853 69 86.4053 69H80.4853V60.44L96.0853 42.76L97.5253 47.4H68.1653V37H107.365V45.4L91.8453 63.08L85.2853 59.32H89.0453C95.9253 59.32 101.125 60.8667 104.645 63.96C108.165 67.0533 109.925 71.0267 109.925 75.88C109.925 79.0267 109.099 81.9867 107.445 84.76C105.792 87.48 103.259 89.6933 99.8453 91.4C96.432 93.1067 92.0586 93.96 86.7253 93.96Z",
};

export const techStack = {
  Frontend: [
    { name: "HTML", description: "Markup language for web pages", icon: siHtml5 },
    { name: "CSS", description: "Styling language for web pages", icon: siCss },
    { name: "JavaScript", description: "Programming language for the web", icon: siJavascript },
    { name: "TypeScript", description: "Typed JavaScript", icon: siTypescript },
    { name: "React", description: "Component-based UI library", icon: siReact },
    { name: "Next.js", description: "Full-stack React framework", icon: siNextdotjs },
    {
      name: "TanStack Query",
      description: "Powerful data fetching and state management library for React",
      icon: siReactquery,
    },
    // { name: "React Native", description: "Mobile app framework", icon: Smartphone },
    // { name: "Expo", description: "React Native toolchain for rapid development", icon: Zap },
    { name: "Tailwind CSS", description: "Utility-first CSS framework", icon: siTailwindcss },
  ],
  Backend: [
    { name: "Node.js", description: "JavaScript runtime", icon: siNodedotjs },
    { name: "Next.js", description: "Full-stack React framework", icon: siNextdotjs },
    { name: "Express.js", description: "Web framework for Node.js", icon: siExpress },
    { name: "Bun", description: "Fast JavaScript runtime", icon: siBun },
    { name: "Prisma", description: "Next-generation ORM", icon: siPrisma },
    { name: "REST API", description: "Architectural style for building APIs", icon: Globe },
  ],
  "Database & Services": [
    { name: "MySQL", description: "Relational database", icon: siMysql },
    { name: "PostgreSQL", description: "Object-relational database", icon: siPostgresql },
    { name: "Firebase", description: "Backend-as-a-Service platform", icon: siFirebase },
    { name: "Supabase", description: "Backend-as-a-Service platform", icon: siSupabase },
    { name: "Vercel", description: "Cloud platform for static sites and serverless functions", icon: siVercel },
    { name: "Render", description: "Cloud platform for deploying and hosting web applications", icon: siRender },
  ],
  "Tools & Languages": [
    { name: "Git", description: "Version control system", icon: siGit },
    { name: "GitHub", description: "Version control platform", icon: siGithub },
    {
      name: "VS Code",
      description: "Lightweight and versatile source code editor with extensive extensions",
      icon: FileCode,
    },
    {
      name: "T3 Code",
      description: "Workspace for managing AI coding agents and development workflows",
      icon: t3Code,
    },
    { name: "Java", description: "Object-oriented programming language", icon: Coffee },
    // { name: "C++", description: "General-purpose programming language", icon: Code },
    // { name: "Android Studio", description: "Integrated development environment for Android app development", icon: Smartphone },
  ],
};
