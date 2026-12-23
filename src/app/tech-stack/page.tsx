import TechStackContainer from "@/components/ui/tech-stack-content/tech-stack-container";
import { pageMetadata } from "@/lib/values/metadata";
import type { Metadata } from "next";

export const metadata: Metadata = pageMetadata.techStack;

export default function TechStackPage() {
  return <TechStackContainer />;
}
