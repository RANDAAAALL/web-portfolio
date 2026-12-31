import { ClipboardList, Globe, TestTubeDiagonal } from "lucide-react";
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
  siUpstash,
  siVercel,
} from "simple-icons";

// Monochrome adaptation of https://github.com/pmndrs/zustand/blob/main/examples/starter/src/assets/zustand-mascot.svg
const zustand = {
  path: "M2 8C.5 2.2 4.4-.7 8 3.5a14 14 0 0 1 6.3-.6c2.3-4.8 7.1-3.4 5.4 3.1l1.6 2a2 2 0 0 1 1 3.9C22.5 19 16.7 23.5 10 23.5 1.3 23.5-2.7 14.5 2 8ZM3.6 8 6.7 4.9C4.2 2.1 2.7 4.4 3.6 8Zm12.3-4.7L18.4 4.5c.7-3.1-1.3-3.3-2.5-1.2ZM8.5 9.8a1 1 0 1 0-2 0 1 1 0 1 0 2 0ZM8 13.5a1.5 1.5 0 1 0-3 0 1.5 1.5 0 1 0 3 0ZM19.9 12.1a5.2 5.2 0 1 0-10.4 1 5.2 5.2 0 1 0 10.4-1ZM13 10.3c0-1 3.2-1.6 3.2-.3 0 1.6-3.2 2.1-3.2.3ZM11.8 13.5l6-1c.4 1.6-1.4 2.2-2.8 2.4v1.2a1 1 0 0 1-2 0v-1.3q-1.2-.2-1.2-1.3Z",
};

// Simple Icons 11.15.0, https://cdn.jsdelivr.net/npm/simple-icons@11.15.0/icons/visualstudiocode.svg
const vsCode = {
  path: "M23.15 2.587L18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 0 0-1.276.057L.327 7.261A1 1 0 0 0 .326 8.74L3.899 12 .326 15.26a1 1 0 0 0 .001 1.479L1.65 17.94a.999.999 0 0 0 1.276.057l4.12-3.128 9.46 8.63a1.492 1.492 0 0 0 1.704.29l4.942-2.377A1.5 1.5 0 0 0 24 20.06V3.939a1.5 1.5 0 0 0-.85-1.352zm-5.146 14.861L10.826 12l7.178-5.448v10.896z",
};

// Canva from https://api.iconify.design/bxl/canva.svg (MIT, Copyright (c) 2026 Boxicons)
const canva = {
  viewBox: "2 2 20 20",
  path: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10s10-4.48 10-10S17.52 2 12 2m-.39 16.5c-2.95 0-4.86-2.21-4.86-5.56c0-4.32 2.99-7.45 6.36-7.45c2.04 0 3.25 1.03 3.25 2.42s-1.04 2.46-1.93 2.46c-.22 0-.33-.11-.33-.29c0-.4.64-1 .64-2.13c0-.95-.58-1.55-1.53-1.55c-2.04 0-4.36 2.41-4.36 6.58c0 2.46 1.22 4.24 3.19 4.24c1.71 0 3.18-1.22 4.03-2.96c.08-.15.15-.22.23-.22c.12 0 .23.1.23.33c0 1.01-1.81 4.12-4.94 4.12Z",
};

// Simple Icons 11.15.0, https://cdn.jsdelivr.net/npm/simple-icons@11.15.0/icons/microsoftword.svg
const microsoftWord = {
  path: "M23.004 1.5q.41 0 .703.293t.293.703v19.008q0 .41-.293.703t-.703.293H6.996q-.41 0-.703-.293T6 21.504V18H.996q-.41 0-.703-.293T0 17.004V6.996q0-.41.293-.703T.996 6H6V2.496q0-.41.293-.703t.703-.293zM6.035 11.203l1.442 4.735h1.64l1.57-7.876H9.036l-.937 4.653-1.325-4.5H5.38l-1.406 4.523-.938-4.675H1.312l1.57 7.874h1.641zM22.5 21v-3h-15v3zm0-4.5v-3.75H12v3.75zm0-5.25V7.5H12v3.75zm0-5.25V3h-15v3Z",
};

// Codex Mono from https://lobehub.com/icons/codex (MIT, Copyright (c) 2023 LobeHub)
const codex = {
  path: "M8.086.457a6.105 6.105 0 013.046-.415c1.333.153 2.521.72 3.564 1.7a.117.117 0 00.107.029c1.408-.346 2.762-.224 4.061.366l.063.03.154.076c1.357.703 2.33 1.77 2.918 3.198.278.679.418 1.388.421 2.126a5.655 5.655 0 01-.18 1.631.167.167 0 00.04.155 5.982 5.982 0 011.578 2.891c.385 1.901-.01 3.615-1.183 5.14l-.182.22a6.063 6.063 0 01-2.934 1.851.162.162 0 00-.108.102c-.255.736-.511 1.364-.987 1.992-1.199 1.582-2.962 2.462-4.948 2.451-1.583-.008-2.986-.587-4.21-1.736a.145.145 0 00-.14-.032c-.518.167-1.04.191-1.604.185a5.924 5.924 0 01-2.595-.622 6.058 6.058 0 01-2.146-1.781c-.203-.269-.404-.522-.551-.821a7.74 7.74 0 01-.495-1.283 6.11 6.11 0 01-.017-3.064.166.166 0 00.008-.074.115.115 0 00-.037-.064 5.958 5.958 0 01-1.38-2.202 5.196 5.196 0 01-.333-1.589 6.915 6.915 0 01.188-2.132c.45-1.484 1.309-2.648 2.577-3.493.282-.188.55-.334.802-.438.286-.12.573-.22.861-.304a.129.129 0 00.087-.087A6.016 6.016 0 015.635 2.31C6.315 1.464 7.132.846 8.086.457zm-.804 7.85a.848.848 0 00-1.473.842l1.694 2.965-1.688 2.848a.849.849 0 001.46.864l1.94-3.272a.849.849 0 00.007-.854l-1.94-3.393zm5.446 6.24a.849.849 0 000 1.695h4.848a.849.849 0 000-1.696h-4.848z",
};

// Google Antigravity one-color icon from https://antigravity.google/assets/brand/logos/antigravity-symbol-one-color.svg
const antigravity = {
  viewBox: "0 0 207 207",
  path: "M175.277 181.636C185.19 189.071 200.06 184.115 186.429 170.484C145.536 130.83 154.211 21.7824 103.404 21.7824C52.598 21.7824 61.2722 130.83 20.3793 170.484C5.50921 185.354 21.6185 189.071 31.532 181.636C69.9465 155.614 67.4681 109.764 103.404 109.764C139.34 109.764 136.862 155.614 175.277 181.636Z",
};

// T3 Code wordmark from https://github.com/pingdotgg/t3code/blob/main/apps/docs/public/logo.svg
const t3Code = {
  viewBox: "15.5309 37 94.3941 56.96",
  path: "M33.4509 93V47.56H15.5309V37H64.3309V47.56H46.4109V93H33.4509ZM86.7253 93.96C82.832 93.96 78.9653 93.4533 75.1253 92.44C71.2853 91.3733 68.032 89.88 65.3653 87.96L70.4053 78.04C72.5386 79.5867 75.0186 80.8133 77.8453 81.72C80.672 82.6267 83.5253 83.08 86.4053 83.08C89.6586 83.08 92.2186 82.44 94.0853 81.16C95.952 79.88 96.8853 78.12 96.8853 75.88C96.8853 73.7467 96.0586 72.0667 94.4053 70.84C92.752 69.6133 90.0853 69 86.4053 69H80.4853V60.44L96.0853 42.76L97.5253 47.4H68.1653V37H107.365V45.4L91.8453 63.08L85.2853 59.32H89.0453C95.9253 59.32 101.125 60.8667 104.645 63.96C108.165 67.0533 109.925 71.0267 109.925 75.88C109.925 79.0267 109.099 81.9867 107.445 84.76C105.792 87.48 103.259 89.6933 99.8453 91.4C96.432 93.1067 92.0586 93.96 86.7253 93.96Z",
};

export const techStack = {
  "Frontend Development": [
    { name: "HTML", description: "Markup language for web pages", icon: siHtml5 },
    { name: "CSS", description: "Styling language for web pages", icon: siCss },
    { name: "JavaScript", description: "Programming language for the web", icon: siJavascript },
    { name: "TypeScript", description: "Typed JavaScript", icon: siTypescript },
    { name: "React", description: "Component-based UI library", icon: siReact },
    { name: "Next.js", description: "Full-stack React framework", icon: siNextdotjs },
    { name: "TanStack Query", description: "Data fetching and caching for React", icon: siReactquery },
    { name: "Tailwind CSS", description: "Utility-first CSS framework", icon: siTailwindcss },
    { name: "Zustand", description: "Client state management for React", icon: zustand },
  ],
  "Backend Development": [
    { name: "Node.js", description: "JavaScript runtime", icon: siNodedotjs },
    { name: "Bun", description: "Fast JavaScript runtime", icon: siBun },
    { name: "Express.js", description: "Web framework for Node.js", icon: siExpress },
    { name: "Next.js", description: "Route handlers and server actions", icon: siNextdotjs },
    { name: "REST API", description: "Architectural style for building APIs", icon: Globe },
    { name: "Prisma", description: "Type-safe database queries and migrations", icon: siPrisma },
  ],
  "Database & Services": [
    { name: "MySQL", description: "Relational database", icon: siMysql },
    { name: "PostgreSQL", description: "Object-relational database", icon: siPostgresql },
    { name: "Firebase", description: "Backend-as-a-Service platform", icon: siFirebase },
    { name: "Supabase", description: "Backend-as-a-Service platform", icon: siSupabase },
    { name: "Upstash Redis", description: "Serverless Redis for caching and rate limiting", icon: siUpstash },
    { name: "Vercel", description: "Hosting for sites and serverless functions", icon: siVercel },
    { name: "Render", description: "Deployment and hosting for web services", icon: siRender },
  ],
  "Tools & Platforms": [
    { name: "Git", description: "Version control system", icon: siGit },
    { name: "GitHub", description: "Code hosting and collaboration", icon: siGithub },
    { name: "VS Code", description: "Code editor with integrated debugging", icon: vsCode },
    { name: "Canva", description: "Graphic design and presentations", icon: canva },
    { name: "Microsoft Word", description: "Document writing and formatting", icon: microsoftWord },
  ],
  "AI Tools & Development Practices": [
    { name: "Codex", description: "AI agent for writing and reviewing code", icon: codex },
    { name: "Antigravity", description: "Code editor with built-in AI agents", icon: antigravity },
    { name: "T3 Code", description: "Workspace for managing AI coding sessions", icon: t3Code },
    {
      name: "Spec-Driven Development (SDD)",
      description: "Specify expected behavior before coding",
      icon: ClipboardList,
    },
    {
      name: "Test-Driven Development (TDD)",
      description: "Write a failing test, make it pass, then refactor",
      icon: TestTubeDiagonal,
    },
  ],
};
