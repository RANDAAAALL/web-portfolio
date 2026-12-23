import ProjectsContainer from "@/components/ui/projects-content/projects-container";
import { pageMetadata } from "@/lib/values/metadata";
import type { Metadata } from "next";

export const metadata: Metadata = pageMetadata.projects;

export default function ProjectsPage() {
  return <ProjectsContainer />;
}
