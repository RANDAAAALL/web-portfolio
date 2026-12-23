import type { Metadata } from "next";

const siteUrl = "https://lstrndg.vercel.app";
const creator = "Lester Andig";
const description = `Portfolio of ${creator} - Web Developer specializing in React, Next.js, and modern web technologies`;
const socialImage = {
  url: "/lester-social-preview.png",
  alt: `${creator}'s signature centered above his name on a dark background`,
};

export const siteMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `Experience - ${creator}`,
    template: `%s - ${creator}`,
  },
  description,
  keywords: [
    "web developer",
    "gamer",
    "student",
    "programming",
    "software development",
    "portfolio",
    "projects",
    "certificates",
    "tech stack",
  ],
  creator,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/signature-favicon.png", type: "image/png", sizes: "32x32" },
      { url: "/signature-favicon.svg", type: "image/svg+xml", sizes: "any" },
    ],
    shortcut: "/signature-favicon.png",
    apple: { url: "/signature-apple-icon.png", sizes: "180x180", type: "image/png" },
  },
  openGraph: {
    title: creator,
    description,
    url: siteUrl,
    siteName: `${creator} Portfolio`,
    images: [{ ...socialImage, width: 1200, height: 630 }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: creator,
    description,
    images: [socialImage],
  },
};

export const pageMetadata = {
  projects: {
    title: "Projects",
    description:
      "Explore a selection of projects I've worked on, showcasing my skills in web development. From personal projects to collaborative efforts, discover the diverse range of applications and websites I've built using modern technologies.",
  },
  certificates: {
    title: "Certificates",
    description:
      "A showcase of my certifications, demonstrating my skills, professional development, and commitment to continuous learning in the field of web development.",
  },
  journal: (category?: string) => ({
    title: category ? `${category} - Journal` : "Journal",
    description: category
      ? `Journal entry and photos for ${category}.`
      : "Explore my journals, documenting projects, experiences, and adventures.",
  }),
  techStack: {
    title: "Tech Stack",
    description:
      "Explore the technologies and tools I use to build modern web applications. From frontend frameworks to backend services, discover my tech stack and how I leverage it to create impactful digital experiences.",
  },
};
